---
name: trace-mcp-execution
description: "Reconstruct an FFA staff tool incident from supplied traces after a bypass attempt, disputed approval, retry, timeout or unexpected effect."
---

1. Select the matching Appendix A case in `FFA_PRD_v4.2.md` and the J15 stage in `docs/design/user-flows.md`. Identify the disputed request, tool, expected effect and observation window. Label unmatched incidents separately. Follow `.agents/rules/mcp-rules.md`.

2. Join supplied request and audit entries by request ID. Follow available draft, proposal, revision, decision, execution, business record and dispatch references. Mark each missing link or inapplicable stage. Follow `.agents/rules/data-rules.md`.

3. Order linked events by recorded time and sequence. Note clock differences and unresolved ties. Group concurrent attempts and retries by request key and proposal ID. Distinguish a client refusal from a server refusal using the request trace. Follow `.agents/rules/api-rules.md`.

4. Compare the recorded people behind the requesting, reviewing and confirming accounts. Match each event to the supplied grant history. Record identity gaps, changes and revocations. Follow `.agents/rules/security-rules.md`. Follow `.agents/rules/access-rules.md`.

5. For a proposal, compare creation, expiry, review and confirmation times. Compare the reviewed preview with the execution snapshot by revision, target, content and recipients. Link any returned, invalidated or rejected revision to the next proposal when evidenced. Identify the first changed field and its evidence.

6. Compare snapshots before proposal, after proposal, after review and after each confirmation where available. Pair each retry with the original request, including replays after expiry. Count distinct committed effects by business reference. Match retries to execution receipts and compare T04 observations with the timeline.

7. For a cancellation, compare the session, roster, visits and grace records across the event. For a payment issue, link the request to the finance finding by payment reference. Leave any unresolved amount for finance review. Follow `.agents/rules/attendance-rules.md`.

8. Join dispatch records to provider references. Separate reviewer and requester notices from affected-family messages. Count queue entries, delivery attempts and confirmed outcomes separately. Identify the last evidenced stage for each uncertain delivery. Follow `.agents/rules/integration-rules.md`.

9. Report the earliest supported deviation or the evidence gap that prevents a finding. Include the event timeline, expected and observed effects, and source references. Add the case to the matching report under `evidence/`, such as `proposal-flow.md`, `bypass-attempts.md`, `duplicate-confirm.md`, `proposal-expiry.md`, `identity-check.md` or `audit-log.md`. Follow `.agents/rules/quality-rules.md`.
