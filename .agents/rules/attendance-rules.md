---
trigger: model_decision
description: "Use for T02 rosters, T08 cancellations, session eligibility, cards, grace, fallback, visits, exits and handovers."
---

# Training access, visits and safe departure

FFA_PRD_v4.1.md | Sections 4, 6, 7, 15, 16, 17

1. Record primary and backup acknowledgements and the escalation route. If cover fails, pause new digital check-ins and invoke the supervised fallback. Require lead confirmation before resuming.  
   **Why** Reception needs an escalation route for the entire shift.

2. Resolve a valid personal card or verified spare. Check the assigned session, weekday, open status, coverage and overdue obligations for that player. Never substitute a day because a group has space.  
   **Why** Payment alone cannot establish today's training rights.

3. Use a spare card only for a verified player and the current visit. Record the operator and reason. Apply the ordinary entry checks.  
   **Why** A shared card must not carry one child's identity to the next scan.

4. Require the approved replacement payment before issuing a replacement. Revoke the old card without changing visit or grace history.  
   **Why** A lost card must not reset training rights.

5. Apply D03 after expiry or a missed instalment. Refer exhausted allowances to administration. When the rule or evidence is missing, request review without automatic admission, refusal or deduction.  
   **Why** An unknown allowance is not an exhausted one.

6. No grace before activation or for a future charge. Keep overlapping obligations in the existing episode. Refer unresolved overlap rules for review. Close the episode only after all triggers are resolved.  
   **Why** An extra invoice cannot create extra training rights.

7. Record refusals separately. Accept at most one visit per player and session. Replays consume no grace and never switch direction. Refer re-entry after checkout to D06.  
   **Why** A repeated tap cannot prove another visit.

8. Apply FR-014 at the approved effective time. Refresh the roster, stop new entries and prevent grace use. Preserve visits and allow departure.  
   **Why** Cancellation cannot erase a player's presence.

9. Close only a matched open visit. Refer ambiguous exits to staff. Never invent a departure time. Never let billing block physical departure.  
   **Why** A missing scan is not proof that a child left.

10. Treat authorised collection separately from exit. Follow D14 for disputes and emergencies.  
   **Why** A QR scan does not identify the collecting adult.

11. Record the numbered fallback reference, operator, player evidence, session, direction and observed time. Match existing events before posting. If identity or ordering is uncertain, preserve evidence and escalate without another debit or alert.  
   **Why** Backdated payments can change what today's register appears to show.

12. For T02 distinguish expected, checked-in, checked-out and unresolved visits for today's session. Include the last refresh time. Never infer absence from an empty register.  
   **Why** An incomplete register can hide a visit.

13. Serialise cancellation with entry. Recheck the session and affected roster. Require additional staff review when entries exist. Preserve the reason and effective time.  
   **Why** A player can arrive between the original preview and confirmation.
