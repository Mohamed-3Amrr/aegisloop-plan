'use strict';

const sprintTwoGuides = {
  D12: {
    problem: 'An analyst needs to know which fix to review first and why several findings can share it. The queue must preserve the source and verdict for each finding.',
    example: 'Inspect an approved Jammy finding pair with a common fix. A candidate with missing version evidence should remain in review.',
    enough: 'P10 loads and displays the deterministic queue and grouped actions. One real action opens all member findings and their sources.',
    start: 'Run D12 on the saved Jammy assessment and inspect one grouped action with Amr.',
    decision: 'Use release, source package and verified fix as the grouping keys. Use stable ties and keep the course comparison compatible with the baseline.',
    improvement: ['Compare frozen scores before and after asset-criticality weighting.', 'A business-critical device may need a different review order.', 'Show rank movement for the same rows, explain each change and check that applicability decisions still match the original findings.'],
    artifacts: ['D12 response fixture', 'grouped-actions.json', 'ranking smoke-check results']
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
    problem: 'A teammate needs a working app, compatible input and a repeatable way to inspect the same chain of evidence.',
    example: 'Launch the app in a fresh browser session, import the approved Jammy evidence, open a ranked action, inspect the rsync replay and use both AI features.',
    enough: 'A second teammate uses the provided URL and drives the walkthrough after restart. Record each step that works and any integration still pending.',
    start: 'Pin the application build and test the URL with the demo host, database and local AI service.',
    decision: 'Use approved captured inventory if a fresh VM run is unavailable and report the original capture date.',
    improvement: ['Run the walkthrough with a second teammate as operator.', 'A rehearsal tests whether the evidence and steps are understandable outside the owner’s setup.', 'Compare completion time and record the first step where a replay or evidence pointer was ambiguous.'],
    artifacts: ['Pinned build revision', 'tested browser URL and startup command', 'Jammy input and pass or pending results']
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
    problem: 'A package action is credible when its eligible release and fixed version resolve to the exact source used in the assessment.',
    example: 'Use one compatible Jammy fix and one candidate withheld due to an unresolved release or version.',
    enough: 'D12 loads the fix records. A reviewer can open their exact vendor evidence from the P10 finding, and A09 uses the reviewed excerpt.',
    start: 'Select a small reviewed subset from the same Jammy assessment as C24.',
    decision: 'Include release, source package, fixed version and evidence revision. Preserve the reason when a fix is withheld.',
    improvement: ['Add a documented cross-release comparison.', 'It exposes false merges based on similar package names.', 'Compare the selected fixes for both releases and check the grouping key preserves both records.'],
    artifacts: ['Normalized Jammy fix records', 'vendor links and excerpts']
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
    problem: 'The UI needs actual findings and run status on every assessment, including what happened when an input fails.',
    example: 'Run the approved inventory and submit one invalid input. Observe both outcomes in P10.',
    enough: 'The run command or job returns real findings, the input digest and run status. A failed job preserves access to the previous completed result.',
    start: 'Start from the existing approved read-only inventory or captured Jammy export.',
    decision: 'Distinguish capture time from assessment time and make the run and evidence revisions visible.',
    improvement: ['Measure duration by phase over repeated saved runs.', 'The team can identify the slowest step before changing architecture.', 'Record stage timings under the same input and environment across runs.'],
    artifacts: ['Executable runtime entry point', 'Jammy run manifest', 'findings and failure responses']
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
    problem: 'The operator needs one app screen that connects inventory, findings, priorities and evidence.',
    example: 'Import the approved Jammy bundle, open one real finding, follow the vendor source and inspect the saved reassessment history.',
    enough: 'ERA calls the application APIs and renders real outcomes. A teammate can start it from the pinned revision and test the URL. The D12 queue remains usable while course scores are pending.',
    start: 'Get the current API and UI running, then put one real imported finding on screen.',
    decision: 'Make Unknown, invalid input and unavailable services explicit in the UI. Integrate AI through A10.',
    improvement: ['Add a same-cohort rank-change view.', 'Analysts can see material movement without comparing unrelated lists.', 'Ask a teammate to identify a changed item and explain it with and without the view.'],
    artifacts: ['Pinned API and frontend build', 'tested browser URL', 'approved upload and UI smoke checks']
  },
  A11: {
    problem: 'A fluent answer can propose a fix when the evidence does not support it. The analyst needs a precise source or a specific request for evidence.',
    example: 'Ask about a supported Jammy fix and then ask a question for which the finding has no confirmed release.',
    enough: 'The app shows one supported answer resolving to an exact source and one missing-evidence response with the requested field.',
    start: 'Run the A09 handler on one D14 excerpt and one deliberately incomplete case.',
    decision: 'Return the finding ID, source revision or missing field through the same response shape used by A10.',
    improvement: ['Compare two sizes of citation spans.', 'A shorter passage can make evidence faster to verify.', 'Have reviewers score citation correctness and time to verify across the same questions.'],
    artifacts: ['Grounded response and validation check', 'missing-evidence response shown in ERA']
  },
  A13: {
    problem: 'A demo with only answerable questions can hide unsupported claims and poor abstention. Review needs mixed questions and an independent answer key.',
    example: 'Include a question with conflicting advisory revisions and one with sufficient evidence. Use the same frozen questions for raw retrieval and the grounded assistant.',
    enough: 'Twelve reviewed cases with source support, abstention, analyst usefulness and CPU latency, including failure examples for P11.',
    start: 'Draft the answer key and acceptable abstention reasons before opening assistant responses.',
    decision: 'Agree the scoring rubric, reviewer disagreement resolution and when evidence-only output is preferable.',
    improvement: ['Measure reviewer agreement on a small subset.', 'Disagreement can reveal a vague rubric or unclear evidence.', 'Compare independent scores and record how differences were resolved.'],
    artifacts: ['frozen-questions.jsonl', 'assistant-scorecard.csv', 'p11-acceptance-cases.jsonl']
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
    ['C24', 'When is a runtime result safe to call fresh?', 'Compare a completed read-only run, stale replay and interrupted run with Omar.', 'Agree the status vocabulary and which manifest records support each state.', 'Before runtime integration']
  ],
  Omar: [
    ['A18', 'When does the model add value over the rule?', 'Review ranking gains, unstable cohorts and score coverage with Shams.', 'Record the selection rule and a fallback decision for inconclusive results.', 'Before locking the model'],
    ['P10', 'What can the analyst infer from each queue?', 'Review the upload states and an Unknown with Hams and Mahrous.', 'Agree copy and actions for baseline, model, policy and no-model states.', 'Before the walkthrough']
  ],
  Hams: [
    ['A11', 'Which citation is enough to support a fix?', 'Review the release, evidence freshness and a withheld case with Amr.', 'Record the minimum citation and abstention rules for the response contract.', 'Before A10 integration'],
    ['A04', 'Can the classifier return the two fields Omar needs?', 'Call the existing model or baseline on a reviewed description and on sparse text.', 'Share the real response and expected fallback with Omar.', 'Before wiring the finding UI']
  ],
  Amr: [
    ['D03', 'Which source revisions can the team reproduce?', 'Review source dates, usage terms, external references and hashes with Shams.', 'Record the usable handoff boundary and sources requiring re-download.', 'Before the first dataset handoff'],
    ['D14', 'When can two findings share one vendor fix?', 'Review one shared and one incompatible candidate with Mahrous and Hams.', 'Publish the accepted grouping key and the exact reason for withholding uncertain cases.', 'Before the graph and assistant demos']
  ]
};
