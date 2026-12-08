'use strict';

const sprintTwoGuides = {
  D12: {
    problem: 'A ranked recommendation needs a reviewable plan before it can be applied. Its target, source and versions must stay tied to the approval.',
    example: 'Take the supported Jammy finding and open its package plan, then change the observed version and check that the old approval is invalidated.',
    enough: 'ERA has one ranked action with a reviewable version-bound plan. Unknown and incompatible cases remain visible without an eligible plan.',
    start: 'Reuse the real D12 queue and reviewed D14 fix record.',
    decision: 'Freeze the plan with the target, inventory and advisory revisions. Recheck these at execution.',
    improvement: ['Compare frozen scores before and after asset-criticality weighting.', 'A business-critical device may need a different review order.', 'Show rank movement for the same rows, explain each change and check that applicability decisions still match the original findings.'],
    artifacts: ['Ranked grouped action output', 'Version-bound Patch Plan payload']
  },
  D13: {
    problem: 'A revised advisory can make a current finding or explanation stale. The analyst needs to see what changed and which evidence caused it.',
    example: 'Replay the saved rsync advisory update and compare the history with one unrelated finding.',
    enough: 'The pinned ERA build displays the persisted before and after state. Replaying the same event keeps one event record and the history survives restart.',
    start: 'Find the integration commit and migration, then run the saved Jammy replay through the app database.',
    decision: 'Keep a stable event identity and expose evidence revisions and stale explanations to P10.',
    improvement: ['Add an ordered replay with two distinct revisions.', 'The analyst should be able to follow a second change after the first is accepted.', 'Check the version sequence and retention of the original evidence in each transition.'],
    artifacts: ['D13 replay input', 'finding history response', 'demo database smoke-check results']
  },
  D15: {
    problem: 'An incorrect version or release verdict changes what enters the action queue. Check the exact matcher and cases used in the prototype.',
    example: 'Use one reviewed case each for Affected, Not Affected and Unknown. Check the browser verdicts and their action eligibility.',
    enough: 'A teammate can rerun the importable smoke cases and trace the result to a vendor source or a concrete evidence gap.',
    start: 'Pick the narrow Jammy cases from the existing D15 materials and ask another teammate to review the expected labels.',
    decision: 'Treat an unresolved evidence conflict as Unknown and verify what the application actually displays.',
    improvement: ['Tabulate errors by evidence condition.', 'Version and release ambiguity can hide in an aggregate score.', 'Report support counts and disagreements for each condition before extending the dataset.'],
    artifacts: ['reviewed smoke inputs', 'applicability-check results']
  },
  C16: {
    problem: 'The prototype has to tie discovery, inventory and a real remedial result to the same asset through a repeatable browser flow.',
    example: 'Run one complete approved Jammy case. Verify that the app shows separate before and after inventory and health evidence.',
    enough: 'A teammate can repeat the walkthrough on reset Lab state or inspect the retained evidence, and can show which steps actually ran.',
    start: 'Pin the integration revision and confirm scope, access, recovery and health checks before the pilot.',
    decision: 'Mark any blocked prerequisite at its stage. Verify a fix from independently collected evidence and reassessment.',
    improvement: ['Run the walkthrough with a second teammate as operator.', 'A rehearsal tests whether the evidence and steps are understandable outside the owner’s setup.', 'Compare completion time and record the first step where a replay or evidence pointer was ambiguous.'],
    artifacts: ['Tested browser URL and build', 'Linked before and after evidence', 'Per-step acceptance result']
  },
  D03: {
    problem: 'Inventory matching and the findings UI need actual normalized advisory records and stable evidence references they can join.',
    example: 'Pick a finding from the approved Jammy inventory and follow its record ID to the imported advisory revision.',
    enough: 'C24 and P10 consume the real starter records and a teammate can repeat the import with the same canonical identities.',
    start: 'Take a small Jammy subset from the existing ingestion flow and check source revisions with Shams.',
    decision: 'Preserve source references and timestamps. Keep uncertain or unavailable fields explicit.',
    improvement: ['Generate a manifest difference across snapshots.', 'Reviewers can see additions and changed records promptly.', 'Compare it with a manual review on a small batch including duplicates and revisions.'],
    artifacts: ['Jammy advisory import bundle', 'import or replay command', 'source manifest']
  },
  D11: {
    problem: 'Dated threat signals provide context when present. Missing values should stay explicit and the app queue should keep running.',
    example: 'Run one CVE with an available dated signal and one with missing coverage through the shared output shape.',
    enough: 'The consumer can trace the available result and the D12 queue runs with incomplete enrichment.',
    start: 'Use existing source adapters and the canonical IDs from D03.',
    decision: 'Keep capture dates and source versions tied to each signal. Treat enrichment as parallel work.',
    improvement: ['Plot coverage by year before reporting benchmark comparisons.', 'Sparse historical coverage can distort a headline comparison.', 'Compare cohort size and observed positives for the full and covered subsets.'],
    artifacts: ['D11 signal export', 'source manifest revision']
  },
  D14: {
    problem: 'A credible patch requires the vendor-fixed version for the correct Ubuntu release and an actual outcome from the approved Lab VM.',
    example: 'Use the same Jammy asset and fix shown in the finding. Confirm source version, execute one approved package plan and hand the result to verification.',
    enough: 'The approved lab runner emits a result bound to the plan. A withheld fix and a blocked preflight remain distinguishable from a completed install.',
    start: 'Start with one reviewed Ubuntu advisory, the lab snapshot and the versioned D12 plan.',
    decision: 'Use the approved package source and keep independent verification in C24.',
    improvement: ['Add a documented cross-release comparison.', 'It exposes false merges based on similar package names.', 'Compare the selected fixes for both releases and check the grouping key preserves both records.'],
    artifacts: ['Vendor fix record and reviewed excerpt', 'Approved pilot outcome and plan ID']
  },
  D19: {
    problem: 'Fields revised after publication or knowledge of eventual exploitation can leak the outcome. A high score under leakage is a poor estimate of deployment value.',
    example: 'Take one CVE whose enriched field arrived after its cutoff. Keep the field missing in the publication-time row and show the separate evidence for its label window.',
    enough: 'One row per CVE, recorded feature availability, disjoint chronological splits and a sealed final set checked for label maturity.',
    start: 'Hand-audit a few rows across the cutoff using timestamps from D03 and D11.',
    decision: 'Set late enrichment, missing fields and immature labels explicitly before fitting transforms.',
    improvement: ['Compare feature coverage under stricter cutoff rules.', 'The team can see the trade-off between valid rows and useful data.', 'Report eligible rows and per-field coverage for both policies before training.'],
    artifacts: ['feature-table.parquet', 'data-dictionary.md', 'split-manifest.json', 'leakage-audit.ipynb']
  },
  D20: {
    problem: 'The team needs a final performance estimate from unseen data and a fair EPSS comparison with the same eligible IDs.',
    example: 'Track the ten-percent shortlist and confusion matrix on the sealed cohort. Rerun all methods on the EPSS-covered subset, and report the number of rows excluded from that comparison.',
    enough: 'Each table is tied to the frozen split, cutoff, threshold and model revision. The team can explain errors, temporal drift and the review-budget assumption.',
    start: 'Create a dry-run scorecard on known-answer rows while keeping the final labels sealed.',
    decision: 'Agree how to calculate uncertainty, annual support and the business-cost measure before reporting results.',
    improvement: ['Add confidence intervals across cohorts where support permits.', 'Small cohorts can produce unstable headline values.', 'Show denominators and compare interval width across years.'],
    artifacts: ['holdout-scorecard.csv', 'error-analysis.md', 'course-report.pdf', 'defense-runbook.md']
  },
  D21: {
    problem: 'A limit of three package actions is different from reviewing three CVEs. Grouping may cover more findings under the same maintenance capacity.',
    example: 'Compare the same patch action budget on one queue using separate CVE rows and another using verified groups. Count covered, deferred and blocked findings once each.',
    enough: 'One optional chart or table with the same input cohort, action capacity, assumptions and reproducible counts.',
    start: 'Agree the budget unit and eligible grouping with Mahrous before counting coverage.',
    decision: 'Define how blocked items and shared fixes affect the budget without making lab coverage a KEV metric.',
    improvement: ['Repeat at three budget sizes.', 'The benefit of grouping may change as the review window expands.', 'Hold input and queue policy constant and plot coverage across budgets.'],
    artifacts: ['budget-comparison.csv', 'budget-impact-chart.png']
  },
  C24: {
    problem: 'Show first-seen network evidence separately from authenticated package evidence. A network observation can create an asset record even before access to the endpoint is available.',
    example: 'Import an approved lab DHCP or controller export, then collect installed packages on the enrolled Jammy VM. Keep an unenrolled device in Inventory pending.',
    enough: 'One real discovery record reaches ERA and one enrolled VM produces trusted package inventory. After Apply, a separate run records the actual package version and service health.',
    start: 'Agree with Omar on the existing asset and run response. Use the approved lab network source and the C05 connector already in the project.',
    decision: 'Capture source and time for each observation, preserve identity across repeated observations and label failed or stale coverage explicitly.',
    improvement: ['Measure duration by phase over repeated saved runs.', 'The team can identify the slowest step before changing architecture.', 'Record stage timings under the same input and environment across runs.'],
    artifacts: ['Network source and job result', 'Asset and inventory response', 'Independent verification evidence']
  },
  A18: {
    problem: 'Three models are comparable only when they see the same eligible predictors, chronological folds and business threshold policy.',
    example: 'Run logistic regression, random forest and gradient boosting under the same temporal evaluation contract. Compare their priority lists and trace one selected SHAP explanation to the scored feature row.',
    enough: 'Three reproducible pipeline results, a frozen threshold and model version, scored rows with a schema Omar can load, and documented errors or inconclusive gains.',
    start: 'Use a labelled development split to validate the inference schema and baseline before fitting the real candidates.',
    decision: 'Choose fit and tuning boundaries before opening the holdout, including where text vectorization occurs.',
    improvement: ['Measure the incremental effect of TF-IDF where supported.', 'Text features may add cost with little top-of-queue gain.', 'Compare against the tabular candidate on identical temporal folds.'],
    artifacts: ['model-comparison.ipynb', 'model-card.md', 'scored-cves.parquet', 'inference-schema.json']
  },
  A19: {
    problem: 'An agent can produce plausible advisory fields that are absent from the source. The deterministic script and the agent should be judged against the same reviewed metadata.',
    example: 'Present both extractors with identical cached advisory bytes where a date is absent. Check whether each method records the field as missing and can cite the remaining fields.',
    enough: 'A field-level comparison with reviewed source spans, unsupported fields, timing, cost and a documented choice.',
    start: 'Freeze the field schema and a small sample with an irregular format and a missing field.',
    decision: 'Agree how to score unsupported values and whether any improvement warrants added latency and variance.',
    improvement: ['Repeat the comparison on a second public advisory format.', 'The first format may favor a single extractor.', 'Keep the field schema and scoring criteria unchanged and report results by source.'],
    artifacts: ['advisory-sample-manifest.json', 'field-comparison.csv', 'extractor-decision.md']
  },
  P10: {
    problem: 'The browser needs a single trace from the network source to the patch verification evidence. Each stage must show its own status.',
    example: 'Start an approved discovery job, follow the lab VM into Assets, open its finding and compare Applied with Verified.',
    enough: 'Discovery, Assets and Patch Plan are reachable in the actual ERA app. The same asset ID connects runs and evidence, and missing inventory or approval is visible.',
    start: 'Build on P06 and the existing Assets integration. Wire one live observation first, then reuse the finding screen and runner boundary.',
    decision: 'Keep browser orchestration on the API and existing job boundary. Use explicit states for discovered, inventoried, awaiting approval, Applied and Verified.',
    improvement: ['Add a same-cohort rank-change view.', 'Analysts can see material movement without comparing unrelated lists.', 'Ask a teammate to identify a changed item and explain it with and without the view.'],
    artifacts: ['Runnable ERA browser build', 'Asset and Patch Plan views', 'Verification status tied to evidence']
  },
  A11: {
    problem: 'A confident answer can overstate what the available evidence supports.',
    example: 'Ask one supported question and one question with a missing release or package version.',
    enough: 'The ERA UI shows the actual citation and a specific evidence request through the existing AI contract.',
    start: 'Exercise the existing A09 handler on one reviewed and one incomplete input.',
    decision: 'Validate the evidence revision and surface the exact missing field in chat and the brief.',
    improvement: ['Compare two sizes of citation spans.', 'A shorter passage can make evidence faster to verify.', 'Have reviewers score citation correctness and time to verify across the same questions.'],
    artifacts: ['Verified cited-answer response', 'Missing-evidence response']
  },
  A13: {
    problem: 'A reviewer needs a concise explanation of the selected finding, its operational impact and the next evidence check. Every generated claim should stay grounded in the finding.',
    example: 'Open one assessed Jammy finding and generate a brief in ERA. Repeat with one incomplete finding and check how the brief handles the missing field.',
    enough: 'A teammate can click Generate Finding Brief and see a real response, impact, next review step and available sources, with a clear gap when needed.',
    start: 'Reuse the already working chat retrieval and model runtime on the same P10 finding ID.',
    decision: 'Choose the smallest stable output that supports review. Keep the AI action read-only.',
    improvement: ['Add a stale-brief state when the finding evidence changes.', 'The analyst can see when a saved brief needs a fresh read.', 'Replay one evidence revision and check that the old brief is labelled before regeneration.'],
    artifacts: ['Callable brief generator', 'Brief response for two real finding states', 'Working P10/A10 interaction']
  }
};

const sprintTwoResearch = {
  Mahrous: [
    ['D12', 'Which queue should the analyst trust for which decision?', 'Compare CVSS order, observed exploitation and asset policy on the same reviewed cases.', 'Record when to use each queue and the rounding and tie rules. Share them with Shams and Omar.', 'Before the first ranked finding in P10'],
    ['D13', 'What evidence proves a reassessment is fresh?', 'Review the event and finding revision IDs with Omar and confirm the duplicate-event and database checks.', 'Run the duplicate event and inspect history after restart on the demo database.', 'Before C16 rehearsal'],
    ['D15', 'Which disagreements would change the triage decision?', 'Review the cases with Amr and Shams and trace disputes to vendor or inventory evidence.', 'Agree which cases qualify for the demo and which remain pending.', 'Before the demo evidence freeze']
  ],
  Shams: [
    ['D19', 'Which features were available at the prediction cutoff?', 'Check a late-edited record and an immature label with Amr and Mahrous.', 'Apply the field-level rule in the dataset build and verify one missing value.', 'Before release of the frozen splits'],
    ['C24', 'What proves identity, installed versions and a verified fix?', 'Compare a network observation, one authenticated inventory and a fresh post-patch collection with Omar.', 'Agree the asset ID and source fields, Inventory pending state and the independent verification check.', 'Before runtime integration']
  ],
  Omar: [
    ['A18', 'When does the model add value over the rule?', 'Review ranking gains, unstable cohorts and score coverage with Shams.', 'Record the selection rule and a fallback decision for inconclusive results.', 'Before locking the model'],
    ['P10', 'What can the analyst infer from each asset and patch state?', 'Review discovery and inventory evidence with Shams, then check the plan and runner results with Mahrous and Amr.', 'Agree labels for Inventory pending, awaiting approval, Applied and Verified.', 'Before the walkthrough']
  ],
  Hams: [
    ['A11', 'Which citation is enough to support a fix?', 'Review the release, evidence freshness and a withheld case with Amr.', 'Record the minimum citation and abstention rules for the response contract.', 'Before A10 integration'],
    ['A04', 'Can the classifier return the two fields Omar needs?', 'Call the existing model or baseline on a reviewed description and on sparse text.', 'Share the real response and expected fallback with Omar.', 'Before wiring the finding UI'],
    ['A13', 'What makes the generated brief useful in review?', 'Review one grounded brief and one incomplete case in the same finding view with Omar and Mahrous.', 'Ship a short summary, impact and next review step with visible sources or an evidence gap.', 'Before C16 rehearsal']
  ],
  Amr: [
    ['D03', 'Which source revisions can the team reproduce?', 'Review source dates, usage terms, external references and hashes with Shams.', 'Record the usable handoff boundary and sources requiring re-download.', 'Before the first dataset handoff'],
    ['D14', 'When can two findings share one vendor fix?', 'Review one shared and one incompatible candidate with Mahrous and Hams.', 'Publish the accepted grouping key and the exact reason for withholding uncertain cases.', 'Before the graph and assistant demos']
  ]
};
