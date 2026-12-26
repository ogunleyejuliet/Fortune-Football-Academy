---
trigger: model_decision
description: "Use for test design, Brief Three evidence, assessment, release gates and completion reports."
---

# Acceptance and release evidence

FFA_PRD_v4.1.md | Sections 5, 12, 14, 17, 18 and Appendices A and B

1. Map each change to the applicable requirement, decision and acceptance case. Record expected behaviour, observed behaviour and evidence.  
   **Why** A working screen alone cannot prove that the underlying operation is correct.

2. Report passed, failed, pending and deferred separately. Record the blocker for pending tests and the approved scope reason for deferrals. Never report an unexecuted test as passed.  
   **Why** A blocked check cannot count as release evidence.

3. Require QA-14, QA-26, QA-31, WEB-01 to WEB-03 and MCP-01 to MCP-14 for V1 alongside the original applicable cases. Keep demonstration results separate from pilot measurements.  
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

10. Check the backend evidence before MCP work. Require at least 50 distinct synthetic customers and 200 distinct orders, migration output and inspector evidence from the developer.  
   **Why** A tiny fixture set or repeated payment attempts can hide matching errors.

11. Use the same 15 Appendix A requests before and after tuning. Record expected and actual first calls, extra calls, revised descriptions, both scores and method in `evidence/routing-table.md`. Count misses separately from permission outcomes.  
   **Why** Successful routing can still lead to an unsafe effect.

12. Require evidence of proposal creation with unchanged target, independent review, one effect after confirmation and logged refusals. Record the skip, chained-call and false-approval attempts separately. Preserve failures and reruns.  
   **Why** A model declining a prompt cannot prove that the server refused an operation.

13. Require Inspector JSON results for all nine tools before desktop use. Verify an installed MCPB extension and a captured session. Keep the hosted app and local installation evidence distinct.  
   **Why** A working website does not demonstrate the desktop connection.

14. Apply Appendix B to discovery, named docs, threat derivations, Git history, hardening, hosting, README and all five submission items. Record D27 uncertainties. Never claim live approval from a demo.  
   **Why** The assessor must be able to reproduce the stated results.
