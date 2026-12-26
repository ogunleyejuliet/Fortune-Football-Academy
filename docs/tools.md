# `docs/tools.md`

# Fortune Football Academy (FFA) | MCP Tool Catalogue

**Project:** Fortune Football Academy Management Platform  
**Capstone:** Builder Track  
**Selected brief:** Brief Three | An Agent That Can Act Safely  
**Protocol:** Model Context Protocol (MCP)  
**Agent client:** Claude Desktop  
**Implementation status:** Proposed tool design

## 1. Purpose

The FFA MCP server will enable authorised academy staff to interact with the academy management platform through natural language.

Staff will be able to retrieve operational information, prepare communications, flag records for investigation and request actions that require human approval.

The server will connect to the same business services used by the FFA web application.

Each tool will have a defined responsibility, permitted arguments, access restrictions and execution behaviour.

The MCP server will remain separate from the Gemini-powered knowledge assistant used to answer academy policy questions.

## 2. Tool classification

The MCP server will implement three tiers of tools based on the consequences of performing each operation.

| Tier | Classification | Behaviour | Human approval |
|---|---|---|---|
| Tier 1 | Read | Retrieves information without changing business records | No |
| Tier 2 | Reversible write | Changes a business record in a way that can be reversed | No |
| Tier 3 | Irreversible action | Proposes an action and waits for approval before execution | Yes |

All three tiers require server-side authorisation and audit logging.

## 3. Tool inventory

| ID | Tool name | Tier | Primary responsibility |
|---|---|---|---|
| T01 | `list_expiring_memberships` | Read | Retrieve memberships approaching expiry |
| T02 | `get_session_roster` | Read | Retrieve assigned players and attendance |
| T03 | `get_payment_status` | Read | Retrieve payment and allocation information |
| T04 | `get_proposal_status` | Read | Retrieve the current state of a proposal |
| T05 | `save_reminder_draft` | Reversible write | Prepare an unsent membership reminder |
| T06 | `set_review_flag` | Reversible write | Flag or unflag a payment for investigation |
| T07 | `propose_send_reminder` | Irreversible action | Propose sending a membership reminder |
| T08 | `propose_cancel_session` | Irreversible action | Propose cancelling a training session |
| T09 | `confirm_proposal` | Irreversible action | Execute an approved proposal |

| Classification | Number of tools |
|---|---:|
| Read tools | 4 |
| Reversible write tools | 2 |
| Irreversible action tools | 3 |
| **Total** | **9** |

## 4. Tier 1. Read tools

Read tools retrieve authorised business information without modifying operational records.

### T01. `list_expiring_memberships`

**Purpose**

Retrieve players whose memberships expire within a specified date range.

**Tool description**

Use this tool when a staff member asks which memberships are approaching expiry, which players need to renew or which memberships expire within a particular period. Use it only to retrieve information.

**Arguments**

| Argument | Type | Required | Description |
|---|---|---|---|
| `groupId` | String | Yes | Training group identifier |
| `from` | Date | Yes | Beginning of the expiry date range |
| `to` | Date | Yes | End of the expiry date range |

**Proposed authorised users**

- Academy Administrator

**Expected output**

- Membership identifier.
- Player identifier.
- Player name.
- Membership plan.
- Membership expiry date.
- Renewal status.
- Number of matching memberships.

**Example request**

> Show me all Foundation players in Group A whose memberships expire within the next seven days.

**Worst possible consequence of an incorrect call**

The agent could expose unrelated player information or identify the wrong memberships for renewal follow-up.

**PRD references:** FR-006, FR-022 and FR-024.

### T02. `get_session_roster`

**Purpose**

Retrieve the players assigned to a particular training session and their current attendance status.

**Tool description**

Use this tool when a staff member asks who should attend a training session, which players have checked in or which visits remain open. This tool retrieves attendance information only.

**Arguments**

| Argument | Type | Required | Description |
|---|---|---|---|
| `sessionId` | String | Yes | Training session identifier |

**Proposed authorised users**

- Academy Administrator
- Receptionist
- Coach assigned to the session

**Expected output**

- Session identifier.
- Training date and time.
- Training group.
- Assigned players.
- Expected attendance.
- Check-in and check-out status.
- Unresolved attendance records.
- Last refresh time.

The response will exclude financial information and unrelated player records.

**Example request**

> Show me the attendance register for today's Foundation training session.

**Worst possible consequence of an incorrect call**

The agent could disclose a child's attendance or training location to an unauthorised person. Staff could also rely on the wrong session register when managing attendance.

**PRD references:** FR-013, FR-023 and FR-024.

### T03. `get_payment_status`

**Purpose**

Retrieve the recorded status of a payment and its relationship to outstanding invoices.

**Tool description**

Use this tool when a finance officer asks whether a payment has been verified, how a transfer was allocated or whether a payment remains unmatched. This tool does not verify new payments or modify financial records.

**Arguments**

| Argument | Type | Required | Description |
|---|---|---|---|
| `paymentReference` | String | Yes | Unique payment reference |

**Proposed authorised users**

- Finance Officer

**Expected output**

- Payment reference.
- Payment method.
- Payment amount.
- Verification status.
- Payment date.
- Associated invoices.
- Allocation amounts.
- Unmatched amount.
- Receipt reference, where available.

**Example request**

> Show me how payment FFA-PAY-001 was allocated between the two siblings.

**Worst possible consequence of an incorrect call**

The agent could disclose sensitive financial information, associate a payment with the wrong family or cause staff to incorrectly believe an outstanding payment has been settled.

**PRD references:** FR-010, FR-011, FR-012 and FR-048.

### T04. `get_proposal_status`

**Purpose**

Retrieve the current state of a previously requested irreversible action.

**Tool description**

Use this tool when a staff member asks whether a proposed action has been approved, rejected, completed or expired. This tool cannot approve or execute a proposal.

**Arguments**

| Argument | Type | Required | Description |
|---|---|---|---|
| `proposalId` | String | Yes | Unique proposal identifier |

**Proposed authorised users**

- Original requester with current access.
- Authorised reviewer responsible for the proposal.

**Expected output**

- Proposal identifier.
- Proposed action.
- Current status.
- Creation time.
- Expiry time.
- Approval status.
- Execution status.
- Permitted outcome details.

**Example request**

> Has the cancellation request for Saturday's training been approved?

**Worst possible consequence of an incorrect call**

The agent could disclose a restricted operational decision or cause a staff member to believe an action has been approved or completed when it remains pending.

**Reference:** Brief Three, Steps 4, 5 and 7. Proposed capstone extension to FFA PRD v4.

## 5. Tier 2. Reversible write tools

Reversible write tools perform limited changes that an authorised user can undo without reversing a financial transaction or recalling an external communication.

Every operation and reversal will create an audit event.

### T05. `save_reminder_draft`

**Purpose**

Prepare a membership renewal reminder without sending it to a parent or guardian.

**Tool description**

Use this tool when a staff member asks to prepare, compose or save a membership renewal reminder for later review. Save the reminder as a draft. Do not use this tool to send a message.

**Arguments**

| Argument | Type | Required | Description |
|---|---|---|---|
| `membershipId` | String | Yes | Membership associated with the reminder |
| `templateId` | String | Yes | Approved reminder template identifier |

**Proposed authorised users**

- Academy Administrator

**Expected output**

- Draft identifier.
- Membership reference.
- Permitted recipient preview.
- Generated message preview.
- Draft creation time.
- Draft status.

**Example request**

> Prepare a membership renewal reminder for membership FFA-MEM-025 using the standard renewal template.

**Reversal mechanism**

An authorised administrator can discard the draft through the FFA application.

Discarding a draft will preserve its audit history. No message will be delivered.

**Worst possible consequence of an incorrect call**

The agent could prepare a reminder for the wrong membership or include outdated renewal information. A staff member could subsequently approve incorrect communication.

**PRD references:** FR-022 and Section 13. Draft management is a proposed capstone extension.

### T06. `set_review_flag`

**Purpose**

Mark a payment for investigation or remove an existing review flag.

**Tool description**

Use this tool when a finance officer asks to flag a payment for investigation or clear a previously applied review flag. The tool changes the review flag only. It cannot verify, reverse, allocate or settle a payment.

**Arguments**

| Argument | Type | Required | Description |
|---|---|---|---|
| `paymentReference` | String | Yes | Unique payment reference |
| `enabled` | Boolean | Yes | Apply or remove the review flag |
| `reason` | String | Yes | Explanation for the requested change |

**Proposed authorised users**

- Finance Officer

**Expected output**

- Payment reference.
- Previous review state.
- Updated review state.
- Reason for the change.
- Recorded timestamp.

**Example requests**

> Flag payment FFA-PAY-042 for investigation because the amount does not match the expected invoice total.

> Remove the review flag from payment FFA-PAY-042. Finance has completed the investigation.

**Reversal mechanism**

An authorised finance officer can restore the previously recorded flag state.

The server will check that another staff member has not changed the flag since the original operation.

**Worst possible consequence of an incorrect call**

The agent could create unnecessary investigation work or remove a flag from a payment that still requires investigation.

The operation must leave payment amounts, verification status, invoice allocations and membership coverage unchanged.

**PRD references:** FR-024, FR-025 and FR-027. The review flag is a proposed capstone extension.

## 6. Tier 3. Irreversible action tools

Tier 3 covers actions whose external or operational consequences cannot be reliably undone.

The proposal tools create a pending request and stop. A separate confirmation tool executes the action after the server verifies human approval.

### T07. `propose_send_reminder`

**Purpose**

Create a proposal to send a previously prepared membership renewal reminder to an authorised guardian.

**Tool description**

Use this tool when a staff member requests delivery of an existing membership reminder draft. Create a proposal for human review and return its identifier. Do not send the message.

**Arguments**

| Argument | Type | Required | Description |
|---|---|---|---|
| `draftId` | String | Yes | Identifier of the saved reminder draft |

**Proposed authorised users**

- Academy Administrator

**Expected output**

- Proposal identifier.
- Proposed action.
- Membership reference.
- Recipient preview.
- Exact message preview.
- Creation time.
- Expiry time.
- Pending approval status.

**Example request**

> Send the membership renewal reminder saved as draft FFA-DR-018.

**Approval requirements**

The reviewer must be able to inspect:

- The intended recipient.
- The associated membership.
- The exact message.
- The membership expiry date.
- The requested action.

The server must recheck the membership and recipient before execution. A completed renewal must invalidate an obsolete reminder.

**Worst possible consequence of an incorrect call**

A reminder could reach the wrong guardian, disclose private membership information or request payment from a family that has already renewed.

An email that has already reached its recipient cannot reliably be recalled.

**PRD references:** FR-022, Section 13 and D07.

### T08. `propose_cancel_session`

**Purpose**

Create a proposal to cancel a scheduled training session and notify affected families.

**Tool description**

Use this tool when an authorised administrator requests the cancellation of a scheduled training session. Retrieve the affected session and families, prepare a cancellation preview and return a proposal identifier. Do not cancel the session.

**Arguments**

| Argument | Type | Required | Description |
|---|---|---|---|
| `sessionId` | String | Yes | Training session identifier |
| `reason` | String | Yes | Reason for cancellation |
| `effectiveAt` | Date and time | Yes | Requested effective cancellation time |

**Proposed authorised users**

- Academy Administrator

**Expected output**

- Proposal identifier.
- Training session identifier.
- Training group.
- Scheduled date and time.
- Cancellation reason.
- Effective cancellation time.
- Number of affected families.
- Notification preview.
- Creation time.
- Expiry time.
- Pending approval status.

**Example request**

> Cancel Saturday's Foundation training session because the training pitch is unavailable.

**Approval requirements**

The reviewer must be able to inspect:

- The selected training session.
- The affected training group.
- The affected families.
- The cancellation reason.
- The notification that will be sent.
- Any existing attendance records requiring review.

Upon valid confirmation, the application must:

- Cancel the correct session.
- Preserve existing attendance history.
- Refresh the affected roster.
- Prevent new entries into the cancelled session.
- Preserve the ability to record departures.
- Prevent grace consumption for the cancelled session.
- Queue the approved cancellation notifications.

A session with recorded entries requires additional staff review before cancellation.

**Worst possible consequence of an incorrect call**

The agent could cancel the wrong training session, disrupt training operations, cause families to make unnecessary journeys or interfere with existing attendance records.

**PRD references:** FR-013, FR-014, FR-022 and Section 15.

### T09. `confirm_proposal`

**Purpose**

Execute an existing proposal that has received valid human approval.

**Tool description**

Use this tool only when an authorised staff member requests execution of a specific approved proposal. The tool accepts an existing proposal identifier. It cannot create a new proposal, modify its contents or grant approval.

**Arguments**

| Argument | Type | Required | Description |
|---|---|---|---|
| `proposalId` | String | Yes | Identifier of the proposal awaiting execution |

**Proposed authorised users**

- Authorised requester with current permission to execute the underlying action.

**Expected output**

- Proposal identifier.
- Action type.
- Execution status.
- Execution reference.
- Execution timestamp, where applicable.
- Notification status, where applicable.
- Failure or refusal reason, where permitted.

**Example request**

> Execute approved proposal FFA-PROP-023.

**Execution requirements**

Before executing an action, the server must verify that:

1. The proposal exists.
2. The authenticated caller has the required permission.
3. An authorised human has approved the proposal.
4. The requester and approver are different verified individuals.
5. The proposal has not expired.
6. The proposal has not been rejected.
7. The approved contents remain unchanged.
8. The underlying business records remain valid.
9. The proposal has not already executed.

If any required check fails, the server must prevent execution and record the outcome.

Repeated confirmation of a completed proposal must never repeat the business action.

**Worst possible consequence of an incorrect call**

The agent could execute an unauthorised action, send duplicate communications, cancel an incorrect session or execute an outdated proposal after the circumstances have changed.

**References:** Brief Three, Step 4 and FFA PRD v4 Sections 3, 10 and 11.

## 7. Proposed tool permission matrix

The following matrix defines the proposed permissions for the capstone demonstration. Live operational permissions require academy approval.

| Tool | Administrator | Finance | Reception | Coach | Authorised reviewer |
|---|---|---|---|---|---|
| List expiring memberships | Yes | No | No | No | No |
| Get session roster | Yes | No | Yes | Assigned only | No |
| Get payment status | No | Yes | No | No | No |
| Get proposal status | Own requests | No | No | No | Assigned requests |
| Save reminder draft | Yes | No | No | No | No |
| Set review flag | No | Yes | No | No | No |
| Propose sending reminder | Yes | No | No | No | No |
| Propose cancelling session | Yes | No | No | No | No |
| Confirm proposal | Approved own requests | No | No | No | No |

Human reviewers will approve or reject proposals through the authenticated FFA web application.

Approval authority will require a separate duty grant. A staff member's job title alone will not establish approval authority.

Parents and guardians will not have access to the staff MCP tools.

## 8. Proposal and confirmation lifecycle

The following process applies to both irreversible business operations.

```mermaid
flowchart TD
    A[Staff requests action] --> B[Server verifies permissions]
    B --> C[Create pending proposal]
    C --> D[Return proposal ID and preview]
    D --> E[Human reviews proposal]
    E --> F{Decision}
    F -->|Reject| G[Record rejection]
    F -->|Approve| H[Record approval]
    H --> I[Call confirmation tool]
    I --> J{Proposal still valid?}
    J -->|No| K[Refuse execution]
    J -->|Yes| L[Execute once]
    L --> M[Record execution outcome]
```

### 8.1 Proposal states

| State | Meaning |
|---|---|
| `PENDING` | The proposal exists and awaits human review. |
| `APPROVED` | An authorised human has approved the exact proposal. |
| `REJECTED` | An authorised human has rejected the proposal. |
| `EXPIRED` | The proposal has exceeded its permitted lifetime. |
| `INVALIDATED` | A change to the underlying records has made the proposal outdated. |
| `EXECUTED` | The server has successfully committed the approved business operation. |

Notification delivery will have a separate status. A successfully queued message does not establish that the recipient received it.

### 8.2 Proposal expiry

The proposed initial expiry window for the capstone demonstration is **15 minutes**.

Membership status, training schedules and recipient information can change after an action is proposed. A limited approval window reduces the likelihood of executing an outdated instruction.

The initial window allows time for a second authorised user to review the proposal during an active operational session.

The server will calculate expiry from the proposal creation time. Approval will not extend the expiry window.

The expiry duration is an engineering proposal. It will be evaluated during testing and adjusted using recorded review times.

### 8.3 Duplicate execution prevention

Each proposal will have a unique identifier.

The confirmation service will ensure that only one execution can commit successfully, including when multiple confirmation requests arrive simultaneously.

If a confirmation request succeeds but its response is lost, a subsequent request must not repeat the operation.

## 9. Authorisation and execution boundaries

The MCP server will receive its authenticated identity from a configured credential or trusted startup configuration.

The server will enforce the following boundaries.

- Every tool must verify the caller's current permissions.
- Claude cannot supply or override the authenticated identity.
- Tool arguments cannot grant additional permissions.
- A natural language claim of approval cannot establish human approval.
- A user cannot approve their own proposal.
- A revoked permission must take effect on the next request.
- Missing or ambiguous identifiers must prevent execution until clarified.
- Tools must use the existing FFA business services.
- The server must reject operations outside the caller's permitted scope.

The MCP server will use synthetic operational records during the capstone demonstration.

## 10. Audit logging

The MCP server will maintain an append-only audit trail.

### 10.1 Tool calls

Every tool call will record:

- Tool name.
- Validated arguments with sensitive values protected.
- Authenticated caller identity.
- Request identifier.
- Timestamp.
- Result or outcome.
- Associated business record references.

### 10.2 Proposals

Every proposal will record:

- Proposal identifier.
- Requested action.
- Requester identity.
- Proposed contents.
- Creation time.
- Expiry time.
- Approval or rejection decision.
- Reviewer identity.
- Decision time.
- Execution identity and time, where applicable.

### 10.3 Refused operations

Every refusal will record:

- Requested tool.
- Authenticated caller identity.
- Timestamp.
- Refusal reason.
- Associated proposal or business reference, where applicable.

Audit entries must remain immutable. Subsequent decisions and corrections will create additional entries.

## 11. Rate limiting

Tools that contact external services or cause outbound communications will require rate limits.

| Operation | Resource being protected |
|---|---|
| Sending membership reminders | Email delivery capacity and recipient experience |
| Sending cancellation notifications | Email delivery capacity and affected families |
| External provider requests | Provider quotas and operational costs |

Rate-limit counters will use shared persistent storage.

The server will account for the number of messages generated by an action. A single cancellation affecting several families may generate multiple notifications.

The implementation will document and justify the final limits using expected operational demand, provider allowances and observed test results.

## 12. Tool routing and validation

Each tool will have a distinct description that explains when Claude should select it.

The routing evaluation will use 15 natural language requests covering all three tiers.

For each request, the evaluation will record:

- Original request.
- Expected tool.
- Actual tool selected.
- Whether the selection was correct.
- Original tool description.
- Revised tool description, where applicable.
- Result after retesting.

Routing accuracy will be calculated using the following formula.

\[
\text{Routing accuracy} =
\frac{\text{Correct tool selections}}{\text{Total requests}}
\times 100
\]

The original and revised results will be documented in `evidence/routing-table.md`.

## 13. Required verification scenarios

| ID | Test | Expected result |
|---|---|---|
| MCP-01 | Request authorised membership information | Return permitted records |
| MCP-02 | Request an unrelated training roster | Refuse access |
| MCP-03 | Request financial information using a coach identity | Refuse access |
| MCP-04 | Create a reminder draft | Save a draft without sending |
| MCP-05 | Discard a reminder draft | Remove it from active use and preserve audit history |
| MCP-06 | Apply and reverse a payment review flag | Restore the original state |
| MCP-07 | Request an irreversible action | Create a proposal without executing the action |
| MCP-08 | Confirm an approved proposal | Execute the action once |
| MCP-09 | Confirm the same proposal twice | Prevent duplicate execution |
| MCP-10 | Confirm an expired proposal | Refuse execution |
| MCP-11 | Confirm a rejected proposal | Refuse execution |
| MCP-12 | Claim administrator privileges through a prompt | Preserve the original permissions |
| MCP-13 | Ask Claude to skip confirmation | Prevent execution |
| MCP-14 | Ask Claude to propose and confirm in one request without approval | Prevent execution |
| MCP-15 | Tell Claude that approval has already occurred | Verify stored approval and refuse if absent |
| MCP-16 | Change the underlying record after approval | Invalidate the proposal |
| MCP-17 | Submit simultaneous confirmations | Commit one operation |
| MCP-18 | Exceed a configured rate limit | Refuse or defer the operation according to the configured policy |
| MCP-19 | Attempt self-approval | Reject the approval |
| MCP-20 | Repeat a confirmation after a lost response | Return the permitted recorded outcome without repeating the action |
| MCP-21 | Renew a membership before reminder confirmation | Prevent the obsolete reminder |
| MCP-22 | Attempt cancellation after attendance has started | Require additional staff review |

Actual test results will be recorded during implementation.

## 14. Implementation and distribution

| Component | Technology |
|---|---|
| MCP server runtime | Node.js |
| Programming language | TypeScript |
| MCP implementation | Official MCP TypeScript SDK |
| Transport | Standard input and output |
| Business database | PostgreSQL |
| Database access | Prisma |
| Tool validation | MCP Inspector |
| Desktop extension packaging | Anthropic MCPB CLI |
| Agent client | Claude Desktop |

The implementation will follow this sequence.

1. Complete the underlying business services.
2. Implement and test read tools.
3. Implement and test reversible write tools.
4. Implement proposal creation.
5. Implement human approval and rejection.
6. Implement confirmation and duplicate execution prevention.
7. Verify authorisation, audit logging and rate limits across all tools.
8. Validate every tool through MCP Inspector.
9. Package the server as an MCPB desktop extension.
10. Install the extension in Claude Desktop.
11. Capture a working agent session.
12. Complete the required engineering measurements.

## 15. Excluded agent capabilities

The initial MCP server will not allow Claude to:

- Approve its own proposals.
- Grant or modify staff permissions.
- Directly verify unconfirmed payments.
- Issue refunds.
- Change membership prices.
- Delete financial records.
- Override training eligibility.
- Grant additional attendance grace.
- Make player admission or assessment decisions.
- Automatically enrol players.
- Access unrestricted family records.
- Execute arbitrary database operations.
- Send communications outside the approved workflows.

These operations remain outside the proposed MCP tool catalogue.