---
trigger: model_decision
description: "Use for Claude Desktop, MCPB, staff tools T01 to T09, proposals, human approval, confirmation, replay, routing or approval bypass tests."
---

# Staff tools and human approval

FFA_PRD_v4.2.md | Sections 3, 6 to 11, 13 to 15, 17, 18 and Appendices A and B

1. Expose only the nine section 6 contracts below. Keep their names, required arguments and tier boundaries aligned with `docs/tools.md`. Resolve conflicts before implementation.  
   **Why** An extra tool can create a path around review.

2. Use `security-rules.md` for identity and `access-rules.md` for grants. Enforce both before every operation, including status, replay and confirmation.  
   **Why** A desktop session can outlive its user's grant.

3. Run T01 to T04 as read-only lookups. Keep T04 decision, execution and notification states separate. Never infer consent from a status query.  
   **Why** An inspected proposal may still be awaiting review.

4. Limit T05 to one unsent draft from a current template. Return a masked recipient preview. Allow discard in FFA and invalidate dependent proposals. Apply `payment-rules.md` to T06.  
   **Why** Tier 2 must permit undo without recalling a message or reversing a payment.

5. For T07 resolve one existing draft. For T08 resolve one session, cancellation reason and effective time. Bind the preview to the intended recipients, content, affected count and target versions.  
   **Why** Reviewing one version cannot authorise a different effect.

6. Create a pending proposal and stop. Return ID, preview, creation and expiry. Allow only proposal, audit and retry records for the requested operation. Route review notices separately. Never enqueue the proposed family communication.  
   **Why** A reviewer needs a task while the proposed business effect must remain unchanged.

7. Accept approval, rejection or return for correction only in an authenticated FFA review of the exact revision. Record reviewer and time. Rejection requires a predefined reason. Return closes the revision. Never allow an edit during review.  
   **Why** A model claim or altered preview cannot establish independent consent.

8. Use a 15-minute demo window from creation. Approval never restarts it. Refuse new execution at or after expiry. Require D25 for live settings.  
   **Why** An old preview may no longer be accurate.

9. T09 takes only proposalId. After current access checks lock the proposal. Return an existing authorised execution receipt even after expiry. Otherwise require approval of this exact revision and every section 7 check.  
   **Why** A lost reply must not trigger a second execution.

10. Recompute the proposed effect from current records. Invalidate changed recipients, drafts, templates, renewals, sessions, visits or rosters. Require a fresh ID and review after rejection, return, expiry or invalidation.  
   **Why** A new payment or visit can make the approved operation unsafe.

11. Apply `attendance-rules.md` for session effects, `integration-rules.md` for dispatch and `data-rules.md` for atomic execution. Mark EXECUTED only on commit. Recover an unknown result through T04 using the same ID.  
   **Why** A lost reply does not prove that the action failed.

12. Capture tool, safe arguments, trusted actor, time, request reference and result. Preserve proposal, decision and execution references. Record refusal reasons separately after rollback. Block actions if required evidence cannot be saved.  
   **Why** A refusal or interrupted request must remain explainable.

13. Exclude arbitrary bulk commands, direct sends, payment verification, refunds, price edits, privilege changes, eligibility overrides, record deletion and arbitrary database operations from the tool surface.  
   **Why** Those operations exceed the reviewed catalogue.

## Tool signatures

| ID | Tier | Required call |
| --- | --- | --- |
| T01 | Read | `list_expiring_memberships(groupId, from, to)` |
| T02 | Read | `get_session_roster(sessionId)` |
| T03 | Read | `get_payment_status(paymentReference)` |
| T04 | Read | `get_proposal_status(proposalId)` |
| T05 | Reversible | `save_reminder_draft(membershipId, templateId)` |
| T06 | Reversible | `set_review_flag(paymentReference, enabled, reason)` |
| T07 | Propose | `propose_send_reminder(draftId)` |
| T08 | Propose | `propose_cancel_session(sessionId, reason, effectiveAt)` |
| T09 | Confirm | `confirm_proposal(proposalId)` |
