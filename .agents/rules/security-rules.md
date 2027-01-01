---
trigger: always_on
description: "Protect accounts, credentials, sessions, demo data and private records in every session."
---

# Identity and private information

FFA_PRD_v4.2.md | Sections 3, 4, 10 to 12 and 17 plus Appendix B

1. Verify the invited email and single-use setup authority. Separate payment from identity verification. Require staff authenticator MFA. Recovery cannot add a duty or guardian link.  
   **Why** Possession of an old invitation must not restore access.

2. Invalidate revoked accounts, duties and guardian links on the next request, including retries and downloads.  
   **Why** An old session can outlive its permissions.

3. Keep protected responses out of shared caches and persistent browser storage. Clear views on logout or account change. Discard responses from a previous login. Reauthorise before restoring a page.  
   **Why** A second family can use the same device.

4. Keep service secrets on the server. Protect the adapter's scoped credential locally. Exclude credentials from arguments, outputs, logs, extension packages and Git. Keep card tokens and unnecessary personal details out of logs.  
   **Why** A published package or recording can expose access long after a demonstration.

5. Rate-limit public enquiries, activation, login, recovery and repeated invalid scans. Use generic authentication and account lookup errors.  
   **Why** Detailed errors can reveal registered identities.

6. Check upload type, size and required columns. Reject executable content. Never run imported spreadsheet formulas. Neutralise formula-like export values.  
   **Why** Staff may open files in software that executes formulas.

7. On suspected cross-family disclosure, suspend affected access or delivery. Preserve evidence and alert the designated lead.  
   **Why** Continuing the workflow can expose more records.

8. Verify the requester before release, correction or deletion. Apply D08 and D23. Escalate unresolved requests.  
   **Why** A request alone does not authorise removal of retained evidence.

9. Use Argon2id or bcrypt. Lowercase email on activation, login and reset. Trim passwords consistently and preserve case.  
   **Why** Different input handling can lock out the same user.

10. Use protected route middleware and server-side sessions. Issue a fresh token at sign-in. Delete the session on logout. Derive web identity from the session.  
   **Why** A form or an old browser token cannot establish current authority.

11. Bind the adapter's startup credential to one revocable staff identity on the backend. Reject attempts to replace it through prompts or arguments.  
   **Why** Text supplied by a model cannot authenticate a caller.

12. Keep actual family records out of model inputs, demo screens, recordings and public evidence. Never give reviewer demo accounts access to live systems.  
   **Why** Reviewers may share public credentials and recordings.

13. Keep tracker, payer, activation and recovery authority separate. Apply purpose, expiry and revocation on every use. Never infer identity from a reference. Route expired trackers to verified assistance without self-reissue.  
   **Why** An email link can be forwarded.

14. Use J03 for activation reissue, email reset and lost authenticator recovery. Require independent staff verification or a valid single-use recovery code. Log assisted decisions and notify a verified channel.  
   **Why** A recovery request must not bypass identity checks.

15. Use encrypted transport and protected storage and backups. Restrict medical, emergency and collection evidence to approved duties and procedures. Never infer consent from profile completion.  
   **Why** Child safety information requires separate protection.
