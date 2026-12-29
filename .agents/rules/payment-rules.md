---
trigger: model_decision
description: "Use for invoices, Paystack, transfers, sibling allocations, receipts, T03 payment lookups, T06 flags or reconciliation."
---

# Financial posting and reconciliation

FFA_PRD_v4.1.md | Sections 4, 6, 7, 10, 13, 17

1. Use signed, dated rates for the selected plan. Preserve issued invoice terms. Hold unresolved registration and term charges under D01 and D02.  
   **Why** Conflicting published prices can cause double billing.

2. For TDP use the approved upfront or instalment schedule. Never derive instalments by dividing the upfront fee. Reject arbitrary splits.  
   **Why** The approved totals can differ.

3. Record the collector, amount, time and reference for cash. Verify transfers against the approved payment evidence. Keep disputed receipts unverified. Do not accept a screenshot alone.  
   **Why** A claimed transfer may not have settled.

4. Use Paystack test mode for the capstone. Require D21 before live charges. Never create automatic debits.  
   **Why** Families authorise individual payments.

5. Calculate the NGN total in kobo on the server from authorised open invoice revisions. Give each Paystack attempt a unique reference.  
   **Why** A browser can submit a stale amount.

6. Validate callback authenticity and confirm the transaction directly with Paystack. Match reference, amount, currency and successful status. Ignore redirects as proof.  
   **Why** A success page alone cannot establish receipt of funds.

7. Use verified receipt time for payment timeliness. Reconcile uncertain outcomes before suggesting another payment. At posting recheck payer rights, invoice revisions and the placement result.  
   **Why** A payment can arrive on time even if verification occurs after the hold expires.

8. Send verified cash, transfer and Paystack funds through the same posting service. Match the full sum to authorised, unpaid charges for the verified family.  
   **Why** One charge may attract competing payment attempts.

9. Post all sibling allocations, applicable coverage and one itemised receipt together. Ignore duplicate provider events. If a distinct verified payment cannot settle every line, hold it unmatched without changing coverage or issuing a settlement receipt.  
   **Why** A repeated callback and a genuine second payment need different treatment.

10. Keep a payment spanning pilot and non-pilot charges wholly in the existing process. Block related live changes until reconciled.  
   **Why** Two systems must not own one transfer.

11. Reconcile counted cash and verified transfers daily. Record unmatched money, arrears and confirmed losses separately.  
   **Why** A late payment does not establish revenue loss.

12. Use a linked correction approved by a second authorised person. Recompute the affected balance and show unapplied funds to finance. Preserve the original receipt, visits and unaffected sibling coverage.  
   **Why** A reversal must leave the money traceable.

13. Return the stored attempt, verification, allocation and unmatched states separately in T03. Include permitted invoice splits and receipt references. Never contact Paystack or certify funds from a lookup.  
   **Why** A successful attempt alone cannot prove which sibling invoices were settled.

14. Restrict T06 to the review flag. Require a reason and return prior and new values. Reject stale restoration. Leave unresolved cases, totals, allocations, receipts and coverage intact.  
   **Why** Clearing a marker is not a financial correction.
