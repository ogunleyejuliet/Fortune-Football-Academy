---
name: evaluate-retrieval
description: "Compare supplied FFA guardian assistant runs after a change to documents, retrieval settings, embeddings or answer generation."
---

1. Build a case list from the evaluation set and any supplied impact table. Record each case ID, audience, expected outcome and accepted passages by version for each run. Follow `.agents/rules/ai-rules.md`.

2. Compare the two run manifests. List changes to documents, embedding settings, ranking, prompt and generation settings separately. Identify the change under study.

3. Pair outputs by case ID, audience and scenario. Set aside unmatched runs, unexplained setup differences and changed expectations. Report those cases separately against their own expected results.

4. Trace passage IDs through the eligible set, ranked results and input sent to Gemini. Record the first accepted rank or absence for answer cases. Use J12 in `docs/design/user-flows.md` to check for restricted, withdrawn or overdue passages at each stage, even when the final answer refers the guardian to staff. Mark missing traces unknown. Follow `.agents/rules/access-rules.md`.

5. Match each answer claim to its cited section and version. For referral cases, match the displayed link, actual destination and observed submission event to the expected J12 path. Identify the first event that created a support case, if any. Compare any supplied before and after records for unexpected effects.

6. Locate the first observed difference in source availability, filtering, ranking, provider response, generation or citation. Compare missing citations, expired source previews and failed redaction separately. Distinguish provider errors from empty results. Follow `.agents/rules/integration-rules.md`.

7. Report retrieval hits, supported answers, correct referrals and exposure findings separately by audience. Show the numerator and eligible denominator for each measure. List unknowns and exclusions. For each measure, group paired cases by improvement, regression or no change. Recommend the next comparison with one variable changed. Follow `.agents/rules/quality-rules.md`.
