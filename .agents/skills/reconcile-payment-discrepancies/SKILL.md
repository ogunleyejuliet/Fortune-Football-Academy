---
name: reconcile-payment-discrepancies
description: "Investigate disputed FFA payments, sibling allocations, T03 status differences or T06 review flag changes from supplied finance evidence."
---

1. Classify the charge as registration, first membership, renewal or instalment. Record the disputed Paystack reference, symptom, currency and time window. Identify the evidence cutoff for each financial snapshot. Follow `.agents/rules/access-rules.md`.

2. Join each temporary registration or purchase reference to invoice revisions, payment attempts, verified funds, allocations, receipts and linked corrections. Record missing links and multiple matches. Follow `.agents/rules/data-rules.md`.

3. Order receipt, verification, posting and reversal events by time. Group requests by retry key and callbacks by provider reference and event ID. Use request IDs to distinguish retries from separate attempts. Compare authoritative receipt time with the invoice deadline. Separate delayed callbacks, expired offers and distinct verified payments. Follow `.agents/rules/api-rules.md`. Follow `.agents/rules/integration-rules.md`.

4. For each payment, sum posted allocations less linked allocation reversals. Subtract that net amount from verified funds. Compare the remainder with recorded unmatched funds at the same cutoff. Show the difference and any unexplained adjustments by currency. Follow `.agents/rules/payment-rules.md`.

5. Map each receipt line to its registration or child. Compare observed results with J02 and J07 to J09 in `docs/design/user-flows.md`. For each sibling, align setup eligibility, prior expiry, grace attendance, funded dates, card issuance and placement task. Distinguish a missing assignment from a failed posting. Follow `.agents/rules/membership-rules.md`.

6. Compare any T03 response field by field with the corresponding financial snapshot. Record discrepancies in attempt, verification, allocation, unmatched amount and receipt references. Mark time gaps that prevent comparison. Follow `.agents/rules/mcp-rules.md`.

7. Place each T06 set, clear or restore request on the timeline. Compare the reason, prior value, requested revision, observed revision and resulting value. Compare financial fields on both sides of the event. Identify intervening postings.

8. Return the earliest supported discrepancy, timeline, amounts by child and evidence references for finance review. Link the issue to the F05 case and any F06 proposal or D03 decision. Identify the missing event if the cause remains uncertain. Pass suspected tool execution defects to `trace-mcp-execution` with the request ID.
