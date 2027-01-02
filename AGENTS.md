# Fortune Football Academy

## Product

FFA runs a youth football academy in Lagos. Visitors compare programmes and enquire.
Guardians manage registration, payments, schedules and attendance per child.
Staff operate the academy through scoped workspaces and independently reviewed MCP actions.

## Read only what applies

- Use `FFA_PRD_v4.2.md` for product behaviour. Read sections 5 and 6 for scope and section 17 for unresolved decisions.
- Use `docs/design/user-flows.md` for the affected journey, screen IDs, handoffs, recovery and acceptance cases. PRD Appendices C and D carry the inventory and tests.
- Build P0 and P1 for the submission. Enable P2 only when requested with a complete return path. Exclude Later work. Live gates require separate approval.
- Use Appendix A for tool routing and safety tests. Use Appendix B for Brief Three evidence. Use synthetic records, controlled recipients and reviewed academy knowledge.
- Treat discovery notes as historical evidence. Never import earlier product instructions into the current scope.
- If a required source is missing, silent or conflicting, pause the affected work and ask. Do not invent a policy or assume approval.

## Approved stack

Next.js App Router, strict TypeScript, Prisma, PostgreSQL, pgvector, Paystack and Gemini Free tier.
Use Node.js, the official MCP TypeScript SDK, stdio, MCP Inspector, Anthropic MCPB CLI and Claude Desktop for staff tools.
Consult the relevant installed guide in `node_modules/next/dist/docs/` before writing Next.js code. Check deprecation notices.

## Working limits

- Make one requested change at a time. Leave unrelated files untouched.
- Ask before installing, replacing or upgrading packages.
- Never connect to, query, seed, migrate, reset or alter a database.
- Inspect commands and scripts first. Skip builds, tests or other commands that could access a database. Give the developer the check to run.
- Obtain explicit approval before editing Prisma definitions or migration files. File approval never authorises execution.
- Leave branch changes, commits, pushes and merges to the user unless explicitly instructed.
- End each response with assumptions. Write "Assumptions: none" when empty.

## Rules

Read every matching file in `.agents/rules/` before reviewing or changing the relevant behaviour.
If automatic activation misses a match, open the file directly. Skip unrelated files.
A payment that activates a player can involve access, payments, membership, attendance, data and delivery.

| Read this file | When the task involves |
| --- | --- |
| `architecture-rules.md` | Module ownership, server boundaries, workers, connection budgets, rollout controls, public content caching or the desktop connection |
| `data-rules.md` | Stored records, Prisma, PostgreSQL, imports, transactions or historical integrity, including proposal and audit storage in application code |
| `security-rules.md` | Every session. Protect identity, sessions, credentials, files and private data |
| `api-rules.md` | Endpoints, server actions, request validation, status lookup, retries or response codes |
| `ui-rules.md` | Screens, components, interaction states, styles and accessibility, public pages, review screens and UI logic outside TSX |
| `integration-rules.md` | External calls, provider failures, credentials by environment, scanners, email delivery or shared rate limits |
| `quality-rules.md` | Acceptance criteria, verification plans, completion reports, Brief Three evidence, Appendix D, pilot metrics or release decisions |
| `access-rules.md` | Roles, linked children, permissions, reviewer and publisher grants, approvals, exports or field visibility |
| `membership-rules.md` | Website enquiries, admissions, assessments, registration, placement, plans, coverage or renewal dates |
| `payment-rules.md` | Pricing, invoices, Paystack, sibling charges, allocations, receipts, review flags or reconciliation |
| `attendance-rules.md` | Assigned sessions, training eligibility, grace, cards, cancellations, visits, exit or handover |
| `ai-rules.md` | Knowledge ingestion, embeddings, retrieval, Gemini answers, citations or guardian AI evaluation |
| `mcp-rules.md` | Staff tool design, Claude Desktop, MCPB, proposals, human review, execution, tool routing or bypass tests |

## Procedures

Open the matching `.agents/skills/<folder>/SKILL.md` only for the task listed.
A procedure cannot change the PRD, expand permissions or authorise database access.

| Folder | When to load |
|---|---|
| `evaluate-knowledge-changes` | Trace a policy revision or withdrawal to affected passages and tests. |
| `evaluate-retrieval` | Compare supplied retrieval and answer runs. |
| `evaluate-mcp-routing` | Score supplied tool selection runs against the current Appendix A. |
| `trace-mcp-execution` | Reconstruct an approval, replay, timeout or refusal from traces. |
| `reconcile-payment-discrepancies` | Investigate payment evidence, allocations or review flags. |
| `validate-import-batch` | Check supplied historical or synthetic batch exports and control totals. |

## Terms

- Registration opens onboarding. Coverage is a funded membership period. Placement assigns a training group.
- An allocation links money to an invoice. A movement records an actual entry or exit within a visit.
- A chunk is a searchable passage from a versioned source.
- A TDP tier is a programme option. An MCP tier classifies the consequence of a tool call.
- Decision IDs in section 17 and director screen IDs in Appendix C share a prefix. Identify which one applies.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
