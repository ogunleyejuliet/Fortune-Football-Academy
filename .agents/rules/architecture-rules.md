---
trigger: model_decision
description: "Use for service ownership, the desktop adapter, public caching, rollout switches, workers or connection limits."
---

# Application boundaries

FFA_PRD_v4.2.md | Sections 5, 8, 9, 10, 15, 17 and 18

1. Keep one Next.js application for public, guardian and staff routes. Run the worker from the same codebase. Use a separate local Node adapter for Claude Desktop.  
   **Why** The local client and hosted application serve different entry points.

2. Route web actions, worker commands and MCP calls through the same server domain services. Never implement a second set of business decisions in the adapter.  
   **Why** Changing the entry point must not change the business outcome.

3. Keep Prisma and database credentials on the backend. Claude Desktop talks to the local adapter over stdio. The adapter calls authenticated FFA endpoints over HTTPS.  
   **Why** A desktop installation must not bypass server controls.

4. Let admissions own placement, finance own posting and attendance own visits. Coordinate changes through those services in a single operation.  
   **Why** One sibling payment can affect several records without bypassing their owners.

5. Keep operational and vector data in one database. Do not add a separate search cluster, ledger service or paid queue.  
   **Why** The approved design limits operating cost and avoids competing sources of truth.

6. Keep combined web and worker pool limits below the approved database limit. Reserve the agreed space for administration. Ask for the budget if absent.  
   **Why** A worker burst must not exhaust the connections needed for recovery.

7. Use section 5 and section 18 to release each producer with its recipient queue, authorised detail and return path. Disable unavailable operations at each entry point.  
   **Why** A visible link or worker can otherwise trigger unfinished work.

8. For supervised cutover bind writes and jobs to the original workflow epoch. Lock the control row. Reject paused or stale writes with 409. Reconcile outstanding work before an authorised restart.  
   **Why** A delayed request can outlive the release that created it.

9. Cache only published public revisions. On withdrawal or expiry remove affected page, listing, metadata and cached results, including direct links.  
   **Why** A hidden navigation link can still leave an old rate accessible.

10. Separate synthetic demonstrations, public publishing and live operations. Gate live workflows on the applicable section 17 evidence.  
   **Why** A working demonstration grants no authority to process real records.

11. Use App Router, strict TypeScript and server rendering for protected requests. Limit client code to interaction such as form state and scanning.  
   **Why** Protected decisions need a trusted server boundary.
