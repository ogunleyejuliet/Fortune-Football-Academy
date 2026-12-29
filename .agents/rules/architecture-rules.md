---
trigger: model_decision
description: "Use for service ownership, the desktop adapter, public caching, rollout switches, workers or connection limits."
---

# Application boundaries

FFA_PRD_v4.1.md | Sections 5, 8, 9, 10, 15, 17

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

7. Enforce section 5 across screens, tools, APIs, imports, jobs and reports. Select a signed version for each required decision by scope and date. Hold only the affected operation when evidence conflicts or is missing.  
   **Why** A public page or enabled menu cannot authorise a live workflow.

8. Bind each command and job to its original writer version. Lock the workflow control during a write. Reject paused or stale work without effects. Reconcile pending work before authorised restart.  
   **Why** A delayed request can outlive the release that created it.

9. Cache only published public revisions. On withdrawal or expiry remove affected page, listing, metadata and cached results, including direct links.  
   **Why** A hidden navigation link can still leave an old rate accessible.

10. Separate the demo, public publication and live pilot controls. Keep staff MCP and public intake disabled in the restricted pilot.  
   **Why** A successful demonstration cannot extend the pilot allowlist.
