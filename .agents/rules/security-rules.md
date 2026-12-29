---
trigger: always_on
description: "Protect accounts, credentials, sessions, demo data and private records in every session."
---

# Identity and private information

FFA_PRD_v4.1.md | Sections 3, 10, 11, 12 and Appendix B

1. Verify the invited address and active grant. Reject expired and used invitations. Require staff multi-factor authentication. Recovery cannot add a guardian link.  
   **Why** Possession of an old invitation must not restore access.

2. Invalidate revoked accounts, duties and guardian links on the next request, including retries and downloads.  
   **Why** An old session can outlive its permissions.

3. Keep protected responses out of shared caches and persistent browser storage. Clear views on logout or account change. Discard responses from a previous login. Reauthorise before restoring a page.  
   **Why** A second family can use the same device.

4. Keep service secrets on the server. Protect the adapter's scoped credential locally. Exclude credentials from arguments, outputs, logs, extension packages and Git. Keep card tokens and unnecessary personal details out of logs.  
   **Why** A published package or recording can expose access long after a demonstration.

5. Rate-limit public submissions, signup, login, password reset and repeated invalid scans. Use generic authentication and account lookup errors.  
   **Why** Detailed errors can reveal registered identities.

6. Check upload type, size and required columns. Reject executable content. Never run imported spreadsheet formulas. Neutralise formula-like export values.  
   **Why** Staff may open files in software that executes formulas.

7. On suspected cross-family disclosure, suspend affected access or delivery. Preserve evidence and alert the designated lead.  
   **Why** Continuing the workflow can expose more records.

8. Verify the requester before releasing, correcting or deleting information. Follow D08 retention decisions and escalate unresolved requests.  
   **Why** A request alone does not authorise removal of retained evidence.

9. Use Argon2id or bcrypt. Lowercase email on signup, login and reset. Trim passwords consistently and preserve their case.  
   **Why** Different input handling can lock out the same user.

10. Use protected route middleware and server-side sessions. Issue a fresh token at sign-in. Delete the session on logout. Derive web identity from the session.  
   **Why** A form or an old browser token cannot establish current authority.

11. Bind the adapter's startup credential to one revocable staff identity on the backend. Reject attempts to replace it through prompts or arguments.  
   **Why** Text supplied by a model cannot authenticate a caller.

12. Keep actual family records out of model inputs, demo screens, recordings and public evidence. Never give reviewer demo accounts access to live systems.  
   **Why** Reviewers may share public credentials and recordings.
