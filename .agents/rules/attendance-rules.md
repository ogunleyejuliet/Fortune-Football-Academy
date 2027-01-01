---
trigger: model_decision
description: "Use for T02 rosters, T08 cancellations, session eligibility, cards, grace, fallback, visits, exits and handovers."
---

# Training access, visits and safe departure

FFA_PRD_v4.2.md | Sections 4, 6, 7, 15, 16, 17

1. Confirm lead, backup and escalation cover. Pause digital check-in if cover or verification fails. Use supervised fallback. Resume after reconciliation and recorded lead confirmation in R01.  
   **Why** Reception needs an escalation route for the entire shift.

2. Resolve a unique eligible session or ask reception to choose among valid matches. Check identity, assignment, weekday, session state, coverage or grace. Allow entry from one hour before training until session end. Deny confirmed wrong-day entry. Refer missing assignment or uncertain evidence to staff.  
   **Why** Payment alone cannot establish today's training rights.

3. Use a spare card only for a verified player and the current visit. Record the operator and reason. Apply the ordinary entry checks.  
   **Why** A shared card must not carry one child's identity to the next scan.

4. Issue separately revocable digital and printable QR credentials on first verified membership. Use opaque identifiers. Revoke the lost credential on a G13 or R04 report. Rotate any shared compromised identifier. No replacement charge. Confirm reprint policy before promising a copy.  
   **Why** A lost card must not change coverage, visits or grace.

5. After expiry count the next three assigned non-cancelled sessions. Consume one on first admitted entry or confirmed absence at close. Reconcile disputed evidence before counting a miss. Deny further training once exhausted.  
   **Why** Missed sessions consume grace but do not prove attendance.

6. Never create grace before activation, without an assignment or for a future charge. Refer overdue TDP instalments and overlapping obligations to review under decision D03.  
   **Why** The monthly expiry rule cannot settle an unresolved instalment policy.

7. Keep check-in and checkout modes explicit. Separate refusals from attendance. After a matched exit allow eligible re-entry during the same session. Preserve every real movement under one attendance and one possible grace use.  
   **Why** A repeated scan and a genuine re-entry have different effects.

8. On effective cancellation stop entry, refresh the roster, preserve visits and exits, and reverse any incorrect grace use.  
   **Why** A cancelled session cannot consume a training entitlement.

9. Match a real departure to an open movement. Preserve the first recorded exit on replay. Refer missing or ambiguous evidence to R05. Never invent a time or prevent physical departure.  
   **Why** A missing scan is not proof that a child left.

10. Treat authorised collection separately from exit. Follow D14 for disputes and emergencies.  
   **Why** A QR scan does not identify the collecting adult.

11. Record fallback number, operator, player evidence, session, direction and observed time. R06 reconciles events in observed order against evidence available then. Send uncertain matches to H16 without duplicate messages or debits.  
   **Why** Backdated payments can change what today's register appears to show.

12. For T02 distinguish expected, checked-in, checked-out and unresolved visits for today's session. Include the last refresh time. Never infer absence from an empty register.  
   **Why** An incomplete register can hide a visit.

13. Serialise cancellation with entry. Recheck the session and affected roster. Require additional staff review when entries exist. Preserve the reason and effective time.  
   **Why** A player can arrive between the original preview and confirmation.

14. Limit card content to photo, name, player ID, brand, opaque QR and verified academy contact. Exclude health, billing, guardian and changeable plan information.  
   **Why** A printed card can be seen by strangers.
