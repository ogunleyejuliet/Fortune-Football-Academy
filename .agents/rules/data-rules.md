---
trigger: glob
description: "Apply to persistent data, business identifiers, version history, imports and transactional integrity."
globs: "**/*.prisma, **/*.sql"
---

# Stored records and integrity

FFA_PRD_v4.1.md | Sections 7, 9, 10, 11, 15 and Appendix B

1. Preview imports and separate valid, duplicate, invalid and uncertain rows. Match verified identifiers only.  
   **Why** Children can share a name or surname.

2. Track the source batch and stable row identity. Reordering a file must not create new records.  
   **Why** Staff may upload a corrected export more than once.

3. Finance certifies opening money. Administration verifies dates, grace and card links. Require a second reviewer for disputed links. Hold unresolved rows out of activation.  
   **Why** One incorrect opening record can change a child's access.

4. Apply section 9 across enrolments. Reject overlapping paid dates for the same player and programme. Permit adjacent periods. Keep reversed periods as history.  
   **Why** Two enrolment IDs can still refer to one child's coverage.

5. Link each paid period to either a valid funding allocation or an approved opening record. Reject both or neither.  
   **Why** Every paid period must have one traceable origin.

6. Commit each business effect, audit event, retry result and required notification jobs together. Include the unique execution record on confirmed proposals.  
   **Why** A crash must not separate the business change from its evidence.

7. Keep protected history append-only. Record the actor, action, time, object and correction reason.  
   **Why** A later edit must not erase what staff originally recorded.

8. Keep historical observations separate from later corrections. Record when evidence became available as well as when it applied.  
   **Why** A backdated payment cannot explain what reception knew at the door.

9. Enforce one active personal card per player, one open grace episode per enrolment and one grace use per episode and session. Serialise competing grace updates.  
   **Why** Two reception desks can otherwise consume the same allowance twice.

10. Model one customer per guardian and one order per purchase or renewal in the demonstration. Link invoices and separate payment attempts. Keep login sessions distinct from training sessions.  
   **Why** Counting payment retries as orders misrepresents business activity.

11. Preserve the exact proposal, target revisions, decision, reviewer and timestamps. Enforce one execution per proposal across restarts and concurrent callers.  
   **Why** Mutable previews and process-local locks cannot prove what ran once.

12. Keep public drafts and published versions separate. Preserve approval and withdrawal history. Reserve withdrawn slugs under section 9.  
   **Why** Reusing a public identifier can expose a different record.

13. Keep a draft's source versions and discard time. Record the previous and new flag states with their revision.  
   **Why** An undo operation needs evidence of the state it can safely restore.
