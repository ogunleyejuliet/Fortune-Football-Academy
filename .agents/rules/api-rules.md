---
trigger: model_decision
description: "Use for web or MCP request contracts, JSON validation, status responses, retries and replay."
---

# Request and retry contracts

FFA_PRD_v4.2.md | Sections 6, 7, 10, 12, 15

1. Use section 10 for operations and section 6 for MCP signatures. Keep transport status codes out of model arguments.  
   **Why** The application and desktop adapter expose different interfaces.

2. Validate every input endpoint on the server. Reject unknown fields, missing arguments and ambiguous targets. Validate tool responses against their declared schemas.  
   **Why** Model output and browser forms can omit or invent fields.

3. Return a generic acknowledgement for a valid enquiry. Explain field errors without exposing account matches. Return a safe error, request reference and permitted next action on failure.  
   **Why** Account discovery can reveal a family relationship.

4. Scope each write key to the actor and operation. Compare the request contents on replay.  
   **Why** A reused key must identify the same intent.

5. For an identical completed request return the currently permitted result. Reject a changed payload under the same key or a stale write. Refresh the affected record before retrying.  
   **Why** Successful posting changes revisions. A lost response should not invalidate its own retry.

6. Match scans by site and event key. Compare the original immutable event fields. Reject a changed event under the same key.  
   **Why** A shift change must not create a second event or change the first.

7. Distinguish recorded, pending and unavailable scan outcomes. Use the same safe response for unknown and inaccessible references. Never infer a failed write from a missing response.  
   **Why** A saved refusal is a decision. An unavailable lookup is not.

8. Use Lagos calendar dates in YYYY-MM-DD format and include a UTC offset on instants. Require opaque string references. Reject reversed ranges.  
   **Why** A relative date or name alone can point to the wrong session.

9. Return structured MCP JSON with a request reference, result or safe error and permitted status. Keep diagnostics off protocol stdout.  
   **Why** Stray text can corrupt a desktop response.

10. Keep retry keys and expected revisions in trusted request metadata where section 6 omits them from model arguments.  
   **Why** The tool contract must not grow unapproved inputs to solve concurrency.

11. On timeout, query status under the original reference. Require a terminal result before offering another consequential submission.  
   **Why** The original operation may have committed before the connection failed.
