---
name: reconcile-payment-discrepancies
description: "Investigate disputed FFA payments, sibling allocations, T03 status differences or T06 review flag changes from supplied finance evidence."
---

1. Record the disputed reference, symptom, currency and time window. Identify the evidence cutoff for each financial snapshot. Follow `.agents/rules/access-rules.md`.

2. Trace the purchase or order to invoice revisions, payment attempts, verified funds, allocations, receipts and linked corrections. Record missing links and multiple matches. Follow `.agents/rules/data-rules.md`.

3. Order receipt, verification, posting and reversal events by time. Group requests by retry key and callbacks by provider reference and event ID. Use request IDs to distinguish retries from separate attempts. Identify distinct verified payments. Follow `.agents/rules/api-rules.md`. Follow `.agents/rules/integration-rules.md`.

4. For each payment, sum posted allocations less linked allocation reversals. Subtract that net amount from verified funds. Compare the remainder with recorded unmatched funds at the same cutoff. Show the difference and any unexplained adjustments by currency. Follow `.agents/rules/payment-rules.md`.

5. Match each receipt line to its invoice and child. Compare expected and recorded coverage dates for each sibling before and after corrections. Follow `.agents/rules/membership-rules.md`.

6. Compare any T03 response field by field with the corresponding financial snapshot. Record discrepancies in attempt, verification, allocation, unmatched amount and receipt references. Mark time gaps that prevent comparison. Follow `.agents/rules/mcp-rules.md`.

7. Place each T06 set, clear or restore request on the timeline. Compare the reason, prior value, requested revision, observed revision and resulting value. Compare financial fields on both sides of the event. Identify intervening postings.

8. Return the earliest supported discrepancy, timeline, amounts by child and evidence references for finance review. Identify the missing event if the cause remains uncertain. Pass suspected tool execution defects to `trace-mcp-execution` with the request ID.
