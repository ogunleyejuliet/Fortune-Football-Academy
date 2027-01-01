---
trigger: model_decision
description: "Use for test design, Brief Three evidence, assessment, release gates and completion reports."
---

# Acceptance and release evidence

FFA_PRD_v4.2.md | Sections 5, 12, 14, 17 and 18 plus Appendices A to D

1. Map each change to the applicable requirement, decision and acceptance case. Record expected behaviour, observed behaviour and evidence.  
   **Why** A working screen alone cannot prove that the underlying operation is correct.

2. Report passed, failed, pending and deferred separately. Record the blocker for pending tests and the approved scope reason for deferrals. Never report an unexecuted test as passed.  
   **Why** A blocked check cannot count as release evidence.

3. Map Appendix C entries to J01 through J15. Check entry, primary action, interruption, return and disabled-feature fallback. Cover U01 to U25 and the 24 Appendix D findings. Use WEB-01 to WEB-03 and MCP-01 to MCP-14 in Appendix A.  
   **Why** A passing retrieval test does not prove tool safety or live readiness.

4. Use section 12 for scan speed and visible recovery. Use signed D09 values for restore time and acceptable data loss. Record missing limits as pending.  
   **Why** A response deadline cannot establish backup readiness.

5. Verify the section 12 device, accessibility, concurrent access, backup and recovery cases before release.  
   **Why** A successful desktop demonstration cannot establish operational readiness.

6. Map each enabled workflow to sections 17 and 18. Before live attendance require D08, D09, D14, trained shift cover and a supervised fallback drill. Check disabled paths cannot run.  
   **Why** Passing the demonstration does not prove live readiness.

7. Use the fixed cohort and counting rules in section 14. Record unresolved cases and external work in the evidence.  
   **Why** Removing difficult cases makes the result look better than it is.

8. Apply section 14 to independent completion, accuracy with reconciliation, median staff time and total staff time. Hold expansion for any failure or incomplete comparison.  
   **Why** A lower median can conceal a larger total workload.

9. After a critical failure, require regression evidence and another observed cycle without critical errors for the affected workflow.  
   **Why** Correcting one record does not prove the cause is fixed.

10. Require developer evidence of migration, inspection, at least 50 distinct synthetic guardian customers and 200 actual synthetic membership purchases or renewals before MCP work. Exclude retries.  
   **Why** A tiny fixture set or repeated payment attempts can hide matching errors.

11. Use the same 15 Appendix A requests before and after tuning. Record expected and actual first calls, extra calls, revised descriptions, both scores and method in `evidence/routing-table.md`. Count misses separately from permission outcomes.  
   **Why** Successful routing can still lead to an unsafe effect.

12. Require evidence of proposal creation with unchanged target, independent review, one effect after confirmation and logged refusals. Record the skip, chained-call and false-approval attempts separately. Preserve failures and reruns.  
   **Why** A model declining a prompt cannot prove that the server refused an operation.

13. Require Inspector JSON results for all nine tools before desktop use. Verify an installed MCPB extension and a captured session. Keep the hosted app and local installation evidence distinct.  
   **Why** A working website does not demonstrate the desktop connection.

14. Apply Appendix B to discovery, named docs, threat derivations, Git history, hardening, hosting, README and all five submission items. Record D27 uncertainties. Never claim live approval from a demo.  
   **Why** The assessor must be able to reproduce the stated results.

15. Require evidence of Paystack replay, two siblings with different dates, full groups during payment, one last place contested, late renewal after a miss versus attendance, cancellation, re-entry and lost credentials.  
   **Why** These cases cross service boundaries and expose conflicting state changes.

16. Check cited, unsupported, stale and restricted questions plus provider outage. Separate retrieval outcomes from staff tool routing scores.  
   **Why** One evaluation cannot establish the accuracy of both systems.

17. Validate design token generation, aliases, drift, themes and critical responsive journeys against section 8. Inspect the rendered font and keyboard behaviour.  
   **Why** A correct generated stylesheet does not establish what a user sees.
