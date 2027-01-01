# Fortune Football Academy | User flows

**Design and engineering handoff · Audit revision 1 · 31 December 2026 · Proposed location `docs/design/user-flows.md`**

A guardian should always know which child they are viewing, what has been paid, what happens next and who must act. Staff should be able to finish a task without leaving an unresolved family, payment or training record invisible.

[Navigation](#navigation) · [Screen inventory](#screen-inventory) · [Journeys](#journeys) · [Notifications](#notifications) · [Recovery](#recovery) · [Acceptance tests](#acceptance-tests) · [Delivery](#delivery) · [Open decisions](#open-decisions) · [Handoffs](#handoffs) · [Audit coverage](#audit-coverage)

## Reading this specification

- Sources are the discovery decisions through Q208, later corrections, the 31 December scope audit, FFA PRD v4.1 sections 3–13 and 17 plus Appendices A and B, and the Brief Three tool contracts. Later explicit decisions control the intended experience. Reconcile conflicting project instructions before implementing affected flows. This document does not authorise new permissions or production use.
- P0 covers capstone dependencies and evidence. P1 covers connected academy operations. P2 covers approved extensions sequenced after the core. These are proposed delivery priorities. The inventory includes states, panels, tabs and external handoffs alongside pages. Each ID is a design reference, not an instruction to create another route.
- Public paths follow FR-030. Other paths, component boundaries and grouping are proposals. Bracketed segments represent references. Never put a name, email, health detail or payment authority in a readable path. Validate scoped links on the server.
- The foundation, rules and documentation exist. The screens and tests below describe target behaviour. Use synthetic records, approved knowledge, controlled recipients and Paystack test mode for the demonstration.
- **Rule that supersedes FR-026.** Eligible membership checkout remains available when all groups are full. Activate after verification. Own the placement task until fulfilled. Enforce capacity when assigning. Never collect twice, waitlist a paid child or invent a training slot. Remove pre-billing holds from the checkout, posting and renewal contracts. Replace conflicting instructions in FR-005, FR-013, FR-026, FR-048, membership rules 4–6 and payment rule 7 before coding. Retain capacity checks at assignment only. This specification does not change those separate files.

## Navigation

| Workspace | Primary navigation in display order | Persistent access and limits |
|---|---|---|
| Public | Logo W01, The Academy W02/W04/W05, Programmes W03, FAQs W06, Contact W07, Sign in A01, Register your kid W08 | Fixed header. Mobile keeps logo, registration and menu. Replace Sign in with My dashboard for active accounts. Footer links to verified contact and the approved privacy notice on W07. |
| Guardian | Overview G01, My children G02, Memberships G06, Training G10, Payments G08, Ask FFA K01, Help S01 | Child selector, bell N01 and settings N03. Assessments G05 and Attendance G12 sit under Training. No player login. |
| Administrator | Overview H01, Admissions H02, Players H08, Memberships H11, Training H13, Staff H17, Reports H19 | Inbox N02, search H20, bell and account. Admissions tabs lead to enquiries, applications and assessments. Training tabs lead to calendar, groups and attendance. |
| Finance | Overview F01, Transactions F02, Invoices F04, Reconciliation F05, Reports F07 | Only finance duties can investigate payment records. No attendance, admissions or placement edits. |
| Reception | Shift R01, Scanner R02, Live register R05, Reconciliation R06 | Show the minimum identity and eligibility information. No amounts, grant controls or financial overrides. |
| Coach | Overview C01, My groups C02, Assessments C03 | Appointed groups and assessment assignments only. Journal C05 and group announcements N06 when enabled. No balances. |
| Director | Overview D01, Finance D02, Approvals M01, Reports D05, Audit D06 | Manage prices D04 through finance. Staff H17 and MCP access under settings. Aggregate view by default. |
| Shared staff | Inbox N02, bell N01, settings N03, help W07 | Combine authorised duties in one shell. Use one copy of shared pages. Check each action against the current duty. Offer M03 only with individual access. |

**Navigation contract**

1. On sign-in restore a safe authorised destination, otherwise open the role home. For multiple staff duties show the union of permitted modules in one dashboard. Use the last still-authorised module or a permitted-module chooser within the overview if no default exists. A staff member with a child uses a separate guardian account and email.
2. Save the last authorised list, filters, page, scroll, opener and selected child. Back returns there only if access remains valid. Without a safe origin, use G02 for child records, H02 for admissions, F05 for finance corrections and M01 for reviews. Otherwise use the permitted home or W01. A panel restores focus to its opener. Replace a completed form in history with its confirmation. Never restore a submitted form, reopen the provider or replay a write.
3. An action for a different role creates a task or notice. Keep the actor on their own confirmation or detail view. Target IDs in those handoffs identify the recipient's destination. Never navigate the actor into another person's workspace.
4. Hide secondary features until their end-to-end path is ready. In P1 use S01/W07 when S03 is unavailable, K01 when K03 is absent, direct queue links in place of advanced reports, and staff assistance for change requests. Never show an empty placeholder page.
5. Restricted guardian features retain an explanation and relevant next action. Unauthorised staff modules are absent. Direct access still requires server checks. A dashboard count opens its exact filtered records under the same scope. Zero opens a clear empty state.
6. Keep one accessible source of navigation on narrow screens. Q205 leaves bottom navigation and a drawer open. Wireframe both. The bottom option uses Home, Children, Training, Payments and More. More contains remaining links. Preserve the same paths and permissions.

## Screen inventory

**108 entries** · 22 P0 · 72 P1 · 14 P2. The priority marks the earliest need for that surface. A P0 panel can be reached through a shared global control before the full dashboard ships. Always deliver the minimum parent and recovery path with its child.

[Public discovery](#public-discovery) · [Authentication and account recovery](#authentication-and-account-recovery) · [Registration and shared payment surfaces](#registration-and-shared-payment-surfaces) · [Guardian portal](#guardian-portal) · [Administration](#administration) · [Finance](#finance) · [Reception](#reception) · [Coaching](#coaching) · [Director and independent review](#director-and-independent-review) · [Shared navigation and communications](#shared-navigation-and-communications) · [Help and support](#help-and-support) · [Ask FFA](#ask-ffa) · [Staff tools and MCP review](#staff-tools-and-mcp-review) · [Shared interruption states](#shared-interruption-states)

Read each row with the shared navigation and recovery rules. Each group sets the actors and dependencies for its rows. The last column gives a screen-specific acceptance condition. A successful transition, a correct empty state and a recoverable failure are all required.



### Public discovery

**Who** · Visitors and signed-in users  
**Requires** · Published content, effective plan versions and contact details

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| W01 | P1 | **Home** · `/` | Public URL or logo | Academy W02, compare W03, team W04, facilities W05, FAQs W06, contact W07, register W08, sign in A01 | Both programmes and enquiry work without login. Omit unsupported claims. |
| W02 | P1 | **About** · `/about` | W01 header | Programmes W03, coaches W04, facilities W05, home W01 | Show approved Lagos history and approach. Withdrawn content disappears. |
| W03 | P1 | **Programmes** · `/programmes` | W01 programme links | Compare on page, select W08, ask W07, home W01 | Show eligibility, fees and benefits together. Unconfirmed fees lead to contact. |
| W04 | P1 | **Coaches** · `/coaches` | W01 academy menu | Expand profile, facilities W05, enquire W08, home W01 | Only published professional details. Hide withdrawn profiles. |
| W05 | P1 | **Facilities** · `/facilities` | W01 academy menu | Verified directions externally, contact W07, enquire W08, home W01 | Show Lagos amenities and visitor information. No private schedules. |
| W06 | P1 | **FAQs** · `/faqs` | W01 or S01 | Search and expand, personal question A01, ask W07, register W08 | No results offers contact. Do not answer account questions publicly. |
| W07 | P1 | **Contact** · `/contact` | W01 or footer | Call, email or WhatsApp externally, enquire W08, home W01 | Provide a verified alternative if the form fails. No unverified hours. |
| W08 | P1 | **Register your kid** · `/enquire` | W01 W03 G02 | Submit W09, change interest W03, exit W01, help W07 | Preserve safe fields on validation failure. Retry with same request ID. One submission creates one enquiry. |
| W09 | P1 | **Enquiry received** · Confirmation state | W08 success | Track with authorised link W10, explore W03, home W01 | Show reference and next contact step. Never reveal an account match or claim delivery before dispatch. |
| W10 | P1 | **Enquiry tracking** · `/track` | Secure email or W09 | View status, use separate payer invitation for B01, contact W07, home W01 | A tracking link never grants payment, receipt or family access. On expiry offer W07 only for assistance. |

### Authentication and account recovery

**Who** · Invited users, existing account holders and authorised recovery staff  
**Requires** · Invitation, verified identity, current grants, server session and MFA

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| A01 | P0 | **Sign in** · `/sign-in` | W01 or X01 | Guardian G01, staff A04, reset A05, help W07, home W01 | One login. Use generic errors. Staff cannot skip MFA via a return link. |
| A02 | P0 | **Verify invitation and create password** · `/activate` | Invitation or B05 | Activate guardian G01, staff enrolment A03, existing user A01, expired A07 | Verify email, invitation and grants. A paid invoice alone never identifies a guardian. |
| A03 | P0 | **Staff MFA setup** · `/mfa/setup` | A02 or A08 | Verify authenticator A04, recovery A08, cancel A01 | Confirm setup and provide recovery codes once. Do not grant access before proof. |
| A04 | P0 | **Staff challenge** · `/mfa` | A01 or A03 | Route by duty H01, F01, R01, C01 or D01, lost device A08, exit A01 | Recheck grants. Multiple duties share one authorised view. No current duty goes to X02. |
| A05 | P0 | **Forgot password** · `/forgot-password` | A01 | Request link, email opens A06, back A01, lost email W07 | Use the same confirmation for recognised and unknown addresses. |
| A06 | P0 | **Reset password** · `/reset-password` | Reset email from A05 | Complete A01, expired A05 | Reject used links. Never grant membership or staff rights during reset. |
| A07 | P0 | **Invitation recovery** · `/activate/help` | A02 expired | Eligible new link A02 by email, sign in A01, contact W07 | Rate-limit reissue. No reuse of the original invitation or extra payment. |
| A08 | P0 | **Lost authenticator** · `/mfa/recover` | A04 | Recovery code A03 after verification, assisted recovery W07, cancel A01 | Require independent identity checks. No staff access while recovery is pending. |

### Registration and shared payment surfaces

**Who** · Invoice-authorised payer before login or verified guardian after login  
**Requires** · Invoice scope, Paystack test checkout, payment attempts, allocation service and receipt delivery

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| B01 | P1 | **Registration invoice** · `/register/pay` | Payer invitation from H05 | Review authorised registrations B02, help W07, return W10 only with valid tracking permission | Check independent payer authority for each line. Show separate references and 72-hour deadline. H05 handles expired unpaid offers. |
| B02 | P1 | **Review payment** · `/checkout` | B01 G07 G08 G09 | Continue B03, change authenticated selection G08, return to issuing screen, help W07 | Show charge lines, total, terms and payer reference. Refresh stale lines. Never mix families. |
| B03 | P1 | **Paystack checkout** · External provider | B02 | Success, close, cancel or uncertain return B04 | Preserve attempt reference across redirect. Closing checkout never marks an invoice paid. |
| B04 | P1 | **Payment status** · `/payment/status` | B03 or G08 | Recheck here, settled B05, definitive failure B02, reviewed case F05 by task, help W07, signed-in payments G08 | Scope status to the attempt. Unknown or late funds under review block another attempt. Reconcile after browser closure. |
| B05 | P1 | **Payment confirmed** · `/payment/confirmed` | B04 verified | Receipt B06, set up account A02, existing login A01, signed-in overview G01 | Registration opens setup. A membership activates only the paid child. A later instalment never restarts the term. |
| B06 | P1 | **Receipt** · `/receipts/[ref]` | B05 G08 or receipt email | Download PDF, return B05 or G08, expired proof A01, A07 or W07 | Verify payer and every allocation. Before login allow only the paid registration lines in this grant. Invalid proof never starts checkout. |

### Guardian portal

**Who** · Verified guardian, linked children or authorised incomplete registrations only  
**Requires** · Child selector, registration references, verified links, entitlements, schedules and finance

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| G01 | P1 | **Overview** · `/guardian` | A01 A02 or portal | Resume Foundation offer G07 or expired registration G16, children G02, plans G06, payments G08, training G10, assessments G05, card G13, ask K01, updates N01, help S01, account N03, announcements N05 | Show one actionable next step per child. No records offers verified help and add child. |
| G02 | P1 | **My children** · `/guardian/children` | G01 | Select G03, start or resume G04, add W08, overview G01 | Separate incomplete registrations from linked children. Clear previous details during a switch. |
| G03 | P1 | **Player profile** · `/guardian/children/[id]` | G02 | Resume Foundation offer G07 or expired registration G16, profile G04, assessment G05, membership G06, training G10, card G13, feedback G15, correction G16, back G02 | Show this child only. Submitted information requires administrator correction. |
| G04 | P1 | **Complete profile** · Profile steps | G02 G03 G07 | Save step, resume, exit G02, submit G03 or return G07, duplicate G16 | Save safe drafts. No membership checkout until completion and verification. Hold only the suspected duplicate. |
| G05 | P1 | **Assessment appointment and result** · `/guardian/assessments` | G01 G07 or notice | Reschedule G14, released programme G07, decline G03, request assessment G17, back G01 | Pending shows appointment or review status. Keep private feedback hidden. No second registration after failure. |
| G06 | P1 | **Memberships** · `/guardian/memberships` | G01 | Benefits and activation G07, renew or switch G09, invoices G08, return after lapse G16, overview G01 | Distinguish paid dates, queued coverage, remaining grace, future instalments and amount due. |
| G07 | P1 | **Plan details and confirmation** · `/guardian/plans` | G06 G05 | Select eligible plan, profile G04, assessment G05, review B02, combined payment G08, pay later G08 after invoice confirmation, correction G16 | Show approved price, included benefits and actual start rule. No fabricated coach or schedule. Full groups never block purchase. |
| G08 | P1 | **Payments and invoices** · `/guardian/payments` | G01 | Select invoices B02, check attempt B04, receipt B06, support S01, back G01 | Separate paid, pending, due and scheduled. Empty list links to membership details G06. |
| G09 | P1 | **Renew or change plan** · Membership action | G06 | Review B02, return G06, assessment G17, exception G16 | Show proposed coverage dates before paying. A funded change leaves current benefits unchanged. |
| G10 | P1 | **Training schedule** · `/guardian/training` | G01 | Session G11, attendance G12, change G18, assessment G05, next action per J04, help S01, back G01 | Paid without placement sees pending assignment. Future sessions appear only after assignment. |
| G11 | P1 | **Training session** · `/guardian/training/[id]` | G10 or notice | Acknowledge update, request change G18, return G10 | Show day, time, location, coach and current cancellation state. Acknowledgement never controls effectiveness. |
| G12 | P1 | **Attendance history** · `/guardian/attendance` | G10 | Filter, view visit and grace details, report S01, schedule G10, next action per J04 | No attendance yet differs from missing roster data. Preserve prior visits after expiry. |
| G13 | P1 | **Membership card** · `/guardian/card` | G01 G03 | Show digital QR, confirm lost physical card, support S01, back G03, next action per J04 | Never show a credential for another child. Confirm revocation and give a usable next step. |
| G14 | P1 | **Reschedule assessment** · Appointment action | G05 | Choose available Saturday, confirm G05, cancel G05, exception to H06 by task, assistance S01 | Keep existing date if the replacement fails. After academy cancellation waive the change cutoff and preserve rebooking allowance. |
| G15 | P2 | **Published development feedback** · Player tab | G03 | Read published entries, back G03, question S01 | No published feedback shows an explanation. Never expose private notes. |
| G16 | P1 | **Request correction or return review** · Player request | G03 G04 G06 G07 | Submit H09 task and view status here, return G02, assistance S01 | Show reference and responsible team. Reuse an open case. No direct edit of verified details. |
| G17 | P2 | **Request TDP assessment** · Player request | G05 G09 | Submit, track G05, back G03 | If already requested, open current status. No programme change from a request. |
| G18 | P2 | **Schedule change request** · Training action | G10 G11 | Send, track here, return G10 | Current schedule remains until administrator approval. A decline shows a reason and support S01. |

### Administration

**Who** · Administrator with the relevant academy duty  
**Requires** · Admissions, verified relationships, protected staff actions, player history and group assignment

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| H01 | P1 | **Administration overview** · `/staff/admin` | A04 | Admissions H02, players H08, memberships H11, training H13, staff H17, reports H19, inbox N02, notifications N01, search H20, finance F01 only with grant | Every count opens the same authorised records. Include unassigned work and paid players awaiting placement. |
| H02 | P1 | **Admissions queue** · `/staff/admissions` | H01 | Claim or open H03, walk-in H04, applications H05, assessments H06, overview H01 | Filter by status and owner. A lost claim refreshes ownership. Empty queue offers walk-in. |
| H03 | P1 | **Enquiry and contact history** · `/staff/admissions/[id]` | H02 N02 | Log contact, set next action, close with reason, issue H05, review family H09, back H02 | Prevent concurrent duplicate invoices. Preserve contact history and unresolved siblings. |
| H04 | P1 | **Walk-in enquiry** · Admissions action | H02 | Submit H03, cancel H02 | Use five-field intake and the same duplicate checks. No direct account or payment creation. |
| H05 | P1 | **Application and registration offer** · `/staff/applications` | H02 H03 | Choose programme and number of children, agree TDP date H06, send or reissue B01 by email, placement H12, back H03 | Track each reference independently. Disable duplicate billing for paid lines. Expose invitation and follow-up failures. |
| H06 | P1 | **Assessment calendar** · `/staff/assessments` | H02 H05 | Review cutoff exceptions, missing slots and repeat misses, match player and registration, set dates and coach, book, reschedule or cancel, review H07, pending applications H05, back H02 | If no slot, arrange another Saturday before requesting TDP registration payment. Notify guardians of changes. |
| H07 | P1 | **Assessment release** · Assessment detail | H06 N02 | Release to guardian G05 by notice, return to coach C04 by task, back H06 | Require verified player match. Display assessor, date, result and guardian feedback. Administrator cannot edit coach decision. |
| H08 | P1 | **Players and guardians** · `/staff/players` | H01 | Search and open H09, guardian links H09, cards H10, overview H01 | Match verified identifiers. Never merge by name. No match offers H02. |
| H09 | P1 | **Player, family and corrections** · `/staff/players/[id]` | H08 N02 | Handle verified recovery, review link, duplicate, correction or return, membership H11, assign H12, card H10, registration H05, back H08 | Record reason and outcome. Keep disputed links restricted. See profile tab rules below. |
| H10 | P1 | **Card management** · `/staff/cards` | H08 H09 | Verify, issue, revoke lost credential independently, download physical PDF, player H09, back H08 | Prevent duplicate identifiers. Lost card creates no invoice. Resolve failed print without altering eligibility. |
| H11 | P1 | **Membership records** · `/staff/memberships` | H01 | Filter active, expiring, expired or scheduled, player H09, assignment H12, draft M04, overview H01 | Show funding and effective dates separately. Refer money disputes to finance through N02. |
| H12 | P1 | **Placement and group changes** · `/staff/placements` | H05 H11 N02 | Assign, transfer or decline request, open group H14, resolve schedule H13, return H11 | Check eligible weekdays, conflicts and capacity on save. Refresh alternatives on contention. Keep unresolved paid task visible. |
| H13 | P1 | **Training calendar** · `/staff/training` | H01 | Groups H14, session H15, attendance H16, overview H01 | Generate dated occurrences once. Empty calendar offers group setup. |
| H14 | P1 | **Groups and weekly timetable** · `/staff/groups` | H13 H12 | Create or edit, view roster H15, assign H12, release retained place after review, return H13 | Validate coach, weekdays, entitlement and capacity. Preview future impact. Keep historical assignments. |
| H15 | P1 | **Session and roster** · `/staff/sessions/[id]` | H13 | Substitute, reschedule, review cancellation impact, attendance H16, existing MCP review M02, return H13 | Require recorded attendance review for existing visits. H15 cannot execute MCP requests. Preserve safe exit. |
| H16 | P1 | **Attendance review** · `/staff/attendance` | H13 N02 | Review discrepancy, append evidenced correction, review submitted fallback evidence here, return H13 | Never overwrite original events. Recompute affected counts or escalate uncertainty. |
| H17 | P0 | **Staff directory and access** · `/staff/team` | H01 D01 | Invite or review H18, pending changes N02, back H01 or D01 | Distinguish invitations, active duties and suspended users. Show unassigned work on departure. |
| H18 | P0 | **Staff access request** · Staff detail | H17 | Review staff recovery, invite A02 by email, request independent decision D03, deactivate staff, return H17 | No self-grants. Revoke sessions and identify tasks needing reassignment. Personal account remains separate. |
| H19 | P2 | **Operational reports** · `/staff/reports` | H01 | Filter, open scoped records H08 or H16, permitted CSV, back H01 | Show date range, denominator and empty result. Recheck export rights. |
| H20 | P2 | **Global staff search** · Header panel | H01 header | Open H03, H09 or H15 within scope, close H01 | Filter before displaying matches. No hidden records in suggestions. |

### Finance

**Who** · Finance duty with invoice or reconciliation scope  
**Requires** · Verified attempts, allocations, independent approval and immutable financial history

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| F01 | P1 | **Finance overview** · `/staff/finance` | A04 | Transactions F02, invoices F04, reconciliation F05, reports F07, inbox N02 | Separate collections from outstanding and future balances. One sibling payment counts once. |
| F02 | P1 | **Transactions** · `/staff/finance/transactions` | F01 | Search reference, open F03, back F01 | Separate unknown, failed and settled attempts. No match offers clear filters. |
| F03 | P1 | **Payment and allocations** · Transaction detail | F02 F04 | Review attempt, flag or unflag with reason, resend receipt, investigate F05, back F02 | Mask contacts. Resend only to verified guardian. Flags never settle money. |
| F04 | P1 | **Invoices** · `/staff/finance/invoices` | F01 | Open charge lines, attempt F03, discrepancy F05, back F01 | Show rate snapshot, allocations, due dates and scheduled charges. No manual cash action. |
| F05 | P1 | **Reconciliation queue** · `/staff/finance/review` | F01 N02 | Compare provider and ledger, flag F03, propose correction F06, back F01 | Hold mismatches and excess charges visibly. Never invite another charge on an unknown attempt. |
| F06 | P1 | **Correction request** · Reconciliation detail | F05 | Submit independent review D03, inspect outcome, cancel F05 | Preview impacted siblings and linked entries. A rejection preserves original balances. |
| F07 | P2 | **Financial reports** · `/staff/finance/reports` | F01 | Select report and dates, drill into F02 or F04, export CSV, back F01 | No data is distinct from zero collections. Preserve filter scope on download. |

### Reception

**Who** · Reception duty for this site and shift  
**Requires** · Acknowledged shift cover, authorised roster, opaque reader, visits and supervised paper process

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| R01 | P1 | **Reception and shift start** · `/staff/reception` | A04 | Confirm cover, scan R02, open visits R05, reconcile R06, notifications N01 | If responsible cover fails, pause new digital entries. Follow supervised fallback. Preserve departures. |
| R02 | P1 | **Scanner** · `/staff/reception/scan` | R01 | Select entry or exit, scan R03, resolve R04, register R05, home R01 | Keep mode visible and sticky. Camera refusal offers reader. Neither available invokes numbered fallback. |
| R03 | P1 | **Scan result** · Scanner state | R02 | Next scan R02, verify R04, unresolved R05 | Show identity, group, coach, time, decision and grace only. Clear between players. Repeated taps cannot reverse direction. |
| R04 | P1 | **Player lookup and spare card** · Scanner exception | R02 R03 | Verify identity, select session if necessary, use spare R03, report lost card, refer N02, back R02 | Unknown player stays unresolved. Never bind a spare permanently. No financial override. |
| R05 | P1 | **Live register and departures** · `/staff/reception/visits` | R01 | Match exit R02, review open visit, record verified departure or refer N02, back R01 | No invented exit times. A repeated exit leaves the original departure intact. |
| R06 | P1 | **Paper reconciliation** · `/staff/reception/fallback` | R01 | Match record, submit once, refer uncertainty N02, resume through lead confirmation R01 | Capture numbered source, operator, observed time, player evidence, session and direction. Retry cannot duplicate a visit or message. |

### Coaching

**Who** · Currently assigned coach or appointed assessor  
**Requires** · Current group, session and assessment grants

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| C01 | P1 | **Coach overview** · `/staff/coach` | A04 | Groups C02, assessments C03, inbox N02, announcements N06, notifications N01 | No assignments offers administrator contact. Reassignment removes former access immediately. |
| C02 | P1 | **Group and live roster** · `/staff/coach/groups/[id]` | C01 | Choose session, refresh, report through staff channel, notes C05, back C01 | Show last refresh and expected, checked-in, checked-out and unresolved. No inference from a blank list. |
| C03 | P1 | **Assessment list** · `/staff/coach/assessments` | C01 | Open C04, return C01 | Only allocated appointments, with pending, submitted and returned states. |
| C04 | P1 | **Assessment outcome** · Assessment detail | C03 | Record outcome and feedback, submit task H07, revise returned feedback, back C03 | No guardian publication until release. Preserve each submitted revision. |
| C05 | P2 | **Player journal** · Assigned player panel | C02 | Save private note, preview and publish selected feedback to G15, recommend TDP through H06, back C02 | Private content never appears in guardian notices. Block stale publication after reassignment. |

### Director and independent review

**Who** · Director or explicitly assigned independent reviewer within case scope  
**Requires** · Aggregate reporting, approval assignments, effective plan versions and audit

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| D01 | P1 | **Director overview** · `/staff/director` | A04 | Finance D02, approvals M01, reports D05, audit D06, staff H17, pricing D04, inbox N02 | Show academy totals, utilisation and pending work. Case details require a separate right. |
| D02 | P1 | **Financial summary** · `/staff/director/finance` | D01 | Period comparison, authorised review D03, pricing D04, return D01 | Separate collections, adjustments, due and future. No blanket access to child profiles. |
| D03 | P0 | **Access or finance decision** · Independent case panel | N02 M01 | Show case type, owner and effect, approve or reject with reason, return M01 or N02 | Check actual identities and exact revision. Post linked adjustment once or apply approved grant. No MCP execution here. |
| D04 | P1 | **Plan prices and versions** · `/staff/director/pricing` | D01 D02 | Preview effect, publish dated rate, return D02 | Director only. Reject overlapping effective versions. Do not change issued invoices. |
| D05 | P2 | **Academy reports** · `/staff/director/reports` | D01 | Select authorised aggregate report, permitted CSV, back D01 | Expose aggregate AI and academy metrics without raw prompts or private chats. |
| D06 | P0 | **Organisation audit** · `/staff/audit` | D01 | Filter, inspect trace M05, related case M02 if authorised, back D01 | Read only. Retain refusals and earlier revisions. No sensitive arguments. |

### Shared navigation and communications

**Who** · Signed-in users within account and duty scope  
**Requires** · Entitlements, event delivery, current resource authorisation and inbox ownership

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| N01 | P1 | **Notification centre** · `/notifications` | Signed-in bell | Bell preview, view all, open authorised destination, mark read, archive, preferences N04, settings N03 | Show unread count. Informational items expand here. Withdrawn items explain unavailability and link home. |
| N02 | P1 | **Staff inbox** · `/staff/inbox` | Staff header | Open referral detail here, assign, reply through verified channel and record outcome. Scoped tasks H03, H07, H09, H12, H16, F05, D03, M01, S03 or N07, back to duty home | A referral creates a task for the appropriate owner. Sender sees only permitted status. Filter ownership and reassignment. |
| N03 | P0 | **Account and settings** · `/settings` | Signed-in profile | Light, Dark or System, preferences N04, integration M03, personal activity M05, sign out A01, return home | Show only available controls. Logout deletes the server session. Revoke cached private views. |
| N04 | P2 | **Notification preferences** · Settings panel | N03 | Select optional reminders, save N03, cancel N01 | Do not allow disabling mandatory operational or security notices. Retain previous choice on failed save. |
| N05 | P2 | **Announcements** · `/announcements` | Guardian or publisher menu | Read authorised notice, publisher N06, close N01 or G01 | Hide expired content and removed group access. Never show recipient lists. |
| N06 | P2 | **Compose announcement** · Staff action | N05 C01 | Select audience, preview, publish N05, cancel N05 | Require title, message, author, publish date and audience. Optional expiry. Recheck group scope at delivery. |
| N07 | P1 | **Delivery exceptions** · `/staff/delivery` | N02 | Inspect event, reconcile unknown result, retry confirmed failure, back N02 | Retry delivery alone. Do not replay a payment, visit or cancellation. |

### Help and support

**Who** · Guardian and current assigned support staff  
**Requires** · Verified contact channels, explicit submission and case routing

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| S01 | P1 | **Help and support** · `/help` | Guardian help menu | FAQs W06, Ask FFA K01, write S02, contact W07, requests S03, home G01 | Offer direct contact even during AI failure. Staff use assigned queue N02. |
| S02 | P1 | **Review and send question** · `/help/new` | S01 K01 | Edit, submit and see reference, track S03 when enabled, cancel S01 | Send only reviewed fields. Preserve message on failure. No automatic transcript forwarding. |
| S03 | P2 | **Requests and thread** · `/requests` | S01 N02 | Select, reply, route or resolve, reopen eligible case, return S01 or N02 | Guardians see only their cases. Staff see assigned scope. Closed cases offer new request S02 to guardian. |

### Ask FFA

**Who** · Authenticated guardian, including registered users with limited access  
**Requires** · Current permitted knowledge, retrieval, Gemini and safe fallback

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| K01 | P1 | **Ask FFA** · `/guardian/ask` | G01 or S01 | Prompt, expand citation, new conversation, personal links G06, G08, G10 or G12, hand off S02, FAQs W06, history K02, back G01 | Show source title and section for supported claims. Refer unsupported questions. No staff actions. |
| K02 | P2 | **Conversation history** · Assistant panel | K01 | Search, open K01, confirm delete, back K01 | Respect deletion and retention. Never expose another account’s history. Keep disabled until policy approval. |
| K03 | P2 | **Floating assistant** · Guardian overlay | Guardian page launcher | Expand K01, send question S02, close to invoking screen | Preserve conversation and underlying scroll position. Do not copy a private record into a prompt. |

### Staff tools and MCP review

**Who** · Explicitly authorised staff, with separate requester and reviewer checks  
**Requires** · Claude Desktop, scoped credentials, FFA review session, audit and versioned proposals

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| M01 | P0 | **Approvals** · `/staff/approvals` | N02 D01 | Show case type, owner and effect. Open proposal M02 or independent case D03, filter history M05, back N02 | Only assigned cases. Empty queue returns to work. No approve-all action. |
| M02 | P0 | **Proposal review** · `/staff/approvals/[id]` | M01 or review email | Review, approve, reject or return for correction, status M05, back M01 | Show Awaiting execution after approval. No business action at approval. Reject stale or self-review. Execution belongs to original requester in M06. |
| M03 | P0 | **Integration settings** · `/settings/integrations` | N03 | Read setup and role examples, open local client M06, activity M05, return N03 | Show connection status only when verified. Missing grant points to director. No credentials in examples. |
| M04 | P0 | **Reminder drafts** · `/staff/reminders` | H11 or draft task | Preview, discard, continue in M06, back H11 | Show masked recipient. Discard invalidates linked proposals. Never send directly. |
| M05 | P0 | **Activity and status** · `/staff/activity` | N03 M01 | Inspect trace, view allowed proposal M02, reconnect M06, back M01 or N03 | Separate decision, execution and delivery. Show stored outcome after expiry when authorised. Restricted personal activity by default. No edit controls. |
| M06 | P0 | **Claude Desktop** · External MCPB client | M03 or installed client | Run scoped T01 to T09, inspect M05, manage draft M04, reviewer receives M02 task, return M03 | No chat approval. On lost reply use T04 with same ID. No model-supplied identity. |

### Shared interruption states

**Who** · Any affected user  
**Requires** · Safe return path, authentication and error handling

| ID | Priority | Screen and location | Enter from | Actions and destinations | Check and recovery |
|---|---|---|---|---|---|
| X01 | P0 | **Session expired** · Protected route state | Expired protected session | Sign in A01, cancel W01 | Return only to an authorised read or saved draft. Never replay an action. |
| X02 | P0 | **Unavailable or forbidden** · Route state | Denied or missing route | Return to authorised home or W01, assistance W07 | No record confirmation. Clear stale content and cached actions. |
| X03 | P0 | **Offline, timeout or server error** · Inline or full-page state | Unavailable service | Retry safe read, check payment B04 or proposal M05 when scoped, back or W01 | For writes check original result first. Never imply an uncertain write failed. |

## Journeys

### J01. Explore, compare and enquire

**W01 → W03 → W08 → W09 → W10.** A parent can go straight from the hero to W08. No public signup or upfront payment.

- Use the Matchday concept. Headline “Born to play”. Supporting copy “Fortune Football Academy develops young footballers through expert coaching, competitive matches and a structured pathway for growth.” Primary action Register your kid. Secondary action Find the right programme.
- Proposed homepage sequence for Q169 review. Hero, yellow moving lanyard, academy story with verified figures, programme discovery, development benefits, six-kit swipe with names and descriptions, coaches and pitch, joining steps, approved testimonials, then FAQs and final registration action. Use integrated approved imagery. No kit checkout. Omit unsupplied testimonials. Provide manual controls and reduced motion.
- W03 is one page. Link to Foundation, Talent Development Programme (TDP), comparison and pricing sections. Explain purpose, eligibility, frequency, coaching, benefits, assessment, registration fee, approved charges, instalments and FAQs. Show Squad, Starting XI and Elite Track only where approved. Cards lead to expanded comparison and enquiry. Carry the selected plan as interest, never as qualification. Show Not sure yet and contact options. Warn the owner before information expires. Hide expired facts and link to W07.
- W08 requires guardian name, email, phone and programme interest. Additional message is optional. Show a short privacy notice. No child information yet. Prefill verified guardian fields when signed in. Keep unfinished safe fields for this browser session. Clear on completion or sign-out. A walk-in uses H04.
- W09 explains that a representative will contact the guardian. Offer tracking through an authorised link, programme exploration and home. The acknowledgement email contains a reference and expiring tracking link. W10 shows only the authorised enquiry status, interest, next step and contact details. If invoiced, tell the guardian to use their separate payer email. No self-service replacement tracker. No invented response time.

### J02. Convert an enquiry into paid registrations

**H02 → H03 → H05 → B01 → B02 → B03 → B04 → B05.**

1. Show New enquiries in a shared queue. One administrator claims the enquiry, records contact attempts and schedules follow-up. Move through Contact attempted, In discussion and Awaiting decision as applicable. A staff member can close with a reason. Never auto-close after a fixed attempt count.
2. Discuss the programme, intended plan and number of children. Review possible existing accounts privately. For TDP agree the Saturday appointment and assign an assessor through H06. If there is no date, staff arrange one. A training group vacancy is never a prerequisite.
3. Create one distinct temporary registration reference per child. Show programme and reference on each line. Three children cost ₦60,000 at ₦20,000 per child. Staff send the 72-hour registration offer. Mark Invoice sent. A scoped email link permits only those lines. Replace an expired unpaid offer through H05 after checking its payment status. Issue separate authority for the payer, its lines and each attempt. Recheck these rights on B01–B06, including direct links and downloads. Never accept a reference as proof. After payment, offer A07 for an eligible unactivated account, A01 for an existing user or W07 for assisted recovery. A cancelled or expired link cannot issue a second charge.
4. Verify Paystack server-side. A selected registration converts independently. Leave unpaid siblings visible to the authorised payer. Do not mark the entire family complete while registrations are open. Send one itemised receipt and account setup route. No name-based child linking.
5. B05 offers Set up my account and Download receipt. Existing guardians go to their dashboard through authentication as needed. The email provides a second way to resume. A verified charge persists even if the browser closes or the invitation expires.

### J03. Activate, sign in and recover

**A02 → G01** for guardians. **A02 → A03 → A04 → staff overview** for staff.

- Verify invitation rights and email before password setup. Payment alone grants no identity proof. Check guardian relationship separately before exposing an existing child. Remind unactivated accounts at 24 and 72 hours, then create staff follow-up. Never resend after activation.
- Replaced or expired invitations use A07. Completed invitations lead to A01. A05 gives generic feedback and a single-use reset link to A06. Lost email requires staff-assisted verification via W07. Do not create a second family.
- Guardian sign-in uses email and password. Staff add an authenticator challenge. Lost device uses a single-use code or independent recovery. Staff recovery grants no extra duties. Recheck rights before resuming. Session expiry during a payment or review restores status only.
- W07 accepts a request for assisted recovery without exposing records. Route it privately to H09 for guardian identity or H18 for staff. Verify the person under the approved procedure. Require independent verification for staff recovery. Log the decision and notify through a verified channel. On denial or uncertain identity provide the reference and W07 assistance, with no access change. On approval issue a scoped single-use recovery route to A06 or A03 as appropriate. Recheck current rights. Until the verification process is approved, hold real cases.
- Admin or director opens H17 and H18. Assign permitted duties, independently approve privileged changes and send an invitation. Only the director grants MCP access to a named person. On departure revoke staff access and sessions immediately. List open enquiries, groups, assessments, approvals and unresolved tasks for reassignment. Preserve audit history and separate guardian access.

### J04. One guardian with children at different stages

G01 shows each child or pending registration separately. G02 clears old data before switching. Use the table for presentation and the following precedence for a restricted action on one child. Never restrict siblings or remove current paid benefits because a future payment is pending.

1. Resolve an uncertain attempt against the same invoice at B04 before offering another payment. For unresolved identity or an expired registration go to G16.
2. For a TDP admission awaiting an appointment, decision or release, go to G05. Keep the current Foundation membership usable during reassessment. A declined Foundation offer has Resume Foundation offer in G01 and G03 while registration is valid. Open G07 with the same reference. After expiry route to G16.
3. For eligible first payment, allow plan exploration in G07. If checkout needs profile completion open G04 and return to G07. Verified paid players awaiting placement see G10 and S01. Never send them to activation.
4. Active players open the requested available feature. A lapsed membership offers G09 unless re-registration is due. A released group place alone does not create a fee. If already on the indicated screen, explain the state inline and show the applicable action or help instead of redirecting to itself.

| Situation | Main action | Keep available |
|---|---|---|
| Registration paid, no profile | Explore programme G07 or complete profile G04 | Receipt, account, help, Ask FFA and add another child |
| Identity or duplicate review | View request G16 | Continue with other verified children |
| TDP appointment pending | View appointment G05 | Prepare, reschedule, profile and receipt |
| Result awaiting release | View status G05 | Contact S01. No TDP payment |
| Foundation or released eligible offer | Review plans G07 | Explore benefits, request correction, pay later |
| Payment unresolved | Check B04 | Retain previous access. No duplicate checkout |
| Paid, unassigned | Active membership G06, placement update G10 | Full portal and receipt. No fictitious attendance |
| Active, assigned | Next session G11 | Schedule, attendance, card, renewal and all paid functions |
| Expired with grace | Renew G09 | Remaining assigned sessions, history, receipts |
| Exhausted or place released | Renew G09 or review G16 if inactive | History and help. No unauthorised check-in |
| Registration expired | Administrator review G16 | Existing records and receipts |

Example acceptance case. One sibling can train, another has a TDP appointment and a third has an incomplete registration. Switching between them must change actions, amounts, dates and QR credentials independently.

### J05. Complete or correct a player profile

G02 → G04 → review → G03 or the intended G07 checkout. Save each completed step and show its saved state. Resume at the first incomplete step. The order below is proposed. Leave users free to explore first.

| Step | Information |
|---|---|
| Player | Full name, date of birth, gender, photograph |
| Football | Previous experience and preferred position |
| Guardian | Full name, relationship, phone and email |
| Emergency contact | Name, relationship and phone |
| Health | Relevant allergies, medical conditions and emergency instructions |
| Permissions | Separate participation, emergency treatment and photography choices |
| Review | Show answers and submit. Route submitted corrections to G16 and H09. |

Reject impossible dates and explain field errors. Distinguish a failed photo upload from a saved form. Do not infer publication permission. A possible duplicate stops only that registration. Staff review evidence, preserve history and communicate the outcome. If staff selected the wrong programme, correct the assignment and retain the verified fee. No independent merging or family linking. H09 groups overview, personal details, guardian, membership, training, attendance, assessment, documents, restricted health and emergency data, card and activity. Hide tabs without a grant or available workflow. After submission the guardian proposes corrections through G16. Only authorised H09 staff can change the protected record, with a recorded reason and outcome.

### J06. Foundation and TDP admission

```mermaid
flowchart TD
  A[Paid registration] --> B{Agreed programme}
  B -->|Foundation| C[Review eligible plans]
  B -->|TDP| D[View Saturday appointment]
  D --> E{Attendance}
  E -->|Missed or cancelled| F[Rebook or request help]
  F --> D
  E -->|Attended| G[Coach records outcome]
  G --> H{Administrator review}
  H -->|Return| G
  H -->|Qualified| C
  H -->|Unsuccessful| I[Foundation offer]
  I -->|Accept| C
  I -->|Decline| J[Keep valid registration]
  J -->|Revisit offer| I
  C --> K[Complete profile if needed]
  K --> L[Review membership payment]
```

- Staff set the initial appointment. Earlier self-selection is superseded. Approximately six players on Saturdays and a maximum of one hour are operational guidance. Use actual published slots. Permit self-rescheduling at least 24 hours before. Inside the cutoff offer staff assistance. One missed appointment allows one rebooking. Further misses require approval. Academy cancellations allow another selection without consuming the allowance. The cutoff applies to a guardian changing a valid booking. If the academy cancels, open replacement dates even inside 24 hours. Route no available date, a late request or repeat absence to H06. Show pending, decision and any new date in G05. Send a change notice. Do not replace an existing booking until the new one succeeds.
- C04 records assessor, date, outcome and written feedback. H07 may release or return with a reason. Only released content appears in G05. A physical conversation with the coach alone never enables payment. If unsuccessful, automatically offer Foundation under the same registration. Declining incurs no membership charge. Preserve ability to resume while valid.
- An active Foundation guardian or assigned coach can request a TDP assessment. Administration approves or declines with an outcome. Qualification enables a funded change at the next boundary. Preserve the current Foundation period.
- H06 binds each appointment to a unique temporary registration reference. At attendance, verify the player against that reference before recording attendance or releasing any outcome in C04 or H07. If unclear, pause only that registration. Send a scoped H09 review and return its decision to H06. Never match by sibling order or name alone. Confirm the matching procedure before real assessments.

### J07. Buy, verify and reconcile

1. G07 shows approved eligible plans for the programme. Preselect the agreed plan. Let the guardian change to another eligible plan. Explain duration, included sessions, obligations, price, registration already paid and activation on verification. Show scheduled dates only when established. Offer Pay later, Request correction and help.
2. Require a verified, completed profile before first membership checkout. On confirmation of eligible terms at G07 or G09, create or reuse one open invoice for the obligation. For approved instalments use one line per dated obligation. Pay later opens G08 with due dates and expiry. An unconfirmed choice creates no invoice. G08 selects one or several authorised unpaid invoices. Show each child, charge, total, due date, future obligations and currency. Honour issued rates for seven days. Before changing or reissuing terms reconcile every attempt. If unresolved open B04. Otherwise preview and confirm the new choice, retire the superseded unpaid option and issue its replacement together. Old links show current status and cannot collect.
3. B02 validates authority, rate, currency, approved instalment option and exact total. B03 uses Paystack only. Prevent overlapping attempts. A provider redirect cannot activate coverage. B04 checks authoritative results even after disconnect. Pending and unknown outcomes keep the existing access state. Retry only after definitive failure or verified cancellation. Compare the authoritative receipt time with the invoice deadline. A delayed notification for an on-time payment follows normal verification. For money received after expiry or against conflicting terms, retain verified unmatched funds in F05, show Under review at B04 and block another attempt on affected lines. Do not allocate, activate or issue a settlement receipt until an authorised resolution establishes valid allocation. Group availability never determines timeliness.
4. On verified, valid allocation post allocations, receipt and applicable effects together once. Registration unlocks onboarding. First membership activates immediately and generates the card. Later TDP instalments settle obligations without restarting the annual programme. A renewal extends coverage. No capacity holds.
5. If a line changed or the amount mismatches, retain verified funds for F05. Do not silently split a disputed total, start incomplete coverage or retry the charge. F03 can resend authorised PDF receipts to the verified email. Recheck every sibling line before displaying a combined receipt.
6. Finance compares stored attempts, provider evidence, allocations and receipts. T06 can change a review flag only. F06 proposes an evidenced adjustment. Another authorised person decides in D03. Preserve the original and append a linked correction once. No routine refunds. Duplicate successful charges require investigation and an explicit decision.

### J08. Renew, change plan, lapse or return

| Event | Result and next step |
|---|---|
| First verified monthly payment | Count payment date as day one of 30. Show actual dates and placement state. |
| Early renewal at any time | Queue the next paid period after the current one. No double counting. Suppress a stale reminder. |
| Upgrade or downgrade | Show prospective benefits, dates and price. Apply a funded eligible change at period end. Recheck placement then. |
| TDP billing | Use approved annual upfront or three dated instalments over three months. Show due now and future separately. No arbitrary split or auto-debit. |
| Expiry | Count the next three assigned non-cancelled sessions. Record consumption once per player and assigned session. Track actual attendance separately. Count entry once or a verified no-show at close. Reconcile unresolved scanner and paper evidence before finalising a disputed absence. |
| Late renewal | Backdate to the day after paid expiry only after actual grace attendance. Missed sessions alone start renewal on payment. Reconcile disputed attendance before deciding dates. Hold long lapses for staff. |
| Stops attending | Allow period to end. No pause or withdrawal UI. No automatic renewal. Administrator explicitly releases a place. Preserve history. |
| Twelve months of inactivity | Use the later of last attendance and membership expiry, or payment date if never activated. Guardians review and propose changes via G16. H09 verifies and applies them, then H05 issues any required re-registration charge against the same returning record. Preserve the original player ID, history and receipts. No annual charge for continuous activity. |

**Overlapping arrears.** If an overdue TDP instalment, overlapping obligations or conflicting records lack an approved rule, display Staff review required. Route attendance to H16 and the financial question to F05. Never start another grace allowance per invoice. Preserve the remaining allowance and safe exit. Do not automatically admit, refuse or backdate on incomplete evidence. When a cancellation or late paper visit changes a previous decision, correct the affected session once in H16 and flag any affected billing for F05. Preserve the original event and notify the guardian of the corrected balance.

### J09. Place a paid player and manage sessions

**B05 → H12 task → H14 group → H13 dated session → G10 and C02.** Keep the guardian on the portal while staff work.

- Match programme, membership frequency, age, ability, weekdays, timetable, coach, location and capacity. Guardians do not choose training days during enrolment. Explicitly assign a suitable group. Inherit its coach and timetable. Populate future rosters and notify affected people.
- Two administrators competing for one place must produce one assignment. Refresh alternatives for the other, retain their paid status and open task. When no suitable group exists, the administrator arranges additional provision and escalates. Do not charge again or start a waitlist. A retained expired assignment occupies space until staff release it.
- G18 requests a change. Staff inspect the current and proposed placement. Approval changes future sessions only. Decline returns a reason and keeps the original. Renewal keeps a compatible assignment or creates a placement task.
- H13 generates dated sessions from a weekly timetable. H15 previews affected people before substitution, rescheduling or cancellation. A substitute sees only assigned work. Revoke former access immediately. Queue changes and highlight until acknowledged. Keep the schedule effective without acknowledgement.
- H15 can initiate a separately authorised staff cancellation under its own policy. It cannot execute, approve or convert an MCP proposal. When a proposal is pending, open its status instead of treating it as a manual confirmation. Both paths recheck current visits. For existing visits block ordinary confirmation until an authorised attendance review is recorded in H16 against the current session revision. Hold if the reviewer or procedure is undefined. Preserve departure throughout. Changed impact invalidates prior review. After valid cancellation refresh rosters, stop entries at the effective time and correct any grace deduction once.

### J10. Cards, entry, exit and fallback

- Generate an opaque identity on first verified membership. Display photo, name, player ID, academy brand, QR and verified academy contact. Exclude financial, medical, guardian and mutable plan details. H10 creates a print-ready PDF. Report physical loss from G13 or R04. Revoke the lost credential. No replacement billing. Issue separately revocable opaque credentials for digital and physical use against one player. If a compromised identifier was shared, revoke it and rotate the digital credential before showing G13. Never reset the membership or attendance record. Physical reprinting remains a separate policy decision.
- Confirm shift lead, backup and escalation cover. R02 supports a dedicated reader or camera. Select persistent Check in or Check out. Repeated scans never flip direction. Resolve a unique eligible session automatically. If several qualify, ask reception. Never guess a different weekday.
- At entry, check identity, assignment, session state, time and payment or grace. Start one hour early and allow late arrival until the session ends. For a verified wrong day or confirmed exhausted allowance deny new training entry. Never deny a matched departure. Missing evidence or assignment requires review. Show photo, player ID, name, coach, group, time, outcome and remaining allowance. Avoid financial details.
- R04 handles a forgotten card through verified player selection, operator, reason and a visit-specific spare. Repeat normal checks. Clear the spare context immediately. Record refusals separately.
- On exit close only the matched open visit even if billing changed. Repeated checkout preserves the original time. Permit eligible re-entry after a real checkout during the same session. Preserve every movement, one attendance and at most one grace deduction. Notify the guardian once per real movement. Never decide custody from a scan.
- R05 reviews missing departures. Escalate unresolved safety issues immediately under the approved procedure. Record only verified departure evidence. During outage use supervised numbered paper records. R06 checks existing server events, chronology and identity before posting. Hold uncertain matches for H16. Do not duplicate messages, attendance or grace. Software cannot prevent physical departure. Connectivity alone does not resume intake. Check cover, reconcile uncertain records and obtain recorded lead confirmation in R01 before restarting digital check-in. Preserve unresolved cases at H16 and continue supervised handling and safe exit while paused.


### J11. Coach and guardian feedback

C01 → C02 → C05. Read the assigned roster with last refresh, expected players, arrivals, departures and unresolved records. Report discrepancies to administration through the established staff channel. Preserve Discord outside the app. Record a private journal note. Select or write a separate guardian-facing extract. Preview and publish to G15 only for the verified guardian. Losing assignment stops access even in an open tab. A coach can publish approved-scope group notices through N06. Private journal content never enters a public page, announcement or knowledge card.

### J12. Ask FFA and knowledge maintenance

1. Authenticated guardians open K01 from navigation or expand K03 from a page. Greet the user and offer Registration, Memberships, Payments, Training, Attendance, Assessments and Membership cards. Example prompts include “Can I pay for two children together?” and “How does the assessment work?”
2. For a general question, strip identifying details before external processing. Filter permitted, current, director-approved passages before ranking. Give a concise supported answer, expandable source title and section, and optional details. If redaction fails, stop. Never send personal or financial records for embedding or generation.
3. Personal expiry → G06. Payment or receipt → G08. Next session → G10. Attendance → G12. Change request → G18 when enabled, otherwise S01. Use application-defined links with fresh checks. Never let Gemini retrieve private records, decide eligibility, modify data or invoke MCP.
4. Missing, contradictory or expired facts, quota failure and outages offer current FAQs W06, staff assistance S02 and retry where useful. Keep the portal operational. Guardian reviews and explicitly submits a question. No automatic forwarding.
5. P2 includes Helpful or Not helpful with reasons for irrelevance, outdated facts, unclear answers, poor sources or need for staff. Preserve the thread across panel expansion. K02 supports search and deletion until guardian deletion or approved retention expiry. Keep private storage separate from logs and analytics. Do not enable persistent history before approval. The 90-day notification view never sets conversation or support retention. On deletion or expiry clear the thread from history, previews and search. A stale link cannot restore it. A question intentionally submitted to support follows the separate case policy. K01 works without stored history.
6. Maintain single-topic Markdown cards outside the UI. Each has title, timestamp, named owner, category, agreed review interval, verified facts, source and three customer questions. Director approves. Warn owners before review. Exclude overdue, withdrawn and superseded versions. Verify embeddings and ingest title-preserving passages. Only approved public content reaches W06.

### J13. Support, announcements and delivery

Start at S01 → S02. Continue to S03 only when threads are enabled. Accept subject, category, message, optional associated child and verified contact details. Show a reference on success. Open → In progress → Awaiting guardian when needed → Resolved → Closed. A guardian reply resumes investigation. Permit reopening within seven days of resolution. Afterwards offer a new request. Keep history on reassignment or escalation to another authorised department or director. Use threaded replies and email notices. Before full threads ship, route the submitted case to N02. The assigned owner opens the N02 referral detail, sees only the reference, category, reviewed message, authorised context and verified reply route, follows up and records the result. Restrict reassignment to authorised staff. Keep a visible owner or unassigned queue until resolved. Show the guardian a reference and return to S01.

| Category | Initial owner |
|---|---|
| Registration, admissions, memberships, schedule, assessments, cards, account access and other | Administrator |
| Payments and receipts | Finance |
| Attendance | Reception |

N06 → N05. Administrators target all guardians or selected groups. Coaches target only assigned groups. Preview title, message, publication date, author, audience and optional expiry. Check recipients at delivery. Send email and in-app notices. No public reply list. If a group changes after preview, refresh and reconfirm. No attachments or reactions in the proposed initial design.

### J14. Administration, oversight and reports

- H01 shows active players, new enquiries, registration status, paid placement queue, assessment tasks, expiring and expired memberships, scheduled sessions, coach cover, schedule requests, failed mail, unresolved visits and card tasks. Link each to the corresponding filtered queue. Use H20 only within the caller's scope.
- F01 and D02 separate collected funds from scheduled, overdue and adjusted amounts. F07 offers daily, weekly and monthly collections, registration revenue, membership revenue, revenue by programme, revenue by plan, outstanding invoices, overdue instalments, failed transactions and discrepancies. Authorised CSV exports must match current filters. Exports require a separate grant. Receipts remain PDF.
- D01 summarises players, registrations, renewals, expiries, collections, outstanding invoices, attendance, group utilisation, pending approvals and unresolved issues. Distinguish unknown attendance from zero. D04 is director-only. Preview a new price and effective date, reject conflicting versions and preserve existing invoice rates. Withdrawn content loses public visibility.
- H19 and D05 expose authorised operational metrics. For AI use aggregate question counts, supported answers, referrals, helpfulness, categories, service failures and reviews due. Define date range and denominator, including unanswered feedback. No staff browsing of conversations.

### J15. Claude Desktop and independent approval

Staff use M03 for setup and permitted examples. The local MCPB extension connects to the same business services through the approved server boundary. Check trusted configured identity, individual director grant, current duty and resource on every tool, status request and replay. Audit safe arguments, actor, request ID, time, outcome and refusal reason. Never take identity or approval from a prompt.

| Tool | Caller and inputs | Output and next action |
|---|---|---|
| T01 list_expiring_memberships | Scoped admin. groupId, from, to | Inclusive range and queued renewal status. Select one eligible membership for T05 or revise filters. |
| T02 get_session_roster | Assigned coach, scoped admin or reception. sessionId | Today's roster and refresh time. No balances. Reassignment denies further lookup. |
| T03 get_payment_status | Finance. paymentReference | Stored attempt, settlement, allocations and receipt state. Investigate through F05. No new verification. |
| T04 get_proposal_status | Requester or assigned reviewer. proposalId | Separate review, execution and delivery states. Resolve unknown results here first. |
| T05 save_reminder_draft | Admin. membershipId, templateId | Unsent draft, masked preview and revision. Discard in M04 or propose with T07. |
| T06 set_review_flag | Finance. paymentReference, enabled, reason | Show previous and new flag. Restore only the expected revision. No change to the payment. |
| T07 propose_send_reminder | Admin. draftId | Create a pending proposal for one draft. Show exact message, masked recipient and expiry. Stop. |
| T08 propose_cancel_session | Admin. sessionId, reason, effectiveAt | Show group, coach, time, place, reason, impact, notice and existing visits. Save pending proposal. Stop. |
| T09 confirm_proposal | Original authorised requester. proposalId only | Check authority and stored execution first. For a new effect validate approval, expiry, recipients and impact. Commit once. Return receipt and delivery state. |

```mermaid
flowchart TD
  A[T07 or T08] --> B[Pending proposal]
  B --> C[Independent FFA review]
  C -->|Reject or return| D[Reason to requester]
  C -->|Approve| E[Await original requester]
  B -->|Expired before decision| F[Fresh proposal required]
  E --> G[T09 checks authority and prior execution]
  G -->|No prior execution| K{Valid approved revision?}
  K -->|Expired or changed| F
  K -->|Yes| H[Commit effect once]
  H --> I[Dispatch and track separately]
  G -->|Already executed| J[Return original receipt]
  D --> F
```

1. After T07 or T08 only proposal, audit and retry records may change for the business operation. Do not send the proposed reminder, cancel training or enqueue affected-family notices. Notify the reviewer separately. M01 → M02 requires a signed-in, independent authorised administrator or director. Match real people across accounts.
2. Show ID, requester, source, intended effect, creation, expiry and revision. Reminder review shows masked recipient, player reference, plan, expiry, renewal state, subject and exact body. Cancellation review shows affected player and guardian counts, actual visits, exceptions, effective time, location and message. Limit individual details to permitted scope.
3. Reject with predefined reason and optional explanation. Return for correction closes this revision. Only a new request from the requester creates a fresh ID for review. A reviewer never edits the proposed effect. Approve records the person, revision and time only. The original 15-minute demo window never restarts. Refuse new execution at or after expiry. Show Awaiting execution after approval. Label M01 cases by type, owner and intended effect. D03 applies a scoped access grant or linked correction after its own decision. Never route either to T09. No reviewer means no execution.
4. Notify the requester. They return to M06. T09 locks the proposal and checks current authority and any existing execution first. An authorised repeat returns the stored execution receipt even after expiry, without executing again. For a new effect require original requester, current execution authority, independent approval of the same revision, remaining time and current business checks. A cancellation with existing visits requires the recorded J09 review. A changed roster, new visit, paid renewal, altered draft, recipient or template requires renewed review. Revoked access fails closed. Preserve exits on cancellation. Commit the business action and dispatch intent once. If audit cannot be recorded, do not act.
5. T04 resolves lost replies. A repeated permitted confirmation returns the existing execution receipt. A known delivery failure goes to N07, not a second execution. Record repeated suspicious refusals and escalate under an approved policy. Apply shared per-caller and provider limits.

## Handoffs

Use one case reference per originating action. Track origin, recipient duty, assigned owner or visible queue, status and return destination. Recheck access for each view. The sender sees permitted status only. Retrying a notification never duplicates a task.

| Origin | Responsible workspace | Destination after handling |
|---|---|---|
| G16 duplicate, identity, correction or return | N02 → H09, with H05 for programme or registration | G16 status, then G03 or G04 for the same reference. No disclosure of other families. |
| G13 or R04 physical card loss | N02 → H10 | G13 receives digital access status. R04 sees validity only. |
| G14 exception or G17 assessment request | N02 → H06 | G05 pending, new date or decision with reason. |
| H07 returned result | Assigned coach C03 → C04 | H07 receives revised submission. Guardian sees no draft. |
| C02 or R06 discrepancy | N02 → H16 | Resolution in C02 or R06 without financial data. |
| G18 group change | N02 → H12 | G18 shows decision. G10 shows current schedule after approval or refusal. |
| F06 financial adjustment or H18 access review | Independent N02 → D03 | F06 or H18 gets outcome. Never invoke MCP. |
| M02 review decision | Requester N01 → M05 | Only a valid approval leads to M06 for confirmation. Otherwise show reason and next action. |
| S02 question with S03 off | Assigned duty N02 → referral detail in N02 | Owner records verified reply. Guardian retains the reference and S01 assistance. |

## Notifications

N01 is for information. N02 is work requiring a decision. S03 is the conversation. Open the current authorised record, mark read and provide a route home if it is no longer available. Keep a rolling 90-day notification view with filters, mark all read and archive. Archiving never changes source records. P2 preferences affect optional events only. Check feature availability and access at menu render, notice creation, delivery and link opening. Suppress notices for unavailable optional events. If an older target disappears, show a generic explanation with the relevant core fallback. Never reveal revoked content or queue a write from a notice.

| Trigger | Recipient and destination | Delivery and suppression |
|---|---|---|
| Enquiry submitted | Guardian W10, staff H03 | Confirmation email and queue item. Replayed submission sends no duplicate. |
| Registration invoice or activation | Payer B01 or A02, admin H05 | Email. Stop invoice reminders after settlement. Stop activation reminders after setup. |
| Paid registration without membership | Guardian G05 or G07 | Initial follow-up and pre-expiry warning. Suppress demands while payment is unavailable. Timing open. |
| Assessment booked or changed | Guardian G05, assessor C03 | Confirmation, 48-hour and same-day reminders. Skip elapsed or superseded triggers. Release feedback only after H07. |
| Payment confirmed or failed | Payer B06 or B04, finance F05 when exceptional | Email and account notice where available. No success notice from a browser redirect. |
| First membership verified | Guardian G06, administrator H12, cards H10 | Receipt and placement task once. No invented session notice. |
| Placement or schedule update | Placement opens G10. A dated change opens G11 for that occurrence. Coach C02, reception R05. | Show awaiting dates in G10 until generated. Keep an authorised cancellation summary even after removal from upcoming lists. Notify and highlight changes until acknowledged. |
| Training reminder | Guardian G11 | Optional predefined lead time. Skip cancelled sessions. |
| Entry and departure | Guardian G12, coach C02 | Email and in-app per verified movement. No duplicates on retries. |
| Renewal due, expiry or grace used | Guardian G06 or G09 | Three days before expiry, on expiry and each consumption. Share reminder identity with staff requests. No duplicate or stale demands. |
| Feedback, announcement or support | G15, N05 or S03 only when enabled and authorised | No private notes or transcripts. Older unavailable links open G03, N01 or S01 respectively with an explanation. |
| Proposal needs review or decision made | Reviewer M02 or requester M05 | Email and in-app. Email opens review after authentication. No approval link that performs the action. |
| Delivery problem | Administrator N07 | Distinguish queued, accepted, failed and unknown. Retry temporary failures, reconcile unknown outcomes, allow authorised manual retry after exhaustion. |
| Security change | Affected account N03 or A01 | Essential notice. Account recovery remains available without an active session. |

## Recovery

Apply these states to every screen. Add the row-specific behaviour from the inventory. Never use a blank screen to communicate missing data.

| Condition | What the user sees and can do | Required check |
|---|---|---|
| Loading or slow response | Labelled progress with stable layout. Cancel safe reads or go back. | Prevent duplicate submits. Clear prior child's data before loading. |
| First use or no results | Explain eligibility or next step. Offer create, reset filters, home or help as appropriate. | Distinguish no records, filtered out, access denied and service unavailable. |
| Validation or upload failure | Summary, field errors, preserved valid entries and retry. | Focus first invalid field. Verify again server-side. |
| Navigation away | Show saved step or warn before discarding unsaved edits. | Reopening a record resumes only a permitted draft. |
| Network loss or timeout X03 | Show whether the request is unresolved. Offer status check or safe retry. | Reuse request reference. Use B04, T04 or scan reconciliation before any repeat effect. |
| Concurrent update | Explain that data changed. Refresh comparison and allow a new decision. | Never overwrite a newer assignment, review or invoice silently. |
| Expired session X01 | Sign in and return to permitted read or saved draft. | No automatic checkout, dispatch or confirmation. |
| Invalid link or permission X02 | Generic unavailable message. Offer safe parent, home or contact. | Never expose protected record existence. A07, A05 and W07 have different recovery purposes. |
| Dependency unavailable | Explain impact and preserve unrelated features. | AI failure leaves billing usable. Mail failure leaves completed business outcomes intact. |
| Sensitive action | Show actor, target, impact and confirmation. Allow cancel. | Recheck access, version and intent before committing. Log sensitive corrections. |

**Interaction requirements.** Follow the shared design system and semantic tokens. Support keyboard activation, logical focus order, visible focus, labelled controls, descriptive links, accessible status announcements and text alongside colour. Provide focus return, Escape and a visible close button for dismissible panels. Allow pause on moving content. Respect reduced motion. Test narrow phone, tablet and desktop at 320, 768 and 1440 pixels with both themes and System preference. Keep key actions visible without horizontal page overflow. Give tables labelled scroll regions or equivalent stacked detail. No hover-only control.



### Core release fallbacks

| If this extension is off | Working route to keep |
|---|---|
| Journal, development reports or announcement publishing | Omit G15, C05 and N05–N06. Keep the assessment decision in G05, team information in C02 and required schedule notices in N01. |
| Self-service transfer or reassessment request | Replace G17 and G18 with S02. Preserve the current assignment. Send staff to H06 or H12 through N02. |
| Guardian history, floating assistant or advanced notification options | Open K01 from navigation. Keep N01 and the essential notices. Do not advertise stored chat, search or unavailable reminder controls. |
| Advanced reports and global search | Use local filters in H02, H08, H11, F02 and F04. Provide role-scoped summaries in H01, F01 and D01. Hide unavailable exports and report tabs. |
| Customer conversation threads | Replace S03 in S01 and S02 with a reference and verified contact route. Replace S03 in N02 with the scoped referral detail in J13. Keep M01 separate. |

## Acceptance tests

Run these against isolated test data. Save observed results, timestamps and redacted evidence. These are planned checks, not reported passes.

| Test | Exercise | Expected outcome |
|---|---|---|
| U01 | Start at W01 on mobile, compare plans and choose Not sure yet. Lose the response and resubmit. | One H03 record and W09 confirmation. W10 expiry leads to W07. |
| U02 | Existing guardian adds a sibling through W08. Try a matching email without authentication. | Prefill only for verified user. No public disclosure or automatic family link. |
| U03 | Pay for three registrations, close the browser and use activation email. | Three separate profiles. One completed profile cannot unlock the others. |
| U04 | Lose an invitation, attempt replay and reset a staff password. | A07 reissues only to eligible users. Invitation replay grants nothing. Staff MFA still required. |
| U05 | Leave G04, resume, hit a potential duplicate and switch siblings. | Saved steps remain scoped. H09 gets one case. Other child remains usable. |
| U06 | Move a TDP date at exactly 24 hours and just inside the cutoff. Miss twice, then test academy cancellation separately. | Boundary permits the first move. Late changes and repeat misses require staff. Academy cancellation does not use the allowance. |
| U07 | Return an assessment for edits, release an unsuccessful result and decline Foundation. | Only the release reaches G05. No forced purchase, assessment override or extra registration. |
| U08 | Pay two invoices with different coverage dates. Replay a callback and revoke one child link. | Allocate once. Dates remain distinct. Withhold the combined receipt after loss of entitlement. |
| U09 | Interrupt checkout after debit. Simulate conflicting or late verification. | B04 offers status and help. Finance retains the exception. No second payment prompt or false activation. |
| U10 | Pay when every group is full. Later let two admins compete for one seat. | Both verified memberships stay active. One assignment gets the seat. The other task stays open. |
| U11 | Renew early and fund an upgrade. Pay a later TDP instalment separately. | Preserve current paid period. Queue new benefits. Instalment leaves annual dates unchanged. |
| U12 | Miss one session, cancel one, attend one and re-enter. | Two allowances consumed. Actual attendance triggers late backdating. A no-show-only sequence starts renewal on payment. |
| U13 | Exhaust grace and attempt another entry. Test an open visit at expiry. | Deny new training. Still allow departure and renewal. No automated place release. |
| U14 | Revoke a physical card, present an unknown QR, try an incorrect day and use a spare twice. | No inappropriate admission. Second use requires fresh identity verification. |
| U15 | Lose scanner response, reconcile a paper event twice and check a missing departure. | One visit and one charge against grace at most. No invented checkout. |
| U16 | Substitute a coach with their roster open, then try viewing the old group. | Immediate denial. Only the authorised substitute gains scoped access. |
| U17 | Core. Release an assessment and remove a coach. Extended. Publish feedback and a group announcement, then switch households. | Core hides journal and announcement actions. Extended reveals only authorised published content. |
| U18 | Core. Ask for fees, personal balance, expired and unknown policies, then disable Gemini. Extended. Save and delete a thread. | Show a citation, safe link or staff fallback. Core works without history. Deleted content cannot return from old links. |
| U19 | Core. Send a reviewed question through S02 with S03 disabled. Extended. Reassign, reply, resolve and reopen. | Core routes to N02 with verified reply and reference. Extended preserves authorised history and allows reopening within seven days only. |
| U20 | Try approving through a second duty held by the requester. Then use an independent reviewer. | Self-approval fails. Independent approval alone causes no business effect. |
| U21 | Renew after reminder approval or check in before cancellation confirmation. | Changed effect cannot execute under the previous approval. Preserve visits. |
| U22 | Confirm twice concurrently, lose the reply, query status and retry an email failure. | Exactly one effect. T04 recovers its receipt. Retrying delivery never reruns the business operation. |
| U23 | Submit directly, chain proposal and confirmation, claim prior approval, then impersonate an administrator. | Server denies each unauthorised effect. Trace every refusal. Preserve baseline failures and retest. |
| U24 | Revoke staff access mid-task. Repeat an expired return link and an export. | Recheck server identity and export rights. No cached data, self-grant or write replay. |
| U25 | Run with P2 off and on. Open every enabled screen from its entry and from a direct link. Exercise Back, sign-out and all empty/error branches. | Every enabled CTA resolves under the right role. No hidden feature links, inaccessible focus or forced browser reset. |

## Audit coverage

The following rows map the 24 findings to the revised behaviours. They are acceptance criteria for future implementation. No result here claims a runtime pass.

| Finding | Where to verify | Scenario and required outcome |
|---|---|---|
| 01 | J07, J09, U10 | Pay with all groups full. Preserve active access and exactly one unresolved placement task. Only assignment checks space. |
| 02 | W10, B01–B06, J02 | Try a tracker as payer proof, change a receipt reference and expire a paid link. Reject inappropriate access. Recover without a new invoice. |
| 03 | H06, H09, J06 | Book two siblings and complete their profiles in reverse order. Pause an uncertain match. Keep the other sibling independent. |
| 04 | B04, J07, F05 | Deliver an on-time payment notice late, then test genuinely late funds. Only the latter require lateness review. Replay cannot duplicate allocation. |
| 05 | J08, H16, F05 | Combine overdue TDP and monthly expiry. No second grace allowance. Route the unresolved decision to staff and keep exit open. |
| 06 | H15, H16, J09, J15 | Test existing visits and a new arrival after preview. Require recorded review and a fresh proposal for changed impact. Reject execution through H15. |
| 07 | G07–G09, J07 | Choose Pay later, change the unpaid plan and open the original invoice. Only the current authorised version can be paid. |
| 08 | J04, G10–G13 | Switch between pending TDP, incomplete Foundation and paid unassigned siblings. Every restricted action leads to the correct child and next step. |
| 09 | G14, H06, J06 | Cancel two hours before assessment. Offer a replacement without penalty. A second missed booking reaches staff. |
| 10 | G16, H09, J08 | Return after 12 months and propose a birth date correction. Staff apply it once. Preserve the player and receipts. |
| 11 | J08, J10, U12 | Reconcile late paper evidence and cancel a previously counted session. Only actual attendance changes late renewal dates. |
| 12 | G13, H10, J10 | Report loss and scan both credentials. Refuse the lost one. Keep the digital card available subject to usual eligibility. |
| 13 | M01, M02, D03 | Decide an access request, finance correction and MCP action. Only the MCP item awaits T09. Reject self-approval. |
| 14 | T04, T09, J15 | Lose an execution reply and check after expiry. Only an authorised requester recovers the stored execution receipt through T09. No second dispatch. |
| 15 | S02, N02, J13 | Disable S03. Submit a reviewed question, open it in N02, contact the guardian and log the outcome. |
| 16 | Handoffs | Use separate sender and recipient sessions for every handoff. Verify one task, scoped response and a usable return destination. |
| 17 | A08, H09, H18, J03 | Test lost email, device loss and a deactivated employee. No grant from a contact request. Never restore revoked duties. |
| 18 | Navigation rule 2 | Open a detail from email, complete it and go back. Show the safe list or role home without resubmission. |
| 19 | G01, G03, J04 | Decline Foundation, sign out and revisit before and after registration expiry. Resume while valid. Expiry leads to staff review. |
| 20 | R01, R06, J10 | Restore connectivity after partial reconciliation. Require lead confirmation. Do not duplicate a visit or block departure. |
| 21 | G10, G11, Notifications | Assign before date generation and remove a cancelled session from upcoming dates. Both notices remain useful. |
| 22 | K01, K02, J12 | Delete a thread and follow an old notification. No recovery of deleted content. A separate explicit support case follows its own policy. |
| 23 | Delivery steps 1–4 | With extensions off, sign in, open a task, review, return and inspect delivery from minimal role homes. |
| 24 | Core release fallbacks, U17–U19, U25 | Switch off optional features after issuing a notice. Test menus, email and dashboard links. Use safe core alternatives. |

## Delivery

| Order | Dependency and screen groups | Completion gate |
|---|---|---|
| 1 | Reconcile conflicting PRD and agent rules. Prototype layouts, controls, navigation, error states and role homes with synthetic fixtures. | Review interaction paths only. Do not sign off working sessions yet. |
| 2 | Build PostgreSQL and Prisma operations, session and grant storage, ledger, proposals, audit and knowledge. Implement A01–A08, N03 and X01–X03 against them. | Verify valid, expired and revoked identities, role homes, distinct sessions, orders, attempts and embeddings. |
| 3 | Deliver minimal role homes, H11 and M04 draft access, N01, N02, N07 and recipient recovery alongside the first task or notice producers. Add H12–H18, F01–F06, C01–C04, R01–R06, D01–D04 and D06 as needed. | No producer ships without its recipient queue, permitted detail and safe return. P2 reporting can follow. |
| 4 | Connect M01–M06 to those services. Implement reads, reversible writes and gated operations in order. | Test all nine contracts, independent review, refusals, recovery after expiry and replay from a minimal staff home. |
| 5 | Connect W01–W10, H02–H10, B01–B06 and guardian onboarding. Connect G06–G14 and G16 to billing, placement and visits. | A real test journey runs from enquiry to verified payment, roster and safe departure. Completing one sibling never unlocks another. |
| 6 | Complete K01 and S01–S02 with N02 referral handling. Verify every enabled route and notice including stale links. | Cited answers, authorised referrals, safe retries and resolvable destinations work without P2. |
| 7 | Add paired P2 experiences together. Examples include G15 with C05, G18 with H12, K02 with retention controls, S03 with N02 and N05 with N06. | Hide unsupported navigation until its whole path passes. Document partial delivery accurately. |

**Brief Three verification.** Use at least 50 distinct synthetic guardian customers and 200 distinct membership purchases or renewals. Do not count retries. Prepare at least 30 real approved knowledge cards and 90 natural questions. Test the hosted app with seeded identities and the local MCPB extension on the same demo backend. Validate all tools in Inspector before installing in Claude Desktop. Record 15 natural requests and measure routing before and after description changes. Save the routing table, three bypass attempts, impersonation result, unchanged proposed business state, independent decision, changed state and replay. Keep secrets, live identities and actual minors out of evidence.

**Design review gate.** For each inventory row, prototype the primary path, one interruption and the correct return. Test keyboard and mobile operation. Verify real cross-role handoffs with separate sessions. Never measure completeness by the number of pages. The acceptance tests above require runtime verification.

## Open decisions

| Decision | Safe interim treatment |
|---|---|
| Q169 homepage order and Q205 guardian mobile navigation | Wireframe proposed order and both navigation patterns. Do not claim final approval. |
| Mandatory onboarding fields, guardian evidence, identity before an assessment, medical access, photo permission, emergency and collection procedures | Synthetic data only until academy approval. No inferred consent, identity or collection authority. |
| Timing of the first membership follow-up, registration expiry warning, available training reminder lead times and optional notification switches | Show only configured options. Keep essential notices and approved timings. |
| Unconfirmed plan rates, long lapses, conflicting instalments, prepaid exceptions and expired-invoice payments | Refer affected cases for review. Preserve verified money and existing rights. Do not invent rates or extra grace. |
| Delay after payment, placement owner escalation deadline and remedy for lost training time | Keep the task visible to staff and the guardian. Never introduce a checkout hold. |
| Physical reprints | Keep lost-card reporting and separate revocation. Confirm reprint availability before promising it. No replacement fee. |
| Private conversation retention, sensitive records and knowledge review dates | Require documented authority. Keep persistent chat disabled until resolved. Use real named knowledge owners and approved review intervals. |
| Live MCP expiry, credential lifecycle, suspicious activity limits, safeguarding and operational fallback | Demo uses a 15-minute proposal window. Live use needs separate approval. A public demo grants no live authority. |

**Outside this release.** No native mobile app, Abuja operations, merchandise checkout, general trial marketplace, live chat, Discord synchronisation, offline database replication, manual payment recording, automatic recurring charges, guardian withdrawal flow, multiple guardian logins per child, public AI, child accounts or unapproved media. No broad legacy migration UI in the demo. Preserve required supervised safeguards for any future live pilot.
