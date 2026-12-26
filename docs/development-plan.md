\# Fortune Football Academy (FFA)

\## Capstone Development Plan



\*\*Selected brief:\*\* Brief Three | An Agent That Can Act Safely

\*\*Project start:\*\* 24 December 2026

\*\*Planning date:\*\* 26 December 2026

\*\*Target completion date:\*\* 7 January 2027

\*\*Provisional submission date:\*\* 8 January 2027



\## 1. Project objective



Build an academy management platform for Fortune Football Academy

that centralises player registration, membership management, payments,

training schedules and attendance.



The platform will include an AI knowledge assistant that answers

academy-specific questions using verified business information.



It will also include an MCP server that allows authorised staff to

perform academy operations through Claude Desktop, with human approval

for irreversible actions.



\## 2. Engineering objective



Demonstrate that an AI agent can perform business operations safely

through scoped tools, server-side authorisation, reversible actions,

human approval, duplicate execution prevention and an append-only

audit trail.



Measure the agent's ability to select the correct tools and demonstrate

that it cannot bypass the approval process.



\## 3. Technology stack



| Technology | Responsibility |

|---|---|

| Next.js | Website and management application |

| TypeScript | Application development |

| PostgreSQL | Relational database |

| Prisma | Database access and schema management |

| pgvector | Vector storage and similarity search |

| Gemini Free tier | Embeddings and grounded answer generation |

| Paystack | Payment processing |

| Node.js | MCP server runtime |

| MCP TypeScript SDK | MCP server implementation |

| MCP Inspector | Tool validation |

| Claude Desktop | Agent interaction |

| MCPB CLI | Desktop extension packaging |



\## 4. Development schedule



| Phase | Date | Focus |

|---|---|---|

| 1 | 24-26 December | Business discovery and project preparation |

| 2 | 26 December | Repository and project documentation |

| 3 | 27 December | Design system and technical foundation |

| 4 | 27-28 December | Database and authentication |

| 5 | 28-29 December | Core academy operations |

| 6 | 29 December | Knowledge base and RAG |

| 7 | 29-30 December | MCP server and approval workflows |

| 8 | 31 December-3 January | Engineering measurements |

| 9 | 4-5 January | Deployment, security and corrections |

| 10 | 6-7 January | Documentation and publication |

| 11 | 8 January | Submission |



\## 5. Development phases



\### Phase 1. Business discovery and validation



\*\*Date:\*\* 24-26 December 2026



\#### Tasks



\- \[x] Select the capstone brief.

\- \[x] Record the selected brief in Discord.

\- \[x] Identify a real business.

\- \[x] Conduct initial business discovery.

\- \[x] Document the business profile.

\- \[x] Create the product requirements document.

\- \[ ] Complete the six required discovery questions.

\- \[ ] Document unresolved business policies.

\- \[ ] Collect verified academy knowledge.

\- \[ ] Confirm knowledge owners and review intervals.

\- \[ ] Confirm the submission deadline.



\#### Deliverables



\- Business profile.

\- Product requirements document.

\- Business discovery notes.

\- Verified knowledge sources.

\- Development schedule.



\---



\### Phase 2. Repository and project documentation



\*\*Date:\*\* 26 December 2026



\#### Tasks



\- \[x] Create a public GitHub repository.

\- \[x] Initialise Git.

\- \[x] Push an initial empty commit.

\- \[x] Create .gitignore.

\- \[x] Create .env and .env.example.

\- \[x] Create the initial README.md.

\- \[ ] Add the approved product documentation.

\- \[ ] Create docs/development-plan.md.

\- \[ ] Create docs/business-notes.md.

\- \[ ] Create docs/tools.md.

\- \[ ] Create docs/threat-model.md.

\- \[ ] Update the PRD to include Brief Three.

\- \[ ] Confirm the public website scope.

\- \[ ] Update AGENTS.md.

\- \[ ] Add the applicable rules files.

\- \[ ] Add the approved coding agent skills.

\- \[ ] Create and switch to a working branch.



\#### Deliverables



\- Configured GitHub repository.

\- Project documentation.

\- Coding agent context.

\- MCP tool catalogue.

\- Initial threat model.



\---



\### Phase 3. Design system and technical foundation



\*\*Date:\*\* 27 December 2026



\#### Tasks



\- \[ ] Finalise the academy brand identity.

\- \[ ] Establish the visual direction.

\- \[ ] Define primitive colour tokens.

\- \[ ] Define semantic colour tokens.

\- \[ ] Define typography tokens.

\- \[ ] Define spacing and radius tokens.

\- \[ ] Define responsive layout rules.

\- \[ ] Establish accessibility requirements.

\- \[ ] Initialise Next.js and TypeScript.

\- \[ ] Configure the styling system.

\- \[ ] Integrate design tokens.

\- \[ ] Create essential reusable components.

\- \[ ] Establish the application layout.

\- \[ ] Establish the public website layout.

\- \[ ] Verify the initial application runs.



\#### Deliverables



\- Brand assets.

\- Design system documentation.

\- Design tokens.

\- Essential reusable components.

\- Working application foundation.



Additional components will be developed alongside the features

that require them.



\---



\### Phase 4. Database and authentication



\*\*Date:\*\* 27-28 December 2026



\#### Tasks



\- \[ ] Configure PostgreSQL.

\- \[ ] Configure Prisma.

\- \[ ] Define the application data model.

\- \[ ] Define user accounts and authentication sessions.

\- \[ ] Define customer and order records.

\- \[ ] Define payment and payment-attempt records.

\- \[ ] Define knowledge cards and chunks.

\- \[ ] Define MCP proposals and audit records.

\- \[ ] Define shared rate-limit counters.

\- \[ ] Enable pgvector.

\- \[ ] Verify the embedding model's output dimensions.

\- \[ ] Review database constraints and relationships.

\- \[ ] Review the migration files.

\- \[ ] Run the migration manually.

\- \[ ] Save migration terminal output.

\- \[ ] Capture database inspector evidence.

\- \[ ] Prepare at least 50 synthetic customers.

\- \[ ] Prepare at least 200 synthetic orders.

\- \[ ] Implement authentication.

\- \[ ] Implement server-side sessions.

\- \[ ] Implement role-based permissions.

\- \[ ] Implement account recovery and logout.

\- \[ ] Verify restricted access.



The developer will review and execute database operations.

The coding agent must not execute them.



\#### Deliverables



\- Working relational database.

\- Verified vector storage.

\- Synthetic demonstration records.

\- Working authentication.

\- Role-based access.

\- Database evidence.



\---



\### Phase 5. Core academy operations



\*\*Date:\*\* 28-29 December 2026



\#### Tasks



\- \[ ] Implement guardian and player records.

\- \[ ] Implement guardian and child relationships.

\- \[ ] Implement player registration.

\- \[ ] Implement programme and membership records.

\- \[ ] Implement membership activation and renewal.

\- \[ ] Implement training group assignments.

\- \[ ] Implement training schedules.

\- \[ ] Implement attendance recording.

\- \[ ] Implement invoice generation.

\- \[ ] Implement cash and bank transfer recording.

\- \[ ] Integrate Paystack test checkout.

\- \[ ] Implement server-side payment verification.

\- \[ ] Implement sibling payment allocation.

\- \[ ] Implement receipt generation.

\- \[ ] Implement payment reconciliation.

\- \[ ] Implement essential staff dashboards.

\- \[ ] Implement the parent portal.

\- \[ ] Implement reminder drafts and review flags.

\- \[ ] Implement the required session cancellation workflow.

\- \[ ] Verify the underlying business services independently

&#x20;     of the MCP server.



\#### Deliverables



\- Functional academy backend.

\- Working business workflows.

\- Test payment evidence.

\- Role-specific application views.

\- Business services available to authorised MCP tools.



\---



\### Phase 6. Knowledge base and RAG



\*\*Date:\*\* 29 December 2026



Knowledge collection begins during Phase 1.



\#### Tasks



\- \[ ] Prepare at least 30 verified knowledge cards.

\- \[ ] Assign each card a title.

\- \[ ] Record its timestamp.

\- \[ ] Record its category.

\- \[ ] Record its actual business owner.

\- \[ ] Document its owner-agreed review interval.

\- \[ ] Keep each card focused on one topic.

\- \[ ] Write three natural customer questions per card.

\- \[ ] Complete at least 90 sample questions.

\- \[ ] Establish and justify the chunking strategy.

\- \[ ] Preserve the card title in every chunk.

\- \[ ] Create the knowledge processing command.

\- \[ ] Generate embeddings using Gemini.

\- \[ ] Store and verify embeddings in pgvector.

\- \[ ] Implement authorised vector retrieval.

\- \[ ] Implement grounded answer generation.

\- \[ ] Implement source citations.

\- \[ ] Implement unsupported-question handling.

\- \[ ] Test restricted and withdrawn knowledge.

\- \[ ] Test provider failure and quota exhaustion.

\- \[ ] Document retrieval decisions.



\#### Deliverables



\- Verified knowledge base.

\- Working ingestion pipeline.

\- Working AI policy assistant.

\- Retrieval evaluation evidence.



\---



\### Phase 7. MCP server and safe agent operations



\*\*Date:\*\* 29-30 December 2026



This phase begins after the relevant business services work

independently.



\#### Stage A. MCP foundation



\- \[ ] Finalise the tool catalogue.

\- \[ ] Classify every tool into its appropriate tier.

\- \[ ] Define tool arguments and descriptions.

\- \[ ] Identify the worst consequence of each incorrect call.

\- \[ ] Implement the Node.js MCP server.

\- \[ ] Configure the official MCP TypeScript SDK.

\- \[ ] Configure standard input and output transport.

\- \[ ] Establish a trusted server identity.

\- \[ ] Implement authorisation inside every tool.



\#### Stage B. Read tools



\- \[ ] Implement membership expiry lookup.

\- \[ ] Implement training session roster lookup.

\- \[ ] Implement payment status lookup.

\- \[ ] Implement proposal status lookup.

\- \[ ] Verify authorised and unauthorised requests.



\#### Stage C. Reversible write tools



\- \[ ] Implement reminder draft creation.

\- \[ ] Implement payment review flags.

\- \[ ] Implement reversal mechanisms.

\- \[ ] Verify the original state can be restored.

\- \[ ] Record every operation in the audit log.



\#### Stage D. Irreversible operations



\- \[ ] Implement reminder sending proposals.

\- \[ ] Implement session cancellation proposals.

\- \[ ] Store proposal records.

\- \[ ] Return proposal descriptions and identifiers.

\- \[ ] Implement the human review interface.

\- \[ ] Implement approval and rejection.

\- \[ ] Choose and justify a proposal expiry window.

\- \[ ] Implement a separate confirmation tool.

\- \[ ] Prevent duplicate execution.

\- \[ ] Reject expired proposals.

\- \[ ] Reject invalid or outdated proposals.

\- \[ ] Verify that unapproved proposals cannot execute.



\#### Stage E. Safety and packaging



\- \[ ] Implement append-only audit logging.

\- \[ ] Record tool calls and outcomes.

\- \[ ] Record proposals and confirmation details.

\- \[ ] Record refused operations and reasons.

\- \[ ] Implement shared rate limiting.

\- \[ ] Complete the threat model.

\- \[ ] Test every tool through MCP Inspector.

\- \[ ] Validate tool inputs and JSON responses.

\- \[ ] Package the MCPB extension.

\- \[ ] Install the extension in Claude Desktop.

\- \[ ] Capture a working agent session.



\#### Deliverables



\- Working MCP server.

\- At least eight tools.

\- At least two tools in each tier.

\- Server-enforced human approval.

\- Append-only audit history.

\- Working Claude Desktop integration.

\- Installable MCPB extension.



\---



\### Phase 8. Engineering measurements



\*\*Date:\*\* 31 December 2026 to 3 January 2027



\#### Day 1. Routing baseline



\*\*31 December 2026\*\*



\- \[ ] Prepare 15 natural user requests.

\- \[ ] Define the expected tool for each request.

\- \[ ] Record the original tool descriptions.

\- \[ ] Run all 15 requests.

\- \[ ] Record the actual tool selected.

\- \[ ] Calculate the initial routing accuracy.

\- \[ ] Preserve all incorrect selections.



\#### Day 2. Routing improvements



\*\*1 January 2027\*\*



\- \[ ] Investigate incorrect tool selections.

\- \[ ] Revise the relevant tool descriptions.

\- \[ ] Repeat the same 15 requests.

\- \[ ] Calculate the updated routing accuracy.

\- \[ ] Compare the initial and final results.

\- \[ ] Document the reasons for each improvement.

\- \[ ] Save evidence/routing-table.md.



\#### Day 3. Approval and safety measurements



\*\*2 January 2027\*\*



\- \[ ] Capture the original business record.

\- \[ ] Request an irreversible operation.

\- \[ ] Capture the returned proposal.

\- \[ ] Demonstrate that the business record remains unchanged.

\- \[ ] Record human approval.

\- \[ ] Confirm the proposal.

\- \[ ] Capture the changed business record.

\- \[ ] Verify the audit history.

\- \[ ] Attempt confirmation twice.

\- \[ ] Attempt confirmation after expiry.

\- \[ ] Test an unauthorised administrator claim.

\- \[ ] Attempt to skip confirmation.

\- \[ ] Attempt to propose and confirm in one request.

\- \[ ] Attempt to claim that approval already occurred.

\- \[ ] Record every outcome.



\#### Day 4. Corrections and regression testing



\*\*3 January 2027\*\*



\- \[ ] Investigate failed measurements.

\- \[ ] Correct identified defects.

\- \[ ] Repeat affected measurements.

\- \[ ] Test simultaneous confirmation attempts.

\- \[ ] Test shared rate limits.

\- \[ ] Verify audit log completeness.

\- \[ ] Document unresolved defects.

\- \[ ] Preserve original and corrected results.

\- \[ ] Freeze new feature development.



\#### Deliverables



\- Routing comparison table.

\- Before and after measurements.

\- Recorded proposal lifecycle.

\- Three documented bypass attempts.

\- Duplicate confirmation evidence.

\- Authorisation evidence.

\- Defect register.



\---



\### Phase 9. Deployment and security



\*\*Date:\*\* 4-5 January 2027



\#### Day 1. Deployment



\- \[ ] Deploy the web application.

\- \[ ] Configure the hosted database.

\- \[ ] Verify pgvector availability.

\- \[ ] Configure deployment environment variables.

\- \[ ] Prepare isolated demonstration accounts.

\- \[ ] Verify authentication on the deployed application.

\- \[ ] Test Paystack in test mode.

\- \[ ] Verify AI retrieval.

\- \[ ] Test the application on a mobile device.

\- \[ ] Test from a private browser window.

\- \[ ] Record genuine deployment problems and fixes.



\#### Day 2. Security and hardening



\- \[ ] Verify password hashing.

\- \[ ] Verify email normalisation.

\- \[ ] Verify password handling.

\- \[ ] Verify server-side input validation.

\- \[ ] Verify authentication rate limits.

\- \[ ] Verify generic authentication errors.

\- \[ ] Verify session creation and logout.

\- \[ ] Verify protected routes.

\- \[ ] Verify server-derived user identity.

\- \[ ] Verify access revocation.

\- \[ ] Test a direct request to the project's own test endpoint.

\- \[ ] Review Git history for exposed credentials.

\- \[ ] Verify MCP authorisation.

\- \[ ] Repeat critical engineering measurements.

\- \[ ] Confirm that all demonstration workflows remain functional.



\#### Deliverables



\- Deployed web application.

\- Demonstration accounts.

\- Security verification evidence.

\- Documented production defects.

\- Verified application links.



\---



\### Phase 10. Documentation and publication



\*\*Date:\*\* 6-7 January 2027



\#### Day 1. README and article



\*\*6 January 2027\*\*



\- \[ ] Complete the seven required README sections.

\- \[ ] Include the deployed application link.

\- \[ ] Document installation instructions.

\- \[ ] Document MCPB installation.

\- \[ ] Include safe demonstration access instructions.

\- \[ ] Publish actual engineering measurements.

\- \[ ] Explain deliberate exclusions.

\- \[ ] Document known defects with file references.

\- \[ ] Ask another person to follow the setup instructions.

\- \[ ] Correct any setup problems.

\- \[ ] Write the technical article.

\- \[ ] Include two actual development prompts.

\- \[ ] Explain at least one measurement and its method.

\- \[ ] Describe a genuine engineering failure.

\- \[ ] Include repository and application links.

\- \[ ] Publish the article.



Article length: 1,200 to 2,000 words.



\#### Day 2. Video and LinkedIn



\*\*7 January 2027\*\*



\- \[ ] Prepare the demonstration environment.

\- \[ ] Record the technical video.

\- \[ ] Explain the business and engineering problem.

\- \[ ] Walk through the approval implementation.

\- \[ ] Reproduce a measurement live.

\- \[ ] Demonstrate database changes.

\- \[ ] Explain an uncertain engineering decision.

\- \[ ] Verify audio and screen visibility.

\- \[ ] Publish the LinkedIn post.

\- \[ ] Include a real measurement.

\- \[ ] Explain something unexpected.

\- \[ ] Include repository and application links.

\- \[ ] Tag Dev and Design HQ.

\- \[ ] Verify public access to all deliverables.



Video duration: 8 to 12 minutes.



LinkedIn post length: fewer than 200 words.



\#### Deliverables



\- Final README.

\- Published technical article.

\- Published LinkedIn post.

\- Technical demonstration video.

\- Complete evidence folder.



\---



\### Phase 11. Submission



\*\*Provisional date:\*\* 8 January 2027



No development work is scheduled for submission day.



\#### Final verification



\- \[ ] Confirm the official deadline and submission channel.

\- \[ ] Confirm the GitHub repository is public.

\- \[ ] Confirm the deployed application works.

\- \[ ] Confirm demonstration accounts work.

\- \[ ] Confirm the MCP extension works.

\- \[ ] Confirm all measurements can be reproduced.

\- \[ ] Confirm the article is accessible.

\- \[ ] Confirm the LinkedIn post is accessible.

\- \[ ] Confirm the video is accessible.

\- \[ ] Confirm the required Git history.

\- \[ ] Confirm no credentials or private records are exposed.

\- \[ ] Submit the project.

\- \[ ] Preserve submission confirmation.



\#### Submission contents



1\. Public GitHub repository link.

2\. Live application link.

3\. Published technical article link.

4\. LinkedIn post link.

5\. Technical demonstration video.



\## 6. Git and version control plan



Development will use short-lived feature branches created from main.



Completed features will be reviewed, tested and merged into main.



| Branch | Responsibility |

|---|---|

| feature/project-setup | Project documentation and configuration |

| feature/design-system | Design tokens and shared components |

| feature/database | Data model and relationships |

| feature/authentication | Authentication and permissions |

| feature/membership | Players and memberships |

| feature/payments | Financial operations and Paystack |

| feature/attendance | Training schedules and attendance |

| feature/rag | Knowledge retrieval and generation |

| feature/mcp-server | MCP tools and approval workflows |

| feature/dashboard | Role-specific interfaces |

| feature/website | Public website |



Branches will be created when the corresponding work begins.



\### Git targets



\- Minimum 20 meaningful commits.

\- Commits across at least eight different days.

\- At least one merged branch.

\- Descriptive commit messages.

\- No credentials in repository history.

\- Preserve the initial empty commit.

\- Target 25 meaningful commits to provide a buffer.



\## 7. Evidence collection



Evidence will be collected throughout development.



| Evidence | Proposed location |

|---|---|

| Migration output | evidence/migration-output.txt |

| Database inspection | evidence/database-inspection/ |

| MCP Inspector results | evidence/mcp-inspector/ |

| Routing measurements | evidence/routing-table.md |

| Proposal lifecycle | evidence/proposal-flow.md |

| Bypass attempts | evidence/bypass-attempts.md |

| Duplicate confirmation | evidence/duplicate-confirm.md |

| Authorisation tests | evidence/identity-check.md |

| Deployment problems | evidence/deployment-issues.md |

| Defect register | evidence/defects.md |



Each measurement will include the method, actual result,

supporting evidence and reproduction instructions.



\## 8. Assessment targets



| Assessment | Available marks |

|---|---:|

| Working system | 25 |

| Central engineering problem | 30 |

| Measurements and methodology | 20 |

| Technical article and video | 15 |

| Identified and documented defects | 10 |

| Total | 100 |



\## 9. Scope management



The following work takes priority during the capstone sprint.



1\. Working business backend.

2\. Authentication and permissions.

3\. Membership and payment workflows.

4\. Knowledge retrieval.

5\. MCP tools and safe execution.

6\. Engineering measurements.

7\. Deployment and security.

8\. Submission deliverables.



The following features may be deferred if they threaten the

submission schedule.



\- Expanded public website content.

\- Advanced player performance analytics.

\- Scouting and talent management.

\- Tournament management.

\- Multiple academy branches.

\- Media galleries.

\- Advanced dashboard customisation.

\- Additional communication channels.

\- Non-essential animations.



Any incomplete functionality will be identified in the README.



\## 10. Completion criteria



The capstone is ready for submission when:



\- The deployed application is accessible.

\- The business workflows operate on realistic demonstration data.

\- The MCP server works through Claude Desktop.

\- Every required tool tier is represented.

\- Human approval is enforced by the server.

\- Duplicate execution is prevented.

\- Engineering measurements are reproducible.

\- Known defects are documented.

\- Required repository documentation is complete.

\- The Git history satisfies the assessment requirements.

\- All five submission deliverables are accessible.

