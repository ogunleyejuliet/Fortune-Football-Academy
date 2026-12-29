---
trigger: glob
description: "Apply to public pages, guardian screens, staff approvals, interactive components, accessibility and styles."
globs: "**/*.tsx, **/*.css"
---

# Visible interaction states

FFA_PRD_v4.1.md | Sections 6, 8, 12 and Appendix A

1. Clear the current detail view when the selected record changes. Ignore responses for an earlier selection.  
   **Why** A late response can show details for the wrong child.

2. Keep the active session, scan direction, connection state and event reference visible together.  
   **Why** Staff must be able to identify the last attempt during a handover.

3. Show the decision and next action. On timeout show Outcome unknown, keep the original reference and offer status lookup or supervised fallback. Block a fresh key for the pending attempt.  
   **Why** A second submission can make the original event harder to reconcile.

4. On payment previews show the payer, affected children, invoices, dates, total and difference. Disable confirmation for stale or unbalanced previews.  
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

10. Provide Home, About, Programmes, Coaches, Facilities, FAQs and Contact on mobile and desktop. Keep Enquire, Sign in and footer contact and privacy links reachable.  
   **Why** Families need a complete route from discovery to contact.

11. Show approved programme routes and effective fees or a contact option. Keep unpublished profiles, live capacity, child details and unverified claims out of public copy and metadata.  
   **Why** Visitors may act on a price or schedule they see.

12. Show a short privacy notice with FR-003. Keep safe values on validation errors. Distinguish submitting, retry and generic acknowledgement. Keep personal data out of URLs.  
   **Why** A family can recover from a lost response without exposing private details.

13. Separate My requests from Awaiting my review. Display the requester, exact change, target, recipient list, message, Lagos expiry and existing visits in the authorised review view. Provide Approve and Reject with a rejection reason.  
   **Why** Reviewers need the actual consequences before deciding.

14. Display decision, execution and delivery separately. On interrupted confirmation, offer a status lookup with the same proposal ID.  
   **Why** Approval alone does not establish delivery.
