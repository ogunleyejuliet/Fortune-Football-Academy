<#
.SYNOPSIS
    Repeatable, non-destructive local PostgreSQL setup and verification for Fortune Football Academy.

.DESCRIPTION
    Creates and verifies:
      - Role: ffa_user (LOGIN only; NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS)
      - Databases owned by ffa_user:
          * ffa_development
          * ffa_test
          * ffa_shadow (disposable Prisma shadow database; kept separate from dev/test/prod)
      - Extension: pgvector ('vector') enabled in all three databases.

    Credentials are never passed on the command line, in PGPASSWORD, in SQL files,
    or in temporary files. All authentication uses native interactive psql prompts,
    including "\password ffa_user" when creating the role or recovering an
    interrupted setup where no password was set yet.

.PARAMETER DbHost
    Local PostgreSQL host. Only 'localhost', '127.0.0.1', and '::1' are permitted.

.PARAMETER DbPort
    Local PostgreSQL port (default: 5432).

.PARAMETER AdminUser
    PostgreSQL superuser account used for preflight, role/database creation, and
    enabling the pgvector extension (default: 'postgres').

.PARAMETER PsqlPath
    Full path to psql.exe (default: 'C:\Program Files\PostgreSQL\18\bin\psql.exe').

.PARAMETER VerifyOnly
    Run read-only verification checks without making any changes.
#>

[CmdletBinding()]
param(
    [string]$DbHost = 'localhost',

    [ValidateRange(1, 65535)]
    [int]$DbPort = 5432,

    [string]$AdminUser = 'postgres',

    [string]$PsqlPath = 'C:\Program Files\PostgreSQL\18\bin\psql.exe',

    [switch]$VerifyOnly
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$script:TargetRole = 'ffa_user'
$script:TargetDatabases = @('ffa_development', 'ffa_test', 'ffa_shadow')
$script:AllowedLocalHosts = @('localhost', '127.0.0.1', '::1')

function ConvertFrom-PgBoolean {
    param([Parameter(Mandatory = $true)][string]$Value)

    switch ($Value.Trim()) {
        'true'  { return $true }
        'false' { return $false }
        default { throw "Unexpected PostgreSQL boolean value: '$Value'. Expected 'true' or 'false'." }
    }
}

function Test-LocalHostName {
    param([Parameter(Mandatory = $true)][string]$HostName)

    $normalized = $HostName.Trim().ToLowerInvariant()
    if ($script:AllowedLocalHosts -notcontains $normalized) {
        throw "Refusing remote host '$HostName'. Only local hosts (localhost, 127.0.0.1, ::1) are allowed."
    }
}

function Test-InheritedLibpqEnvironment {
    $blockedVars = @('PGHOSTADDR', 'PGSERVICE', 'PGSERVICEFILE', 'PGREQUIRESSL')
    foreach ($varName in $blockedVars) {
        $val = [Environment]::GetEnvironmentVariable($varName)
        if (-not [string]::IsNullOrWhiteSpace($val)) {
            throw "Inherited PostgreSQL environment variable '$varName' is set ('$val'), which could redirect connections away from the verified local host. Clear it before running this script."
        }
    }
}

function Test-LocalServerAddress {
    param([Parameter(Mandatory = $true)][string]$ServerAddress)

    $addr = $ServerAddress.Trim().ToLowerInvariant()
    $isLocal = ($addr -eq 'local') -or
        ($addr -eq '::1') -or
        ($addr -eq '0:0:0:0:0:0:0:1') -or
        ($addr -match '^127\.(25[0-5]|2[0-4]\d|1?\d?\d)\.(25[0-5]|2[0-4]\d|1?\d?\d)\.(25[0-5]|2[0-4]\d|1?\d?\d)$')

    if (-not $isLocal) {
        throw "Refusing non-local server address '$ServerAddress'. Only local PostgreSQL instances are permitted."
    }
}

function Test-RolePrivileges {
    param([Parameter(Mandatory = $true)][string]$RoleLine)

    $parts = $RoleLine -split '\|'
    if ($parts.Count -ne 6) {
        throw "Unexpected role inspection output: '$RoleLine'"
    }

    $canLogin   = ConvertFrom-PgBoolean -Value $parts[0]
    $isSuper    = ConvertFrom-PgBoolean -Value $parts[1]
    $createDb   = ConvertFrom-PgBoolean -Value $parts[2]
    $createRole = ConvertFrom-PgBoolean -Value $parts[3]
    $repl       = ConvertFrom-PgBoolean -Value $parts[4]
    $bypassRls  = ConvertFrom-PgBoolean -Value $parts[5]

    $conflicts = New-Object 'System.Collections.Generic.List[string]'
    if (-not $canLogin) { $conflicts.Add('rolcanlogin must be true (LOGIN)') }
    if ($isSuper)       { $conflicts.Add('rolsuper must be false (NOSUPERUSER)') }
    if ($createDb)      { $conflicts.Add('rolcreatedb must be false (NOCREATEDB)') }
    if ($createRole)    { $conflicts.Add('rolcreaterole must be false (NOCREATEROLE)') }
    if ($repl)          { $conflicts.Add('rolreplication must be false (NOREPLICATION)') }
    if ($bypassRls)     { $conflicts.Add('rolbypassrls must be false (NOBYPASSRLS)') }

    return ,$conflicts
}

function Invoke-PsqlBatch {
    param(
        [Parameter(Mandatory = $true)][string]$ExePath,
        [Parameter(Mandatory = $true)][string]$TargetHost,
        [Parameter(Mandatory = $true)][int]$TargetPort,
        [Parameter(Mandatory = $true)][string]$User,
        [Parameter(Mandatory = $true)][string]$Database,
        [Parameter(Mandatory = $true)][string[]]$Commands,
        [switch]$TuplesOnly
    )

    $psqlArgs = @(
        '-X',
        '-v', 'ON_ERROR_STOP=1',
        '-h', $TargetHost,
        '-p', $TargetPort.ToString(),
        '-U', $User,
        '-d', $Database
    )
    if ($TuplesOnly) {
        $psqlArgs += @('-t', '-A')
    }
    foreach ($cmd in $Commands) {
        $psqlArgs += @('-c', $cmd)
    }

    if ($TuplesOnly) {
        $result = & $ExePath @psqlArgs
        if ($LASTEXITCODE -ne 0) {
            throw "psql failed (exit code $LASTEXITCODE) on database '$Database' as user '$User'."
        }
        if ($null -eq $result) {
            return ''
        }
        return ($result -join "`n").Trim()
    } else {
        & $ExePath @psqlArgs
        if ($LASTEXITCODE -ne 0) {
            throw "psql interactive command failed (exit code $LASTEXITCODE) on database '$Database' as user '$User'."
        }
        return ''
    }
}

function Invoke-FfaDatabaseSetup {
    param(
        [Parameter(Mandatory = $true)][string]$TargetHost,
        [Parameter(Mandatory = $true)][int]$TargetPort,
        [Parameter(Mandatory = $true)][string]$AdminUserName,
        [Parameter(Mandatory = $true)][string]$ExePath,
        [switch]$IsVerifyOnly,
        [scriptblock]$CheckBinary = $null,
        [scriptblock]$RunBatch = $null
    )

    $succeededSteps = New-Object 'System.Collections.Generic.List[string]'
    $plannedSteps = New-Object 'System.Collections.Generic.List[string]'
    $currentStep = 'Initialisation'

    if ($null -eq $CheckBinary) {
        $CheckBinary = {
            param([string]$PathToExe)
            if (-not (Test-Path -LiteralPath $PathToExe)) {
                throw "psql.exe not found at '$PathToExe'. Pass -PsqlPath to specify its location."
            }
            $ver = & $PathToExe --version
            if ($LASTEXITCODE -ne 0) {
                throw "Failed to execute '$PathToExe --version' (exit code $LASTEXITCODE)."
            }
            return ($ver -join ' ').Trim()
        }
    }

    if ($null -eq $RunBatch) {
        $RunBatch = {
            param([string]$User, [string]$Database, [string[]]$Commands, [bool]$TuplesOnly)
            return Invoke-PsqlBatch -ExePath $ExePath -TargetHost $TargetHost -TargetPort $TargetPort -User $User -Database $Database -Commands $Commands -TuplesOnly:$TuplesOnly
        }
    }

    $plannedSteps.Add('Validate local host, environment, and psql binary')
    $plannedSteps.Add('Preflight: server, pgvector, role, and database inspection')
    if (-not $IsVerifyOnly) {
        $plannedSteps.Add('Setup: ensure ffa_user role and interactive password')
        $plannedSteps.Add('Setup: ensure databases, enable pgvector, and verify admin metadata')
    } else {
        $plannedSteps.Add('Verify: role, database ownership, schema permissions, and pgvector extension')
    }
    $plannedSteps.Add('Verify: ffa_user connectivity and pgvector functionality')

    try {
        Write-Host '=== Fortune Football Academy: Local PostgreSQL Setup & Verification ==='
        Write-Host $(if ($IsVerifyOnly) { 'Mode: VERIFY ONLY (read-only)' } else { 'Mode: SETUP + VERIFY' })
        Write-Host "Target: ${TargetHost}:${TargetPort} (admin: $AdminUserName)"
        Write-Host ''

        # Step 1: Validate local host, environment, and psql binary
        $currentStep = 'Validate local host, environment, and psql binary'
        Test-LocalHostName -HostName $TargetHost
        Test-InheritedLibpqEnvironment
        $psqlVersionOutput = & $CheckBinary $ExePath
        Write-Host "[OK] CLI binary: $psqlVersionOutput"
        $succeededSteps.Add($currentStep)

        # Step 2: Combined preflight inspection (1 admin connection)
        $currentStep = 'Preflight: server, pgvector, role, and database inspection'
        Write-Host "Connecting to PostgreSQL as '$AdminUserName' for preflight..."
        $preflightSql = @"
SELECT
    'SERVER|' || version() || '|' || current_setting('port') || '|' || COALESCE(host(inet_server_addr()), 'local') || '|' || current_user || '|' || rolsuper::text
FROM pg_roles
WHERE rolname = current_user
UNION ALL
SELECT
    'VECTOR|' || COALESCE((SELECT default_version FROM pg_available_extensions WHERE name = 'vector'), '')
UNION ALL
SELECT
    'ROLE|' || COALESCE((
        SELECT
            rolcanlogin::text || '|' || rolsuper::text || '|' || rolcreatedb::text || '|' ||
            rolcreaterole::text || '|' || rolreplication::text || '|' || rolbypassrls::text || '|' ||
            (rolpassword IS NOT NULL)::text || '|' ||
            COALESCE((
                SELECT string_agg(r.rolname, ', ' ORDER BY r.rolname)
                FROM pg_auth_members m
                JOIN pg_roles r ON r.oid = m.roleid
                WHERE m.member = pg_authid.oid
            ), '')
        FROM pg_authid
        WHERE rolname = '$($script:TargetRole)'
    ), 'MISSING')
UNION ALL
SELECT
    'DB|' || d_name || '|' || COALESCE((SELECT pg_get_userbyid(datdba) FROM pg_database WHERE datname = d_name), 'MISSING')
FROM unnest(ARRAY['ffa_development', 'ffa_test', 'ffa_shadow']) AS d_name;
"@
        $preflightRaw = & $RunBatch $AdminUserName 'postgres' @($preflightSql) $true
        $preflightLines = ($preflightRaw -split "`r?`n") | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }

        $serverLine = $preflightLines | Where-Object { $_ -like 'SERVER|*' } | Select-Object -First 1
        if ([string]::IsNullOrWhiteSpace($serverLine)) {
            throw 'Preflight failed: missing server metadata row.'
        }
        $sp = $serverLine -split '\|'
        if ($sp.Count -ne 6) {
            throw "Unexpected server metadata format: '$serverLine'"
        }

        $serverVersion  = $sp[1]
        $actualPortStr  = $sp[2]
        $serverAddr     = $sp[3]
        $connectedAdmin = $sp[4]
        $isAdminSuper   = ConvertFrom-PgBoolean -Value $sp[5]

        [int]$actualPort = 0
        if (-not [int]::TryParse($actualPortStr, [ref]$actualPort)) {
            throw "Unexpected server port value: '$actualPortStr'"
        }
        if ($actualPort -ne $TargetPort) {
            throw "PostgreSQL server reported port $actualPort, which does not match requested -DbPort $TargetPort. Aborting before making changes."
        }

        Test-LocalServerAddress -ServerAddress $serverAddr

        if (-not $IsVerifyOnly -and -not $isAdminSuper) {
            throw "Connected user '$connectedAdmin' is not a PostgreSQL superuser. Superuser privileges are required for setup."
        }

        Write-Host "[OK] Server: $serverVersion"
        Write-Host "[OK] Port: $actualPort | Server addr: $serverAddr | Admin: $connectedAdmin (superuser=$isAdminSuper)"

        $vectorLine = $preflightLines | Where-Object { $_ -like 'VECTOR|*' } | Select-Object -First 1
        $vectorVersion = if ($null -ne $vectorLine) { ($vectorLine -split '\|', 2)[1] } else { '' }
        if ([string]::IsNullOrWhiteSpace($vectorVersion)) {
            throw "pgvector ('vector') is not available on this PostgreSQL server."
        }
        Write-Host "[OK] pgvector available: version $vectorVersion"

        $roleLine = $preflightLines | Where-Object { $_ -like 'ROLE|*' } | Select-Object -First 1
        if ([string]::IsNullOrWhiteSpace($roleLine)) {
            throw 'Preflight failed: missing role inspection row.'
        }
        $rolePayload = ($roleLine -split '\|', 2)[1]
        $roleExists = ($rolePayload -ne 'MISSING')
        $roleHasPassword = $false

        if ($roleExists) {
            $rp = $rolePayload -split '\|', 8
            if ($rp.Count -ne 8) {
                throw "Unexpected role payload: '$rolePayload'"
            }
            $rolePrivLine = ($rp[0..5] -join '|')
            $conflicts = Test-RolePrivileges -RoleLine $rolePrivLine
            $roleHasPassword = ConvertFrom-PgBoolean -Value $rp[6]
            $memberships = $rp[7]
            if (-not [string]::IsNullOrWhiteSpace($memberships)) {
                $conflicts.Add("unexpected role memberships: $memberships")
            }
            if ($conflicts.Count -gt 0) {
                throw "Existing role '$($script:TargetRole)' has conflicting configuration: $($conflicts -join '; ')"
            }
            if ($IsVerifyOnly -and -not $roleHasPassword) {
                throw "Verification failed: role '$($script:TargetRole)' exists but has no password set (interrupted setup). Re-run setup without -VerifyOnly or set its password via psql '\password $($script:TargetRole)'."
            }
            if ($roleHasPassword) {
                Write-Host "[OK] Role '$($script:TargetRole)' exists with expected restricted privileges and a configured password (will NOT be reset)."
            } else {
                Write-Host "[WARN] Role '$($script:TargetRole)' exists with restricted privileges but has NO password set (interrupted setup)."
            }
        } else {
            if ($IsVerifyOnly) {
                throw "Verification failed: role '$($script:TargetRole)' does not exist."
            }
            Write-Host "[INFO] Role '$($script:TargetRole)' does not exist yet and will be created."
        }

        $existingDbs = @{}
        foreach ($db in $script:TargetDatabases) {
            $dbLine = $preflightLines | Where-Object { $_ -like "DB|$db|*" } | Select-Object -First 1
            if ([string]::IsNullOrWhiteSpace($dbLine)) {
                throw "Preflight failed: missing database inspection row for '$db'."
            }
            $owner = ($dbLine -split '\|', 3)[2]
            if ($owner -ne 'MISSING') {
                if ($owner -ne $script:TargetRole) {
                    throw "Existing database '$db' is owned by '$owner' instead of '$($script:TargetRole)'. Aborting without modifying it."
                }
                $existingDbs[$db] = $true
                Write-Host "[OK] Database '$db' exists (owner: $owner)."
            } else {
                if ($IsVerifyOnly) {
                    throw "Verification failed: database '$db' does not exist."
                }
                $existingDbs[$db] = $false
                Write-Host "[INFO] Database '$db' does not exist yet and will be created."
            }
        }
        $succeededSteps.Add($currentStep)

        if (-not $IsVerifyOnly) {
            # Step 3: Ensure ffa_user role and interactive password (1 admin connection only if needed)
            $currentStep = 'Setup: ensure ffa_user role and interactive password'
            $roleCmds = New-Object 'System.Collections.Generic.List[string]'
            if (-not $roleExists) {
                $roleCmds.Add("CREATE ROLE $($script:TargetRole) WITH LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;")
                $roleCmds.Add("\password $($script:TargetRole)")
            } elseif (-not $roleHasPassword) {
                $roleCmds.Add("\password $($script:TargetRole)")
            }

            if ($roleCmds.Count -gt 0) {
                Write-Host "Setting up '$($script:TargetRole)' (you will be prompted for the new '$($script:TargetRole)' password)..."
                $null = & $RunBatch $AdminUserName 'postgres' $roleCmds.ToArray() $false
                Write-Host "[OK] Role '$($script:TargetRole)' configured with interactive password."
            } else {
                Write-Host "[SKIP] Role '$($script:TargetRole)' already exists with a password; preserving existing password."
            }
            $succeededSteps.Add($currentStep)

            # Step 4: Create missing databases, enable pgvector, and verify metadata (1 admin connection)
            $currentStep = 'Setup: ensure databases, enable pgvector, and verify admin metadata'
            $dbSetupCmds = New-Object 'System.Collections.Generic.List[string]'
            foreach ($db in $script:TargetDatabases) {
                if (-not $existingDbs[$db]) {
                    $dbSetupCmds.Add("CREATE DATABASE $db OWNER $($script:TargetRole) ENCODING 'UTF8';")
                }
            }
            foreach ($db in $script:TargetDatabases) {
                $dbSetupCmds.Add("\c $db")
                $dbSetupCmds.Add('CREATE EXTENSION IF NOT EXISTS vector;')
                $dbSetupCmds.Add("SELECT 'META|' || current_database() || '|' || pg_get_userbyid(d.datdba) || '|' || has_schema_privilege('$($script:TargetRole)', 'public', 'USAGE')::text || '|' || has_schema_privilege('$($script:TargetRole)', 'public', 'CREATE')::text || '|' || COALESCE((SELECT extversion FROM pg_extension WHERE extname = 'vector'), '') FROM pg_database d WHERE d.datname = current_database();")
            }
            Write-Host "Creating/updating databases and enabling pgvector across all target databases..."
            $metaRaw = & $RunBatch $AdminUserName 'postgres' $dbSetupCmds.ToArray() $true
            $metaLines = ($metaRaw -split "`r?`n") | Where-Object { $_ -like 'META|*' }
            foreach ($db in $script:TargetDatabases) {
                $line = $metaLines | Where-Object { $_ -like "META|$db|*" } | Select-Object -First 1
                if ([string]::IsNullOrWhiteSpace($line)) {
                    throw "Setup verification failed: missing metadata for '$db'."
                }
                $mp = $line -split '\|'
                if ($mp.Count -ne 6 -or $mp[2] -ne $script:TargetRole -or -not (ConvertFrom-PgBoolean $mp[3]) -or -not (ConvertFrom-PgBoolean $mp[4]) -or [string]::IsNullOrWhiteSpace($mp[5])) {
                    throw "Setup verification failed for '$db': '$line'"
                }
                Write-Host "[PASS] Database '$db': owner=$($mp[2]), public USAGE+CREATE=true, vector=$($mp[5])."
            }
            Write-Host "[NOTE] 'ffa_shadow' is a disposable shadow database reserved solely for future Prisma 'migrate dev' runs."
            $succeededSteps.Add($currentStep)
        } else {
            # Step 3 (VerifyOnly): Read-only verification across all 3 DBs (1 admin connection)
            $currentStep = 'Verify: role, database ownership, schema permissions, and pgvector extension'
            $verifyAdminCmds = New-Object 'System.Collections.Generic.List[string]'
            foreach ($db in $script:TargetDatabases) {
                $verifyAdminCmds.Add("\c $db")
                $verifyAdminCmds.Add("SELECT 'META|' || current_database() || '|' || pg_get_userbyid(d.datdba) || '|' || has_schema_privilege('$($script:TargetRole)', 'public', 'USAGE')::text || '|' || has_schema_privilege('$($script:TargetRole)', 'public', 'CREATE')::text || '|' || COALESCE((SELECT extversion FROM pg_extension WHERE extname = 'vector'), '') FROM pg_database d WHERE d.datname = current_database();")
            }
            $metaRaw = & $RunBatch $AdminUserName 'postgres' $verifyAdminCmds.ToArray() $true
            $metaLines = ($metaRaw -split "`r?`n") | Where-Object { $_ -like 'META|*' }
            foreach ($db in $script:TargetDatabases) {
                $line = $metaLines | Where-Object { $_ -like "META|$db|*" } | Select-Object -First 1
                if ([string]::IsNullOrWhiteSpace($line)) {
                    throw "Verification failed: missing metadata for '$db'."
                }
                $mp = $line -split '\|'
                if ($mp.Count -ne 6) {
                    throw "Unexpected metadata output for '$db': '$line'"
                }
                $canUsage = ConvertFrom-PgBoolean -Value $mp[3]
                $canCreate = ConvertFrom-PgBoolean -Value $mp[4]
                if ($mp[2] -ne $script:TargetRole -or -not $canUsage -or -not $canCreate -or [string]::IsNullOrWhiteSpace($mp[5])) {
                    throw "Verification failed for '$db': owner=$($mp[2]), USAGE=$canUsage, CREATE=$canCreate, vector=$($mp[5])."
                }
                Write-Host "[PASS] Database '$db': owner=$($mp[2]), public USAGE+CREATE=true, vector=$($mp[5])."
            }
            $succeededSteps.Add($currentStep)
        }

        # Final Step: Verify ffa_user connectivity & pgvector functionality across all 3 DBs (1 ffa_user connection)
        $currentStep = 'Verify: ffa_user connectivity and pgvector functionality'
        Write-Host "Connecting as '$($script:TargetRole)' to verify connectivity and pgvector across all target databases..."
        $userCmds = New-Object 'System.Collections.Generic.List[string]'
        $first = $true
        foreach ($db in $script:TargetDatabases) {
            if (-not $first) {
                $userCmds.Add("\c $db")
            }
            $first = $false
            $userCmds.Add("SELECT 'USERCHECK|' || current_user || '|' || current_database() || '|' || vector_dims('[1,2,3]'::vector)::text || '|' || ('[1,2,3]'::vector <-> '[4,5,6]'::vector)::text;")
        }
        $userRaw = & $RunBatch $script:TargetRole $script:TargetDatabases[0] $userCmds.ToArray() $true
        $userLines = ($userRaw -split "`r?`n") | Where-Object { $_ -like 'USERCHECK|*' }
        foreach ($db in $script:TargetDatabases) {
            $uLine = $userLines | Where-Object { $_ -like "USERCHECK|$($script:TargetRole)|$db|*" } | Select-Object -First 1
            if ([string]::IsNullOrWhiteSpace($uLine)) {
                throw "Verification failed: '$($script:TargetRole)' connectivity/pgvector check did not return a result for '$db'."
            }
            $up = $uLine -split '\|'
            if ($up.Count -ne 5 -or $up[3] -ne '3') {
                throw "Verification failed for '$($script:TargetRole)' on '$db': '$uLine'"
            }
            Write-Host "[PASS] '$($script:TargetRole)' connected to '$db' and executed vector query (dims=$($up[3]), l2_distance=$($up[4]))."
        }
        $succeededSteps.Add($currentStep)

        Write-Host ''
        Write-Host '=== All local PostgreSQL checks PASSED ==='
        return $true
    }
    catch {
        Write-Host ''
        Write-Host '=== EXECUTION FAILED ===' -ForegroundColor Red
        Write-Host "Failed step : $currentStep" -ForegroundColor Red
        Write-Host "Error       : $($_.Exception.Message)" -ForegroundColor Red
        Write-Host ''
        Write-Host 'Succeeded steps:'
        if ($succeededSteps.Count -eq 0) {
            Write-Host '  (none)'
        } else {
            foreach ($s in $succeededSteps) {
                Write-Host "  [PASS] $s"
            }
        }
        Write-Host 'Pending steps:'
        $foundFailed = $false
        foreach ($p in $plannedSteps) {
            if ($p -eq $currentStep) {
                $foundFailed = $true
                Write-Host "  [FAIL] $p"
                continue
            }
            if ($foundFailed) {
                Write-Host "  [PENDING] $p"
            }
        }
        Write-Host ''
        Write-Host 'Recovery: No resources were dropped or rolled back. Resolve the error above and re-run the script.'
        Write-Host "If '$($script:TargetRole)' authentication failed, set or repair its password manually via:"
        Write-Host "  `"$ExePath`" -X -h $TargetHost -p $TargetPort -U $AdminUserName -d postgres -c `"\password $($script:TargetRole)`""
        throw
    }
}

if ($MyInvocation.InvocationName -ne '.') {
    try {
        $null = Invoke-FfaDatabaseSetup `
            -TargetHost $DbHost `
            -TargetPort $DbPort `
            -AdminUserName $AdminUser `
            -ExePath $PsqlPath `
            -IsVerifyOnly:$VerifyOnly
    }
    catch {
        exit 1
    }
}
