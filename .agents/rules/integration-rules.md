---
trigger: model_decision
description: "Use for provider calls, delivery workers, shared rate budgets, test configuration or attendance hardware."
---

# Provider delivery and recovery

FFA_PRD_v4.2.md | Sections 7, 10, 13, 15, 17

1. Keep external calls outside database transactions.  
   **Why** A slow provider must not hold application locks.

2. Separate test and live credentials, destinations and references. Restrict demonstration mail to controlled inboxes. Reject demo connections to live services.  
   **Why** An isolated database alone cannot prevent a real delivery.

3. Do not add paid fallback providers. Keep independent workflows available during an outage.  
   **Why** A provider failure must not change cost or block unrelated work.

4. Use one dispatch identity for scheduled and staff reminders. Include event, recipient, template, membership period and scheduled date. Track each attempt and provider reference.  
   **Why** A scheduled job and a staff request can target the same reminder.

5. Recheck the recipient, permissions and current event version before dispatch. Suppress obsolete messages. Deliver the approved cancellation notice to affected recipients.  
   **Why** Families still need to know that a session was cancelled.

6. Check the claim token and lease before marking dispatch started. Reject stale worker updates. Reclaim expired claims only before dispatch starts. Reconcile unknown sends with the provider before retrying.  
   **Why** Lease expiry cannot establish whether the provider accepted the message.

7. Expose failed deliveries to administration. Keep committed academy events intact.  
   **Why** A mail failure must not undo an attendance record.

8. Use delayed scanner exports for reconciliation only. Require a verified real-time input for immediate decisions.  
   **Why** A delayed row cannot prove current eligibility.

9. Keep Discord independent. Do not synchronise academy data into staff chat.  
   **Why** FFA retains its existing communication process.

10. Apply section 13 by event. Send the renewal reminder three days before expiry unless renewed. Notify on expiry and each grace use. Email and post a dashboard notice once per real entry and departure. Suppress replays and refusals.  
   **Why** A family needs actual movement evidence and current renewal information.

11. Reserve capacity for every external call and message before dispatch. Use atomic shared counters across processes. Enforce per-caller and provider budgets. Count each recipient in a cancellation.  
   **Why** One command can trigger many deliveries or exhaust a free allowance.

12. Derive limits from measured traffic, recipient counts and provider allowances. Refuse or defer work when capacity is unavailable. Record the decision.  
   **Why** A restart must not let a caller spend the same budget twice.

13. Keep N01 information, N02 assigned work and S03 conversations separate. Show 90 days of notifications. Never let optional settings disable essential notices.  
   **Why** Archiving a message must not close a case or suppress essential contact.

14. Send review and decision notices by email and in the app. Links open authenticated details without performing an action.  
   **Why** A forwarded message cannot convey approval authority.

15. Stop invoice reminders after settlement and setup reminders after activation. Where P2 reminders are enabled, use 24 and 72 hours for unactivated accounts and 48 hours before and same day for assessments. Skip elapsed or replaced triggers.  
   **Why** A changed appointment or completed setup makes a reminder obsolete.

16. Resolve the authorised destination at creation, delivery and opening. Use section 15 fallbacks for unavailable optional features. Leave unapproved timings unset.  
   **Why** An old link must not expose withdrawn content or strand the recipient.
