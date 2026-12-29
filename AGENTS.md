# Fortune Football Academy

## Product and source

FFA runs a Lagos football academy. Visitors compare programmes and enquire. Guardians manage linked children.
Administrators, finance, reception, coaches and the director work with different views of shared records.
Read the relevant sections of `FFA_PRD_v4.1.md` before deciding scope or behaviour. Earlier versions can conflict.

## V1 and delivery

- Build FR-001 through FR-030, FR-048 and FR-051 through FR-060. Section 5 controls exclusions and the safeguarding exception.
- Connect the public website to FR-003. Keep guided intake and trial booking in their conditional phases.
- Preserve the section 1 sibling payment journey. One payment can fund children with different renewal dates.
- Keep the guardian Gemini assistant read-only. Claude Desktop uses the nine staff tools in section 6.
- For Brief Three use Appendices A and B. Demonstrate the website, Paystack test checkout, cited answers and installed MCPB extension.
- Use synthetic family and billing records, controlled recipients and reviewed FFA knowledge. Keep the demo separate from live services.
- Apply sections 5 and 17 to releases. A capstone demo grants no live approval. D25 to D27 record unresolved decisions.

## Approved stack

Next.js, TypeScript, Prisma, PostgreSQL, pgvector, Paystack and Gemini Free tier.
Staff tools use Node.js, the official MCP TypeScript SDK, stdio, MCP Inspector, Anthropic MCPB CLI and Claude Desktop.
Do not substitute providers or frameworks. Stack approval does not authorise package installation.

## Permanent agent limits

- Make one requested change at a time. Unrelated edits complicate verification.
- Obtain explicit approval before adding dependencies. New packages change the project.
- Never connect to, query, migrate, seed, reset or alter a database. This workspace prohibits database access.
- Inspect commands and scripts before execution. Skip anything that may access a database, including builds and tests.
- Obtain explicit approval before editing Prisma definitions or migration files. File approval never authorises execution.
- If a required source is missing, silent or conflicting, stop the affected work and ask. Wait for a decision before proceeding.
- End each response with a list of assumptions. Write "Assumptions: none" if empty. Disclosure does not authorise a guess.

## Load rules by task

Use the files under `.agents/rules/`. Read every matching file before changing the affected area.
If automatic loading misses a match, read the file directly. Skip unrelated files to keep context small.
Apply the same rules to reviews and implementation. A task can cross several boundaries.

| Read this file | When the task involves |
| --- | --- |
| `architecture-rules.md` | Module ownership, server boundaries, workers, connection budgets, rollout controls, public content caching or the desktop connection |
| `data-rules.md` | Stored records, Prisma, PostgreSQL, imports, transactions or historical integrity, including proposal and audit storage in application code |
| `security-rules.md` | Every session. Protect identity, sessions, credentials, files and private data |
| `api-rules.md` | Endpoints, server actions, request validation, status lookup, retries or response codes |
| `ui-rules.md` | Screens, components, interaction states, styles and accessibility, public pages, review screens and UI logic outside TSX |
| `integration-rules.md` | External calls, provider failures, credentials by environment, scanners, email delivery or shared rate limits |
| `quality-rules.md` | Acceptance criteria, verification plans, completion reports, Brief Three evidence, pilot metrics or release decisions |
| `access-rules.md` | Roles, linked children, permissions, reviewer and publisher grants, approvals, exports or field visibility |
| `membership-rules.md` | Website enquiries, admissions, assessments, reservations, plans, coverage or renewal dates |
| `payment-rules.md` | Pricing, invoices, Paystack, cash, transfers, allocations, receipts, review flags or reconciliation |
| `attendance-rules.md` | Assigned sessions, training eligibility, grace, cards, cancellations, visits, exit or handover |
| `ai-rules.md` | Knowledge ingestion, embeddings, retrieval, Gemini answers, citations or guardian AI evaluation |
| `mcp-rules.md` | Staff tool design, Claude Desktop, MCPB, proposals, human review, execution, tool routing or bypass tests |

An MCP task can also involve UI, API, access, data and delivery.

## Terms that affect routing

- Placement reserves or confirms a training place. Coverage identifies a paid period.
- Allocation links money to an invoice. Reconciliation checks money against the supporting evidence.
- A visit records attendance. A handover records collection and its authorisation outcome.
- A chunk is a searchable passage from a versioned source.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
