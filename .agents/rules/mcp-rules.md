---
trigger: model_decision
description: "Use for Claude Desktop, MCPB, staff tools T01 to T09, proposals, human approval, confirmation, replay, routing or approval bypass tests."
---

# Staff tools and human approval

FFA_PRD_v4.1.md | Sections 3, 6 to 11, 13 to 15, 17, 18 and Appendices A and B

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

6. Create a PENDING proposal and stop. Return its ID, preview, creation time and expiry. Only proposal, audit and retry records may change. Follow `api-rules.md` on replay.  
   **Why** A proposed action must leave the business record and delivery queue unchanged.

7. Take Approve or Reject only through a separate authenticated FFA review action. Bind the decision to the expected revision. Capture the human decision time. Keep approvals outside MCP.  
   **Why** The model can repeat a claim of consent but cannot supply the human decision.

8. For synthetic tests use the provisional 15-minute window from creation. Approval never restarts it. Refuse at or after expiry. Require D25 before live use.  
   **Why** A reviewer can work from an outdated preview. The demo duration is not signed policy.

9. Allow T09 only the proposal ID. Lock the proposal. Return an existing permitted execution receipt without a second effect. For a new execution require APPROVED status and the checks in section 7.  
   **Why** Two simultaneous confirmations must not produce two operations.

10. Recompute the proposed effect using current server records. Invalidate a changed recipient, template, message, renewal, session or roster. Require a fresh proposal and review after rejection, expiry or invalidation.  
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
