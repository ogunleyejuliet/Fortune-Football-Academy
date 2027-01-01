# Fortune Football Academy | MCP tool catalogue

Builder Track · Brief Three · FFA v4.2 · Design contract

Use [PRD sections 6 and 7](../FFA_PRD_v4.2.md), [journey J15](design/user-flows.md) and the [threat model](threat-model.md) together. This catalogue defines intended behaviour. Verify the installed extension separately.

## Connection and authority

Claude Desktop calls a local Node.js adapter through standard input and output using the official MCP TypeScript SDK. The adapter calls authenticated FFA services over HTTPS. The website, worker and adapter share business services. Only the server uses Prisma. Never bundle database access or secrets with the extension.

The director grants individual MCP access. Resolve the configured credential to a current staff identity. Check duty, scope, target and permitted response fields on every call, including retries. A user's words cannot supply identity or approval. M03 shows setup and role examples. M06 is the desktop client. M05 shows permitted activity.

Gemini handles guardian policy questions separately. No public, guardian or player account can invoke these tools. Payment collection, Paystack verification, refunds, price changes, registration, placement, attendance overrides, grant changes and arbitrary bulk actions stay outside MCP.

## Input and response contract

- Use exactly the named arguments below. All are required. IDs and references are opaque strings. Use an authorised selection or ask for the missing reference. Never infer identity from a name.
- Use Lagos calendar dates in YYYY-MM-DD format for `from` and `to`. Reject reversed ranges. Use a timestamp with a UTC offset for `effectiveAt`. Use a Boolean for `enabled` and a non-empty reason string for `reason`.
- Reject unrecognised fields, invalid types and ambiguous targets. Keep actor, request key and expected revisions in trusted context outside the model arguments. Bind a write key to the actor, operation and input. Reject changed content under a used key.
- Return structured JSON with a request reference, permitted status and either the result or a safe error. Validate responses. Keep diagnostics off protocol stdout. Hide the existence of inaccessible records.
- Distinguish an empty authorised result from a refusal or outage. For an uncertain write, recover the original result before attempting another change. Use T04 for proposals.

## Tool contracts

Tier 1 reads records. Tier 2 changes a reversible state. Tier 3 protects two consequential operations through two proposal tools and one shared execution tool. No tool approves a proposal.

### T01 · `list_expiring_memberships(groupId, from, to)`

FR-052 · Tier 1 · Administrator for authorised group

Find renewals due in the inclusive range. Return count, player and membership references, permitted name, plan, expiry and renewal state.

Include queued renewals. A due date alone does not justify a payment demand. Use T05 only for a separately selected eligible membership.

**Worst wrong call.** Exposes unrelated children or prompts a false payment request.

**Verification.** Query expiry across a boundary, renew early, then try a forbidden group. Current dates, no unrelated rows and an audited refusal.

### T02 · `get_session_roster(sessionId)`

FR-053 · Tier 1 · Scoped administrator, reception or currently assigned coach

Show today's roster under FR-023. Return session, group, expected players, visit states, unresolved cases and last refresh. Exclude balances.

Separate expected players, current presence, completed departures and uncertainty. A re-entry is a movement within the existing attendance. A paid player awaiting assignment has no invented roster place.

**Worst wrong call.** Reveals a child's whereabouts.

**Verification.** View today's session as the assigned coach. Reassign and retry. Permitted attendance only, then access denied.

### T03 · `get_payment_status(paymentReference)`

FR-054 · Tier 1 · Finance

Look up stored financial state. Return method, amount, date, attempt or verification state, invoice allocations, unmatched funds and permitted receipt reference. No new verification.

Read the Paystack snapshot. Separate registration, membership and instalment lines where present. A full group cannot explain unmatched funds. Refer discrepancies to F05. Use T06 only if the caller requests a flag.

**Worst wrong call.** Exposes finances or misstates settlement.

**Verification.** Query a failed attempt, unmatched Paystack charge and two-child settlement. Try as coach. Distinct states, accurate allocations and no financial disclosure to the coach.

### T04 · `get_proposal_status(proposalId)`

FR-055 · Tier 1 · Scoped requester or assigned reviewer

Inspect action, creation, expiry, decision, execution and delivery states. Reading cannot execute.

Use this after a lost reply or to inspect an earlier decision. Return the stored outcome to authorised callers even after expiry. Use M05 for the activity history.

**Worst wrong call.** Reveals sensitive plans or confuses approval with execution.

**Verification.** Retrieve a pending, approved and completed proposal. Repeat as an unrelated person. Approval differs from execution. No unauthorised details.

### T05 · `save_reminder_draft(membershipId, templateId)`

FR-056 · Tier 2 · Administrator

Prepare an unsent draft from a current template. Return ID, revision, membership, masked recipient, preview, time and state. Discard in FFA to undo.

Use this for preparation alone. M04 displays the draft. Discarding it preserves history and invalidates related proposals. A template cannot select a new recipient.

**Worst wrong call.** Prepares private information for the wrong family.

**Verification.** Save, retry and discard a draft with a pending proposal. One draft, no delivery, dependent proposal invalidated.

### T06 · `set_review_flag(paymentReference, enabled, reason)`

FR-057 · Tier 2 · Finance

Set a Boolean review flag. Return prior and current state, revision, reason and time. Restore the prior value only against the expected revision.

Use this for a marker change only. Set the requested value rather than toggling. Use the trusted revision for a restore. A stale undo requires refresh. Never close F05 or post a correction.

**Worst wrong call.** Conceals an issue or creates unnecessary investigation.

**Verification.** Apply and restore a flag. Repeat after an intervening change. Restore succeeds once, stale undo fails, financial records unchanged.

### T07 · `propose_send_reminder(draftId)`

FR-058 · Tier 3 · Administrator

Request delivery of one existing draft. Save and return a pending proposal, recipient preview, message, dates and ID. Stop before delivery.

Use a current draft and verify the membership is still due. Display the player reference, plan, expiry, renewal state, masked recipient, subject and exact message. A new payment can invalidate the request.

**Worst wrong call.** A wrong or duplicate payment demand reaches a guardian.

**Verification.** Request a reminder and renew before execution. No queued send from proposal alone. Renewal blocks obsolete delivery.

### T08 · `propose_cancel_session(sessionId, reason, effectiveAt)`

FR-059 · Tier 3 · Administrator

Request cancellation of one session. Show group, date, affected count, effective time, notice, review exceptions and proposal ID. Stop before cancellation.

Use one dated occurrence. Include coach, location, affected player and guardian counts, visits and exceptions. Require the J09 review for existing visits. Preserve exits, attendance history and grace corrections at execution.

**Worst wrong call.** Disrupts families or compromises an open visit.

**Verification.** Propose cancellation before entry, then race with entry. Confirm a separate clean case. Hold the first for review. Cancel the second once. Preserve history, exits and grace.

### T09 · `confirm_proposal(proposalId)`

FR-060 · Tier 3 · Original requester with current execution authority

Execute an independently approved action once. Return the execution reference, outcome, time and separate notification state.

Use only after the separate FFA decision. A repeated authorised call returns the stored receipt. It never resends a notice. A request to check progress belongs to T04.

**Worst wrong call.** Performs an unapproved action or repeats an external effect.

**Verification.** Reject, expire, edit or revoke authority after review. Try self-approval via another account. Zero executions on invalid cases. The valid case records two distinct people.

## Human review and execution

| Stage | Required action | Visible result |
|---|---|---|
| Propose | T07 or T08 stores the active revision, expiry, preview and request evidence. Stop. | Return the pending ID. Notify the reviewer separately. No change to the target or affected-family queue. |
| Review | M01 opens M02 for another authorised administrator or director. Compare real people across accounts. Show requester, exact impact, version and time remaining. | Approve records the decision only. Reject records a predefined reason and optional explanation. Return closes the revision for correction. |
| Resume | Notify the requester in the dashboard and by email. Open M05. Only an approved action can proceed to M06. | Declined, expired, returned or changed requests require a fresh proposal and review. D03 grant and finance decisions never use T09. |
| Confirm | Authenticate the original requester, lock the proposal and check for prior execution. For a new effect recheck both grants, independent approval, time, revision and business state. | Store one execution, business result, retry result, audit and dispatch intent atomically. Roll back on failure. |
| Recover | T04 distinguishes review, execution and delivery. N07 handles delivery problems. | Retry known delivery failures separately. Reconcile unknown provider outcomes first. |

The demo window ends 15 minutes after creation. Approval never extends it. Refuse new execution at or after expiry. Validate the window with measured review times. Live timing needs D25 approval. Invalidate a preview when its draft, recipient, message, renewal, template, session, visits or affected roster changes. With no independent reviewer, leave the proposal pending until expiry.

## Audit and delivery

Append the request reference, actual person, tool, safe arguments, time, result and refusal reason. Link draft, proposal, revision, decision, execution and delivery references where applicable. Record failed attempts separately after rollback. Block effects if required evidence cannot be recorded.

Use durable per-actor and provider limits shared across processes. Count every recipient. Derive limits from measured load, fan-out and free allowances. Defer or refuse safely when unavailable. Share the reminder dispatch identity with scheduled messages. Recheck current recipients before sending. Keep provider calls outside transactions.

## Acceptance and packaging

1. Compare the catalogue with the live tool list and JSON schemas in MCP Inspector. Validate all nine tools against synthetic data and controlled inboxes.
2. Package with Anthropic's MCPB CLI. Install through Claude Desktop settings on a clean configuration. Capture the working session and installation steps.
3. Freeze Appendix A's 15 requests and expected first choices. Measure each in a fresh context before tuning descriptions. Repeat the same cases. Keep the answer key away from the model.
4. Save both scores and exact edits in `evidence/routing-table.md`. Record extra calls, refusals and execution safety independently. Run MCP-01 through MCP-14, including the three bypass cases in the threat model.
