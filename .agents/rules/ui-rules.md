---
trigger: glob
description: "Apply to public pages, guardian screens, staff approvals, interactive components, accessibility and styles."
globs: "**/*.tsx, **/*.css"
---

# Visible interaction states

FFA_PRD_v4.2.md | Sections 3, 4, 8, 12, 13 and 15 plus Appendices C and D

1. Clear the current detail view when the selected record changes. Ignore responses for an earlier selection.  
   **Why** A late response can show details for the wrong child.

2. Keep the active session, scan direction, connection state and event reference visible together.  
   **Why** Staff must be able to identify the last attempt during a handover.

3. Show the decision and next action. On timeout show Outcome unknown, keep the original reference and offer status lookup or supervised fallback. Block a fresh key for the pending attempt.  
   **Why** A second submission can make the original event harder to reconcile.

4. Preview authorised children or registration references, charges, dates, totals and consequences. Disable stale or unbalanced confirmation.  
   **Why** The operator must see exactly what the payment would cover.

5. Show pending, failed and confirmed states separately. Show a final receipt reference only for a confirmed posting.  
   **Why** A pending attempt can otherwise look like a request to pay again.

6. Label amounts due now separately from future amounts.  
   **Why** A single total can mislead a parent about what is overdue.

7. Provide distinct loading, empty, denied, unavailable and error states. Never use a stale record as a loading placeholder.  
   **Why** A missing result and an access denial require different actions.

8. Support keyboard navigation and visible focus across public and protected screens. Label fields and announce errors and status changes. Never rely on colour alone.  
   **Why** Users must be able to complete a flow without a mouse or colour cues.

9. When a protected field is hidden, omit it from tooltips, summaries and confirmation text too. Use only the fields returned for this view.  
   **Why** A secondary label can expose a balance that the main screen hides.

10. Use W01 to W10 and A01. Keep the fixed header, accessible mobile menu, logo and Register your kid action. Show My dashboard for signed-in users. Follow J01 for approved copy, one Programmes page and contact paths.  
   **Why** Families need a complete route from discovery to contact.

11. Show approved programme routes and effective fees or a contact option. Keep unpublished profiles, live capacity, child details and unverified claims out of public copy and metadata.  
   **Why** Visitors may act on a price or schedule they see.

12. Give W08 a short privacy notice. Prefill verified guardian fields. Retain safe values for this session only. Clear on completion or logout. W09 explains the follow-up and W10 shows the authorised next step.  
   **Why** A family can recover from a lost response without exposing private details.

13. Separate My requests from Awaiting my review. Show J15 previews with masked recipients, impact, requester, expiry and applicable visits. Offer approval, reasoned rejection or return. Keep decisions distinct from execution.  
   **Why** Reviewers need the actual consequences before deciding.

14. Display decision, execution and delivery separately. On interrupted confirmation, offer a status lookup with the same proposal ID.  
   **Why** Approval alone does not establish delivery.

15. Use docs/design/design-system.md and generated semantic and component tokens. Preserve Plus Jakarta Sans, Light, Dark, System and reduced motion. Never edit generated CSS by hand.  
   **Why** Raw styles can break theme and typography consistency.

16. Apply J04 per child. Keep receipts, plan exploration, help and Ask FFA available after verified setup. Explain locked features and show the relevant next step. Never redirect a paid player awaiting placement to payment.  
   **Why** Different siblings may have different rights.

17. Use Appendix C for entry and return paths. Restore authorised filters, scroll, selected child and focus. After interruption resume a safe draft or status view without replaying a write. Route handoffs to the recipient queue while keeping the actor in their own workspace.  
   **Why** A handoff must not navigate a user into another role.

18. Use section 15 for P2 fallbacks. Hide unavailable actions. Keep Q169 order and Q205 mobile navigation provisional. Support narrow widths and zoom without losing controls.  
   **Why** An optional feature must not create a dead end.

19. Apply J13 to referrals and support. Show the reference and working return path even before threads ship. When enabled, allow reopening within seven days of resolution, then offer a new case.  
   **Why** A family must be able to follow up without losing context.
