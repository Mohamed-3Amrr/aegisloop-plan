'use strict';

const sprintTwoGuides = {
  D12: {
    problem: 'A high CVSS score, an observed KEV label and the operational value of a specific Jammy fix answer different questions. The course needs a fair comparison on the same CVEs. ERA also needs a queue that groups actions without losing the individual evidence.',
    example: 'Use ten eligible CVEs with a published tie rule. If the first row has an observed KEV label, Precision@top 10% is 1/1. In a separate Jammy example, two findings with the same verified source-package fix can produce one action with two traceable finding IDs.',
    enough: 'Shams can reproduce the ranking scores on the same cohort, Omar can consume the score contract, and the product team can inspect one safe grouping and one case that stays separate.',
    start: 'Inspect the saved D12 Jammy output, then hand-check one ten-row baseline and one shared fix with Amr.',
    decision: 'Freeze the eligible cohort, time horizon, top-k rounding and tie rule. Define grouping keys using release, source package and verified fix.',
    improvement: ['Compare frozen scores before and after asset-criticality weighting.', 'A business-critical device may need a different review order.', 'Show rank movement for the same rows, explain each change and check that applicability decisions still match the original findings.'],
    artifacts: ['evaluation-protocol.md', 'cvss-baseline.csv', 'known-answer-case.json', 'grouped-actions.json']
  },
  D13: {
    problem: 'A changed advisory can leave a previously stored verdict, priority or explanation stale. Replay must update the affected records while preserving the history and leaving unrelated records untouched.',
    example: 'Replay the saved Jammy rsync evidence change. Compare the old and new findings for rsync, then check the same IDs and revisions for one unrelated finding. Replay the identical event again and check for duplicate results.',
    enough: 'A teammate can trace what changed, what stayed stable and how the duplicate was handled. The run record gives the actual database backend and migration status.',
    start: 'Identify the D13 branch, commit and migration, then locate the saved D12 input and the previous SQLite observation.',
    decision: 'Specify stable event identity and which finding revisions or explanations become stale when the advisory changes.',
    improvement: ['Add an ordered replay with two distinct revisions.', 'The analyst should be able to follow a second change after the first is accepted.', 'Check the version sequence and retention of the original evidence in each transition.'],
    artifacts: ['reassessment-before-after.json', 'duplicate-event-check.txt', 'database-verification.md']
  },
  D15: {
    problem: 'A matcher can look accurate on cases it already produced. Independent label evidence is needed to show where release, version and missing evidence can change an applicability decision.',
    example: 'Review one Affected, one Not Affected and one Unknown case before opening the matcher output. Keep each authoritative excerpt and compare the resulting verdict and reason with the frozen label.',
    enough: 'At least one reviewed case for each verdict has a source or a clear missing-evidence reason, a pinned matcher outcome and a documented disagreement if observed.',
    start: 'Open the D15 evidence review, identify the benchmark revision and select the narrow Jammy subset used in C16.',
    decision: 'Record label reviewer, accepted source and handling of vendor conflicts. Keep unresolved cases visible in the results.',
    improvement: ['Tabulate errors by evidence condition.', 'Version and release ambiguity can hide in an aggregate score.', 'Report support counts and disagreements for each condition before extending the dataset.'],
    artifacts: ['jammy-gold-subset.jsonl', 'verdict-comparison.csv', 'label-disagreements.md']
  },
  C16: {
    problem: 'A VM recording, a saved advisory replay and a ranking UI can look connected while using different inputs. The demo needs to prove each transition and label the origin of every result.',
    example: 'Use a fresh authorized Jammy inventory to show one Affected and one Unknown. In a separate replay, show the saved rsync change and point to the event or evidence revision behind it.',
    enough: 'A teammate can run the recorded steps, tie the findings and grouped queue to the same input bundle, and identify which checks were live, replayed or pending.',
    start: 'Agree the live/replay manifest with Shams and identify the D13, D14 and D15 versions for the demonstration.',
    decision: 'Choose one main evidence-to-decision walkthrough and what evidence to show when an upstream dependency is pending.',
    improvement: ['Run the walkthrough with a second teammate as operator.', 'A rehearsal tests whether the evidence and steps are understandable outside the owner’s setup.', 'Compare completion time and record the first step where a replay or evidence pointer was ambiguous.'],
    artifacts: ['jammy-run-manifest.json', 'demo-replay-trace.json', 'demo-runbook.md']
  },
  D03: {
    problem: 'Live sources change between downloads. Comparing different source revisions can change the course scores or make the demo impossible to reproduce.',
    example: 'Import the same pinned NVD starter sample twice. Match the accepted CVE IDs, rejection reasons and source manifest, then trace one advisory link from the demo back to that revision.',
    enough: 'Shams can retrieve or reproduce the frozen bundle, confirm its hashes and explain duplicates, join gaps and unavailable history.',
    start: 'Inspect the existing collector output and freeze a small starter manifest before assembling the full window.',
    decision: 'Choose the authoritative ID, stable source revision format and deduplication rule for later edits.',
    improvement: ['Generate a manifest difference across snapshots.', 'Reviewers can see additions and changed records promptly.', 'Compare it with a manual review on a small batch including duplicates and revisions.'],
    artifacts: ['source-manifest.json', 'starter-sample.jsonl', 'reimport-check.csv']
  },
  D11: {
    problem: 'KEV observation dates and EPSS probabilities represent different claims and dates. A current score cannot stand in for a missing historical observation.',
    example: 'Take one CVE with a dated KEV entry and one with no usable EPSS snapshot at the requested cutoff. Preserve one traceable date and one explicit missing value.',
    enough: 'Shams can reconstruct the observation window and compare scores on an EPSS-covered cohort with a recorded denominator.',
    start: 'Check two archived source exports before designing the join.',
    decision: 'Agree how to record missing score, snapshot date and source revision in the D03 bundle.',
    improvement: ['Plot coverage by year before reporting benchmark comparisons.', 'Sparse historical coverage can distort a headline comparison.', 'Compare cohort size and observed positives for the full and covered subsets.'],
    artifacts: ['kev-observations.csv', 'dated-epss.csv', 'coverage-by-year.csv']
  },
  D14: {
    problem: 'A vendor fix can apply to one Ubuntu release and source package while another finding needs a different action. The queue must preserve that distinction.',
    example: 'Show a pair with one verified Jammy package fix and another with unavailable or incompatible vendor evidence. Mark the second as withheld with the specific reason.',
    enough: 'Mahrous can use the accepted fix in the graph, and Hams can quote the exact source excerpt for a safe answer.',
    start: 'Read one release-specific advisory and record its ID, revision, source package and fixed version.',
    decision: 'Agree the deduplication key and the condition requiring a withheld action.',
    improvement: ['Add a documented cross-release comparison.', 'It exposes false merges based on similar package names.', 'Compare the selected fixes for both releases and check the grouping key preserves both records.'],
    artifacts: ['jammy-fix-evidence.jsonl', 'vendor-excerpts.md', 'fix-review.csv']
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
    problem: 'A stale or interrupted inventory run can appear fresh when runtime state and evidence revision have no traceable relationship.',
    example: 'Compare an authorized read-only run with a replay missing a required input. Preserve the completion time, digest, revision and reason for each result.',
    enough: 'One reproducible entry point that records status and duration, demonstrates a scoped success and a failure, and handles replay without duplicate results.',
    start: 'Run the existing C05 path on its approved replay and sketch a stage-by-stage manifest.',
    decision: 'Agree which states are final, retryable, stale or incomplete and how they relate to P07.',
    improvement: ['Measure duration by phase over repeated saved runs.', 'The team can identify the slowest step before changing architecture.', 'Record stage timings under the same input and environment across runs.'],
    artifacts: ['runtime-manifest.json', 'failure-replay.json', 'runtime-runbook.md']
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
    problem: 'An analyst needs to distinguish forecast ranking from ERA policy and understand what to do with missing evidence, missing scores and unavailable models.',
    example: 'Upload a sanitized asset list with one scored finding and one Unknown. Then remove a model score and confirm the UI shows the deterministic fallback and preserves the evidence link.',
    enough: 'A working scoped upload screen, baseline/model/policy views and visible validation and fallback states, with a replay another teammate can open.',
    start: 'Mock the scored, Unknown and unavailable responses using the shared schema before wiring the real outputs.',
    decision: 'Agree labels for queue type, missing values, rank changes and vendor evidence links.',
    improvement: ['Add a same-cohort rank-change view.', 'Analysts can see material movement without comparing unrelated lists.', 'Ask a teammate to identify a changed item and explain it with and without the view.'],
    artifacts: ['sanitized-asset-upload.csv', 'triage-state-cases.json', 'upload-demo.md']
  },
  A11: {
    problem: 'A fluent recommendation can cite the wrong release or a passage that never supports the claim. The assistant needs to abstain and ask for a specific missing field when appropriate.',
    example: 'Use one vendor excerpt that supports a Jammy fix and a second question whose evidence lacks a confirmed Ubuntu release. Show the exact citation for the first and a targeted request for the second.',
    enough: 'Three local demo responses with validated references, one useful evidence request, one withheld fix and a stable P11 response contract.',
    start: 'Pin the A07/A09 artifacts and assemble one reviewed D14 excerpt with its evidence revision.',
    decision: 'Define what counts as citation support and what to return when a cited fact is stale or ambiguous.',
    improvement: ['Compare two sizes of citation spans.', 'A shorter passage can make evidence faster to verify.', 'Have reviewers score citation correctness and time to verify across the same questions.'],
    artifacts: ['assistant-response-examples.jsonl', 'citation-validation.csv', 'p11-response-contract.json']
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
    ['D12', 'Which queue should the analyst trust for which decision?', 'Compare CVSS order, observed exploitation and asset policy on the same reviewed cases.', 'Record when to use each queue and the rounding and tie rules. Share them with Shams and Omar.', 'Before freezing the scoring contract'],
    ['D13', 'What evidence proves a reassessment is fresh?', 'Review the event and finding revision IDs with Omar and confirm the duplicate-event and database checks.', 'Write a short decision about evidence freshness and list the checks supported by each environment.', 'Before C16 rehearsal'],
    ['D15', 'Which disagreements would change the triage decision?', 'Review the cases with Amr and Shams and trace disputes to vendor or inventory evidence.', 'Agree which cases qualify for the demo and which remain pending.', 'Before the demo evidence freeze']
  ],
  Shams: [
    ['D19', 'Which features were available at the prediction cutoff?', 'Check a late-edited record and an immature label with Amr and Mahrous.', 'Publish a field-level decision and an explicit missingness rule.', 'Before release of the frozen splits'],
    ['C24', 'When is a runtime result safe to call fresh?', 'Compare a completed read-only run, stale replay and interrupted run with Omar.', 'Agree the status vocabulary and which manifest records support each state.', 'Before runtime integration']
  ],
  Omar: [
    ['A18', 'When does the model add value over the rule?', 'Review ranking gains, unstable cohorts and score coverage with Shams.', 'Record the selection rule and a fallback decision for inconclusive results.', 'Before locking the model'],
    ['P10', 'What can the analyst infer from each queue?', 'Review the upload states and an Unknown with Hams and Mahrous.', 'Agree copy and actions for baseline, model, policy and no-model states.', 'Before the walkthrough']
  ],
  Hams: [
    ['A11', 'Which citation is enough to support a fix?', 'Review the release, evidence freshness and a withheld case with Amr.', 'Record the minimum citation and abstention rules for the response contract.', 'Before P11 handoff'],
    ['A04', 'Can the classifier return the two fields Omar needs?', 'Call the existing model or baseline on a reviewed description and on sparse text.', 'Share the real response and expected fallback with Omar.', 'Before wiring the finding UI']
  ],
  Amr: [
    ['D03', 'Which source revisions can the team reproduce?', 'Review source dates, usage terms, external references and hashes with Shams.', 'Record the usable handoff boundary and sources requiring re-download.', 'Before the first dataset handoff'],
    ['D14', 'When can two findings share one vendor fix?', 'Review one shared and one incompatible candidate with Mahrous and Hams.', 'Publish the accepted grouping key and the exact reason for withholding uncertain cases.', 'Before the graph and assistant demos']
  ]
};
