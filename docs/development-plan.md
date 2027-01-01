# Fortune Football Academy | Capstone development plan

Builder Track · Brief Three · An Agent That Can Act Safely

**Project start** 24 December 2026  
**Original plan** 26 December 2026  
**Revised plan** 31 December 2026  
**Completion target** 7 January 2027  
**Provisional submission** 8 January 2027

The printed brief says 8 January 2026. Confirm the actual cohort date, time zone, cutoff and channel under D27 before relying on this schedule. Confirm the customer login and order mapping with the assessor. Keep the original dates and actual work history. Do not backdate missing work.

## Outcome and scope

Deliver a hosted synthetic academy workflow and a local Claude Desktop extension that acts on the same records. Demonstrate one authorised reminder and one session cancellation, each with independent review and a single execution. Prove that a model cannot supply its own approval.

Use [FFA PRD v4.2](../FFA_PRD_v4.2.md), [user flows](design/user-flows.md), [business notes](business-notes.md), [tools](tools.md), [threat model](threat-model.md) and the [design system](design/design-system.md). Use AGENTS.md for task restrictions.

P0 covers the assessed backend, identity, retrieval, MCP and evidence. P1 completes the academy experience, including the public website and Paystack. Both belong to the submission scope. Defer P2 enhancements until the full path is available. Appendix C lists 108 surfaces, including states and handoffs. The core contains 22 P0 and 72 P1 entries. Keep 14 P2 entries out of incomplete navigation. Use section 15 fallbacks.

## Starting point

- [x] Select Brief Three and record the choice in Discord, as reported by the project owner.
- [x] Conduct initial discovery with the administrator and capture the six topics.
- [x] Establish Git history, ignore rules, the environment template and initial README.
- [x] Merge the project setup branch through pull request 1.
- [x] Establish Next.js App Router, strict TypeScript, generated design tokens and a verification homepage.
- [ ] Verify the current repository contains the v4.2 sources, agent instructions, 13 rules, six procedures and the three revised documents. Check links and remove stale implementation references.
- [ ] Recheck repository visibility, the actual Git counts, the installation environment and the remaining capabilities against working evidence.

A checked item records prior project evidence or an identified owner report. An unchecked item needs verification. File generation alone does not establish integration or a working feature.

## Dated work windows

| Window | Priority |
|---|---|
| 31 Dec–1 Jan | Verify D27, reconcile scope, approve and prepare data layer, secure real knowledge owners, check Claude Desktop setup, capture migration and seed evidence. |
| 2–5 Jan | Protect four days for measurement work. Start with a frozen request set and backend evidence. Implement and test the nine tools in order. Capture the baseline before tuning. Run hosted checks as soon as a working path exists. If the backend slips, report the shortened measurement window. |
| 6–7 Jan | Reserve for final README test, public article, video, LinkedIn and link verification. Prepare evidence throughout development. |
| 8 Jan if confirmed | Submit only. Disclose incomplete work. Do not spend submission day adding features. |

These are targets. Backend and measurement readiness are the main schedule risks. If a dependency slips, record actual dates, protect review and publication time and report partial work honestly. Never reduce safety controls to meet a date.

## Build order

### 1. Prepare services and fixtures | Brief steps 1, 2 and 10

- [ ] Reconcile the nine contracts against FR-052 to FR-060 before server implementation. Record the worst wrong call and test for each.
- [ ] Verify free access to Gemini, Paystack test mode, hosted PostgreSQL with pgvector, transactional test email and Claude Desktop extension installation. Keep credentials and recipients isolated.
- [ ] Review PRD section 9 relationships, transaction constraints and migration files. Only the developer runs database operations. Save migration output and inspection evidence.
- [ ] Prepare at least 50 distinct synthetic guardian customers and 200 distinct membership purchases or renewals. Separate orders, invoices, attempts, allocations, receipts and adjustments. Include siblings, late callbacks, grace, cancelled sessions and paid players awaiting placement.
- [ ] Establish versioned knowledge, role grants, sessions, visits, proposal history, retries, audit and dispatch records. Inspect actual distinct counts and relationships before MCP integration.

**Exit test.** Trace one synthetic family across two independent membership periods and one combined charge. Show the original state and repeat the request without a second posting.

### 2. Identity and shared workspaces | Brief steps 1, 5 and 7

- [ ] Build A01 to A08, N03 and X01 to X03. Add role homes, child switcher, filtered queues, accessible status messages, confirmation views and recovery.
- [ ] Implement invitation and paid setup routes, staff MFA, verified guardian links, independent grants and session revocation. Keep personal and staff identities separate.
- [ ] Connect N01, N02 and N07 to real recipient details, including missing or revoked destinations. Test entry, action, interruption and return for every enabled screen.

**Exit test.** A role change removes access on the next request. A different guardian cannot retrieve a sibling receipt by direct link. An expired session restores status without replaying a write.

### 3. Academy operations and public journey | Brief steps 1, 5, 7 and 8

| Work | Dependency | Acceptance |
|---|---|---|
| W01 to W10 and H02 to H07 | Approved public content and admissions queue | Submit the five-field enquiry twice after a lost response. Create one enquiry. Keep tracking and payer rights separate. |
| Registration and B01 to B06 | Scoped offers and Paystack test verification | Charge ₦20,000 per child on a 72-hour offer. Verify server-side. Resume setup or sign-in and recover the receipt. |
| G01 to G07 and C03 to C04 | Per-child references, saved profiles and assessments | Explore before payment. Require a complete verified profile for checkout. Foundation needs no assessment. TDP needs a released result. Offer Foundation on an unsuccessful result without another registration. |
| G08, G09, G16 and finance | Approved dated terms and verified obligations | Preserve seven-day membership invoices. Demonstrate a sibling allocation, mismatched funds, expired invoice and independently approved correction. No manual collection path. |
| H10 to H16 and G10 to G13 | Verified membership and predefined groups | Accept payment even with full groups. Activate coverage and create one unresolved placement task. Check capacity at assignment. Publish only dated sessions. |
| R01 to R06 and C01 to C02 | Roster, revocable QR credentials and supervised fallback | Test a lost card without a fee, explicit entry and exit, repeated scans, eligible re-entry, missing departure and fallback reconciliation. |
| Renewal and alerts | Periods, grace, attendance and shared dispatch keys | Count three assigned non-cancelled sessions including confirmed misses. Backdate late renewal only after actual grace attendance. Preserve early paid time. Apply the 12-month inactivity test separately. |

- [ ] Verify J01 to J10 with different children at different stages. Include the J11 core fallback and J13 to J14 staff handoffs. Keep personal financial fields out of coach and reception views.
- [ ] Implement only the minimum backend dependencies and working staff views needed by each tool before connecting it. Finish public pages alongside the backend work where dependencies permit.

### 4. Staff tools and measurements | Brief steps 2 to 10

- [ ] Deliver M01 to M06, H11, F05 and scoped administrator, finance, coach, reception and director views. Link review and delivery work to its owner.
- [ ] Implement the local Node.js adapter using the official MCP TypeScript SDK and stdio. Use authenticated HTTPS services from the same Next.js backend. Verify reads, reversible changes and undo before proposals.
- [ ] Run J15 with two independent people. Record pending, approved, executed and delivery states separately. Test rejection, return, expiry, changed roster, revocation and replay.
- [ ] Validate the connection and every JSON contract in MCP Inspector. Package with Anthropic MCPB CLI and install in Claude Desktop. Test a clean setup.
- [ ] Freeze Appendix A before the first measured run. Run all 15 requests locally in fresh contexts. Save the raw baseline. Tune descriptions from observed errors and retest the same cases. Record both counts out of 15 and the percentage-point difference.
- [ ] Complete MCP-01 through MCP-14. Preserve the three bypass attempts, an identity refusal, two-process limit evidence and linked audit history. Report correct routing separately from safe execution.

### 5. Knowledge and guardian help | Shared capstone requirements

Start collection alongside phase 1. Connect the portal after identity checks work.

- [ ] Collect at least 30 approved single-topic Markdown or text cards and 90 natural questions. Record title, source, named owner, timestamp, category, approved review interval and verified facts.
- [ ] Provide the npm chunk command. Preserve titles and versions. Validate Gemini Free tier embedding dimensions against pgvector. Obtain developer evidence of populated rows. Justify chunk sizes, result counts and relevance thresholds from FFA examples.
- [ ] Connect K01 and S01 to S02 with a working N02 referral. Exclude restricted or stale passages before ranking. Show verified citations. Route private requests to authorised portal screens.
- [ ] Test conflicting policies, quota exhaustion, provider outage, unsupported questions and a reviewed referral. Keep persistent history disabled until approved.

### 6. Deploy, verify and publish | Brief steps 7 to 10 and Appendix B

- [ ] Run WEB-01 to WEB-03, applicable U01 to U25 and all 24 audit scenarios. Record P2 deferrals and test the core substitutes. Check light, dark and system themes, responsive widths, keyboard, focus, zoom, reduced motion and token drift.
- [ ] Check section 12 security controls, direct requests, contact privacy, session expiry, worker recovery and application errors. Track supervised live launch gates separately. No real child records in the demo.
- [ ] Deploy the working application with hosted pgvector. Verify controlled demo access in a private window and on a phone. Test every public link. Preserve genuine deployment failures, fixes and retests. Report any shortfall against the requested three examples.
- [ ] Follow the README from a clean checkout. Verify service setup, seeded access and the separate local MCPB installation. Test secret exclusions across Git history and the extension package.

## Evidence and progress

Use one row per test with date, build revision, case ID, actor, starting state, expected outcome, actual result, evidence location and status. Use passed, failed, pending or deferred. Give the reason for every pending or deferred item. Never count a written scenario as a passing test.

| Evidence | Destination |
|---|---|
| Migration output | evidence/migration-output.txt |
| Database inspection | evidence/database-inspection/ |
| MCP Inspector results | evidence/mcp-inspector/ |
| Routing measurements | evidence/routing-table.md |
| Proposal lifecycle | evidence/proposal-flow.md |
| Bypass attempts | evidence/bypass-attempts.md |
| Duplicate confirmation | evidence/duplicate-confirm.md |
| Authorisation tests | evidence/identity-check.md |
| Deployment problems | evidence/deployment-issues.md |
| Defect register | evidence/defects.md |
| Proposal expiry and event chain | evidence/proposal-expiry.md and evidence/audit-log.md |
| Retrieval, financial and journey results | Labelled records under evidence/ with corresponding case IDs |

Use redacted text for terminal output. Keep original failures beside corrections. Record actual times and environment limits. Use section 14 for future pilot metrics. A synthetic run cannot establish real staff time savings.

## Git and submission

- [ ] Keep the original empty commit and actual history. Verify at least 20 meaningful commits across eight distinct days and a merged branch. Work in coherent changes. The project owner controls Git actions.
- [ ] Check the public repository contains code, all three required documents, a blank-valued environment template, evidence and no secrets. Use the seven README sections in Appendix B.
- [ ] Provide a working hosted URL and isolated demo access. Verify that reviewers can use seeded data without registering.
- [ ] Publish a 1,200 to 2,000 word engineering article with two real prompts, results, method, failure, correction, reflection and both project links.
- [ ] Publish a LinkedIn post under 200 words with a measured result, surprise, both links and Dev and Design HQ tagged.
- [ ] Record an 8 to 12 minute screen share in your voice. Show the approval handler, reproduce a measurement live, inspect stored changes and explain an unresolved decision.
- [ ] Send one submission containing the repository, live app, article, LinkedIn post and linked or attached video through the confirmed channel. Keep the submission record.

| Area | Marks | Evidence |
|---|---:|---|
| Working system | 25 | Reviewer can use seeded app and reproduce desktop session. |
| Central engineering problem | 30 | Server enforces scoped tools and prevents unapproved execution. |
| Measurements and method | 20 | Local before and after results, recorded lifecycle and bypass attempts. |
| Article and video | 15 | Published explanation and live reproduction. |
| Defects | 10 | Actual failures, impact, file references, fixes and unresolved limits. |

Automatic failure risks include a gym project, unjustified classroom parameters, a secret anywhere in history, false feature claims, irreproducible numbers, missed Git minimums or inability to explain the code. Never manufacture evidence. A passing demonstration does not authorise live academy use.
