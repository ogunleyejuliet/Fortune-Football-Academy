---
trigger: model_decision
description: "Use for web or MCP request contracts, JSON validation, status responses, retries and replay."
---

# Request and retry contracts

FFA_PRD_v4.1.md | Sections 6, 7, 10, 12, 15

1. Use sections 6 and 10 for the current operation. Keep HTTP status codes on the application interface. Do not expose a human approval action as a tool.  
   **Why** An internal review endpoint is not a model capability.

2. Validate every input endpoint on the server. Reject unknown fields, missing arguments and ambiguous targets. Validate tool responses against their declared schemas.  
   **Why** Model output and browser forms can omit or invent fields.

3. For a valid enquiry return a generic 202. Use 422 for invalid form data and 429 for rate limits. Do not reveal existing family records.  
   **Why** A visitor must not learn who is already registered.

4. Scope each write key to the actor and operation. Compare the request contents on replay.  
   **Why** A reused key must identify the same intent.

5. For a completed matching request, return the currently permitted result without repeating work. Reject a reused key with changed contents or a new write with stale revisions using 409.  
   **Why** Successful posting changes revisions. A lost response should not invalidate its own retry.

6. Identify a scan by site and event key independently of the operator. Compare immutable event fields on replay. Reject a changed event with 409.  
   **Why** A shift change must not create a second event or change the first.

7. For scan lookup use 200 for a recorded decision, 202 for pending, generic 404 for unknown or inaccessible and 503 for unavailable verification. Never infer failure from a missing result.  
   **Why** A saved refusal is a decision. An unavailable lookup is not.

8. Retry transient database conflicts at most twice with the same request key. Then route the case to reconciliation.  
   **Why** Unbounded retries hide contention and leave staff waiting.

9. Use Lagos calendar dates in YYYY-MM-DD format and include a UTC offset on instants. Require opaque string references. Reject reversed ranges.  
   **Why** A relative date or name alone can point to the wrong session.

10. Return structured MCP JSON with a request reference, result or safe error and permitted status. Keep diagnostics off protocol stdout.  
   **Why** Stray text can corrupt a desktop response.

11. Keep retry keys and expected revisions in trusted request metadata where section 6 omits them from model arguments.  
   **Why** The tool contract must not grow unapproved inputs to solve concurrency.
