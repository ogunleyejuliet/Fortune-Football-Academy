---
trigger: model_decision
description: "Use for registration offers, invoices, Paystack, sibling allocations, receipts, T03, T06 and finance exceptions."
---

# Financial posting and reconciliation

FFA_PRD_v4.2.md | Sections 4 to 7, 9, 10, 13 and 17

1. Charge ₦20,000 per child separately from membership. Give registration offers 72 hours. Honour issued membership rates for seven days. Use director-approved dated plans only. Keep reference prices out of live checkout.  
   **Why** The two invoice types have different validity and consequences.

2. For TDP use the approved upfront or instalment schedule. Never derive instalments by dividing the upfront fee. Reject arbitrary splits.  
   **Why** The approved totals can differ.

3. Accept Paystack only. Exclude cash, manual transfers, POS, uploaded proof and staff certification of settlement.  
   **Why** Historical collection practices are outside the product.

4. Use Paystack test mode for the capstone. Require D21 before live charges. Never create automatic debits.  
   **Why** Families authorise individual payments.

5. Calculate the NGN total in kobo on the server from authorised open invoice revisions. Give each Paystack attempt a unique reference.  
   **Why** A browser can submit a stale amount.

6. Verify webhook signatures against the original payload. Confirm directly with Paystack. Match reference, NGN currency, amount and success to the stored attempt. Never trust redirects.  
   **Why** A success page alone cannot establish receipt of funds.

7. Compare authoritative receipt time with invoice expiry. Recheck payer authority and invoice revisions. Honour delayed evidence of timely payment. Preserve late or disputed funds for F05.  
   **Why** A delayed notification does not mean payment was late.

8. Offer eligible changes before payment. Reconcile existing attempts before replacing an offer. Retire the old version and issue its replacement together. Old links show status only.  
   **Why** Overlapping attempts can collect twice.

9. Match the full sum to authorised lines. Post sibling allocations, separate entitlements and one itemised PDF receipt once. Offer secure download and email. Preserve excess, duplicate or mismatched funds for F05 without partial allocation, settlement receipt or new rights.  
   **Why** A repeated callback and a genuine second payment need different treatment.

10. Start checkout only on confirmed terms. Reuse an open invoice per obligation. For pending or unknown outcomes restore B04 under the same reference. Offer retry only after definitive failure or verified cancellation.  
   **Why** Closing the browser does not cancel a charge.

11. On posted registration offer account setup or existing sign-in and a receipt. On first membership apply activation, card issuance and any placement task. Preserve these results if email fails.  
   **Why** Registration and membership fund different outcomes.

12. Require an evidenced F06 proposal and independent D03 decision for a linked correction. Preserve the original, visits and unaffected siblings. No routine refunds. Investigate duplicate charges separately.  
   **Why** A reversal must leave the money traceable.

13. Return the stored attempt, verification, allocation and unmatched states separately in T03. Include permitted invoice splits and receipt references. Never contact Paystack or certify funds from a lookup.  
   **Why** A successful attempt alone cannot prove which sibling invoices were settled.

14. Restrict T06 to the review flag. Require a reason and return prior and new values. Reject stale restoration. Leave unresolved cases, totals, allocations, receipts and coverage intact.  
   **Why** Clearing a marker is not a financial correction.
