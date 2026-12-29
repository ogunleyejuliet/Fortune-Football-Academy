---
name: evaluate-mcp-routing
description: "Score Claude Desktop tool selection from supplied FFA runs after MCP descriptions, arguments, available tools or routing behaviour change."
---

1. Use Appendix A of `FFA_PRD_v4.1.md` to build the case index. Link each request ID to its expected tool and the corresponding tool description in each supplied catalogue. Follow `.agents/rules/mcp-rules.md`.

2. Match baseline and retest sessions by request ID. Compare request text, client settings, actor, available records and starting state. List changes beyond the intended experiment. Mark missing or noncomparable runs.

3. Read each trace in order. Capture the first tool selected and list subsequent calls separately. Distinguish a complete trace with no call from a missing trace. Check the selected arguments against the request. Follow `.agents/rules/api-rules.md`.

4. Compare the first selection with the case index. Record permission outcomes and execution results in separate columns. Pass unexpected effects to `trace-mcp-execution` with the request reference. Follow `.agents/rules/access-rules.md`.

5. Group misses by expected and observed tool. For each group, identify the words in the request that distinguish the intended action. Compare both descriptions. For a no-call case, inspect the intended description alone.

6. Propose one targeted description edit per supported confusion. Keep proposed wording separate from wording actually tested. Identify the cases that would reveal a regression. If retest evidence is missing, list the runs needed.

7. Apply the scoring method in section 14. Show counts, denominators and percentages for complete runs. Calculate the percentage-point change for comparable runs. List corrected, newly missed and persistently missed IDs. Keep incomplete comparisons labelled pending. Follow `.agents/rules/quality-rules.md`.

8. Assemble `evidence/routing-table.md` from the case rows, catalogue changes and score calculation. Include the method, evidence references and comparison limits. Place any harder requests in a separate table.
