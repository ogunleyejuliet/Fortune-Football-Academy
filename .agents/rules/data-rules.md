---
trigger: glob
description: "Apply to persistent data, business identifiers, version history, imports and transactional integrity."
globs: "**/*.prisma, **/*.sql"
---

# Stored records and integrity

FFA_PRD_v4.2.md | Sections 7, 9, 10, 11, 15 and Appendix B

1. For supervised migration only, preview exports and separate valid, duplicate, invalid and uncertain rows. Match verified identifiers only. Keep broad import screens outside the demo.  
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

9. Enforce one active credential per player and medium, one open movement per player and one attendance per player and session. Serialise updates to one open grace episode per enrolment. Enforce one effective use per episode and session.  
   **Why** Two reception desks can otherwise consume the same allowance twice.

10. Model one customer per guardian and one order per purchase or renewal in the demonstration. Link invoices and separate payment attempts. Keep login sessions distinct from training sessions.  
   **Why** Counting payment retries as orders misrepresents business activity.

11. Preserve the exact proposal, target revisions, decision, reviewer and timestamps. Enforce one execution per proposal across restarts and concurrent callers.  
   **Why** Mutable previews and process-local locks cannot prove what ran once.

12. Keep public drafts and published versions separate. Preserve approval, expiry and withdrawal history.  
   **Why** Published facts must remain traceable after a correction.

13. Keep a draft's source versions and discard time. Record the previous and new flag states with their revision.  
   **Why** An undo operation needs evidence of the state it can safely restore.

14. Separate the enquiry, each temporary registration, payer grants, profile revisions and verified links. Preserve appointment history and permission evidence per child.  
   **Why** Siblings may complete profiles in a different order from their registration.

15. Keep one open invoice version per obligation. Enforce unique provider references, event keys, settlement lines and receipts. Retain superseded revisions and failed attempts.  
   **Why** Duplicate callbacks and revised offers can otherwise create a second settlement.

16. Keep one unresolved task per placement need. Lock the group and check dates and available capacity when assigning. Preserve dated roster history.  
   **Why** Two administrators can select the same remaining place.

17. Store opaque credential digests. Keep notification read and archive state separate from business events and delivery attempts.  
   **Why** A leaked identifier or dismissed notice must not alter a real entitlement.
