---
name: evaluate-knowledge-changes
description: "Map affected FFA passages, evaluation cases and published content when a knowledge source changes or leaves circulation."
---

1. Identify the source ID, change date and versions in the supplied change set. Mark the previous side absent for an addition and the new side absent for a withdrawal.

2. Align sections by stable ID, then by heading and text. Mark moves, splits, merges, additions and removals. Quote the smallest changed phrase that explains each change in meaning.

3. Compare owner, review deadline, review interval, approval, audience and effective dates even where the text matches. Record which audiences and dates gain or lose coverage. Follow `.agents/rules/access-rules.md`.

4. Join each section to the supplied passage inventory. Record old and replacement passage IDs. Mark missing or ambiguous links separately. Follow `.agents/rules/data-rules.md`.

5. Find cases that cite those IDs. Search remaining case descriptions for the changed terms. Separate confirmed matches from possible matches. Identify which expected answers, citations or referrals need review. Follow `.agents/rules/ai-rules.md`.

6. Trace references in the supplied website and document inventory. Group W03 programme sections, W06 FAQs, K01 source previews, direct links and operational guides by section. Compare published and cached versions against the proposed version. Flag stale links and withdrawn content still visible. Follow `.agents/rules/architecture-rules.md`. Follow `.agents/rules/ui-rules.md`.

7. Return an impact table by source section and surface. Include passage IDs, case IDs, evidence locations, proposed changes and conflicts. For each withdrawn section list any cached answer, direct URL or search result that still exposes it. Separate missing inventories from confirmed removals. Pass the affected cases and version pairs to `evaluate-retrieval`. Follow `.agents/rules/quality-rules.md`.
