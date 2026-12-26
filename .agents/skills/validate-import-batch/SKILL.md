---
name: validate-import-batch
description: "Assess an initial or corrected FFA historical import or synthetic demonstration batch from related exports and control totals."
---

1. Identify the batch purpose and cutoff from the supplied manifest. List each file, sheet, record type, export time, row count and available controls. Separate historical and demonstration batches. Follow `.agents/rules/security-rules.md`.

2. Map columns to target fields using the supplied definitions. Record the stable key for each record type. List missing fields, incompatible formats, duplicate keys and uncertain mappings. Follow `.agents/rules/data-rules.md`.

3. For a correction, match rows to the prior export by stable key. Count added, removed, changed and unchanged rows. List ambiguous matches separately. Link earlier issues to their current rows and mark resolved or recurring issues.

4. Build a guardian and player index. Join enrolments, memberships and training groups. Report unmatched references and conflicting assignments with file, sheet and row numbers. Follow `.agents/rules/membership-rules.md`.

5. Match cards and visits to players. Link visits to sessions and assigned groups. Identify ambiguous card histories and events with no matching session. Follow `.agents/rules/attendance-rules.md`.

6. Trace orders to invoices, attempts, payments and allocations using the supplied references. Compare opening balances by player and currency against the finance summary at the cutoff. Reconcile later transactions separately. Follow `.agents/rules/payment-rules.md`.

7. Count each input row once as clear or flagged. Compare their sum with the source count. Compare monetary controls by sheet and currency before combining related rows. Show the difference for each control and list missing totals.

8. Return a readiness report by sheet. Include mapping gaps, changed rows, control differences, unresolved references, outstanding approvals and the corrections needed for the next export. Follow `.agents/rules/quality-rules.md`.
