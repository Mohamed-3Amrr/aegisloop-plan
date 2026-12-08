'use strict';

const sprintTwo = {
  id: 'sprint-02',
  label: 'Sprint 02',
  phase: 'Real Data & Working Demo',
  title: 'Sprint 02 — ERA MVP Integration',
  goal: 'Run ERA on approved Jammy evidence with a findings screen, a runnable classification model and a local LLM chatbot that cites its sources.',
  deadline: 'Saturday 12 December 2026, 20:00 Cairo time',
  kinds: {
    course: 'CET433 required',
    era: 'ERA delivery',
    meeting: 'Meeting minutes',
    stretch: 'PDF stretch',
    bonus: 'Team bonus candidate'
  },
  lanes: {
    Mahrous: {
      demoContribution: 'Own the final C16 walkthrough. Use D12, D13 and D15 to show why a finding is ranked, what changed after the advisory replay, and what evidence supports the result.',
      heading: 'Connect lab evidence to a defensible patch queue.',
      role: 'Own the CET433 evaluation baseline and package graph (D12), the reassessment follow-through (D13), the matching benchmark evidence (D15), and the final Jammy walkthrough (C16).',
      team: 'Review the data and fixed split with Shams, give Omar the ranking contract and use Amr’s vendor evidence for the grouping decisions.',
      handoff: 'A frozen evaluation plan, an evidence-linked package graph and the signed-off C16 workflow against one pinned build.',
      skills: 'Temporal evaluation, patch grouping, risk policy and reproducibility.',
      waiting: 'Start with the saved D12 Jammy run and the D13 review branch. Use labelled reference cases to agree the expected graph behavior.',
      acceptance: 'Show one affected finding in the ranked and grouped view, one explicit Unknown and one explainable D13 update.'
    },
    Shams: {
      demoContribution: 'Make the Jammy run reproducible through C24. The same recorded inputs should let another teammate rerun the assessment and trace the results.',
      heading: 'Make the dataset and runtime results reproducible.',
      role: 'Own CET433 data QA, the repeatable assessment runtime and the held-out evaluation and reporting pack.',
      team: 'Use Amr’s frozen source snapshots. Seal the coursework split with Mahrous and evaluate Omar’s model outputs on the same mature holdout.',
      handoff: 'A versioned split and provenance audit, repeatable runtime evidence and the final scorecard with limitations.',
      skills: 'Data provenance, temporal leakage checks, metrics, drift and runtime testing.',
      waiting: 'Wire the runtime to the existing offline replay and write the QA checks against a small documented input sample.',
      acceptance: 'A teammate can repeat the pipeline on the pinned bundle and trace each metric to the split, model and data revision.'
    },
    Omar: {
      demoContribution: 'P10 is the screen the team will use in the demo. Connect the real Jammy findings, priorities and evidence links, and show the baseline if the model scores are pending.',
      heading: 'Train the rankers and put the results in the product.',
      role: 'Own the working P10 finding screen and A10 integration for the classifier and chatbot. Build the CET433 ranking model on the coursework track.' ,
      team: 'Connect the approved Jammy input from Shams, vendor evidence from Amr and the live AI interfaces from Hams. Integrate the product while the coursework runs in parallel.',
      handoff: 'A runnable demo build with P10 and working A10 integration for both AI features.',
      skills: 'Tabular ML, temporal cross-validation, SHAP, typed API integration and source extraction evaluation.',
      waiting: 'Agree the request and response shapes with Hams. Connect the first real Jammy finding and test the AI features against it.',
      acceptance: 'A teammate uploads unseen data and sees comparable rankings, source references and honest fallback states.'
    },
    Hams: {
      demoContribution: 'Ship two working components for the same P10 finding: a classifier that returns category and impact, and a local chatbot that cites retrieved evidence.',
      heading: 'Ship classification and the local LLM chatbot.',
      role: 'Own A04 classifier inference, the A09 local LLM chatbot and the A11 missing-evidence behavior inside the chatbot.',
      team: 'Share the two runnable interfaces with Omar early. Use Amr’s advisory evidence and a finding from the same planned C16 walkthrough.',
      handoff: 'Two runnable components with sample requests and responses, startup steps and passing MVP smoke checks.',
      skills: 'Grounded retrieval, citation validation, human evaluation and local model latency.',
      waiting: 'Run the available classifier on one description and one available local LLM on the chosen finding. Reuse existing design and baseline work.',
      acceptance: 'Omar calls both components from the app. Show category and impact tags, a cited chatbot answer and an explicit missing-evidence response.'
    },
    Amr: {
      demoContribution: 'Give the team the versioned source records and the Ubuntu advisory that supports the fix shown in the demo. The finding must link back to the exact evidence.',
      heading: 'Supply real vulnerability data and verified fix evidence.',
      role: 'Own reproducible snapshots of public vulnerability data and the vendor-backed Ubuntu fix evidence used in the demo.',
      team: 'Supply the frozen source bundle to Shams and the release-specific fix records to Mahrous, Hams and Omar.',
      handoff: 'Versioned public source snapshots and a reviewable fixed-version catalog with explicit gaps.',
      skills: 'Source revisions, temporal provenance, Ubuntu fix evidence and reproducible ingestion.',
      waiting: 'Start from existing D03/D05/D11/D14 inputs and confirm the permitted source terms and recoverable historical fields.',
      acceptance: 'A teammate can reproduce the import and trace an accepted fix and a withheld fix to source evidence.'
    }
  }
};

const sprintTwoPackages = [
  ...sprintTwoMvpAi,
  {
    id: 'D12', meetingNote: 'NM-01', owner: 'Mahrous', stream: 'data', kind: 'course', weight: 6, stretchWeight: 2,
    support: ['Shams', 'Omar', 'Amr'], workTypes: ['Build', 'Research', 'Testing'], depends: ['D09'],
    title: 'Ship deterministic patch ranking and a reusable CVSS baseline',
    goal: 'Return a runnable patch priority shortlist and grouped package actions that P10 can display. Reuse the ranking output for the CET433 baseline.',
    inputs: ['CET433 Project 3 (pp. 1–2, 5 and 11), the existing D12 policy and a source-availability review with Amr and Shams.'],
    research: 'What does an observed KEV entry mean, and which errors cost the analyst time or leave high-risk work unseen?',
    build: ['Write the one-page proposal for an enterprise vulnerability-management team. Define the customer, patch backlog, Precision@top 10% and the business cost assumptions before training.', 'Freeze a prediction horizon and label cutoff with Shams after checking sample size. Document KEV as observed exploitation and how unlabeled CVEs and immature cohorts are handled.', 'Implement CVSS-only scores, deterministic ties and the shared top-budget metric for CVSS, model and EPSS score files. Publish a small known-answer example. Record the ERA D12 policy order separately for the real-asset demo.'],
    deliverables: ['Callable deterministic ranking with a known-answer check', 'Package graph and grouped action JSON with D14 fix evidence, loaded by P10', 'Versioned CVSS baseline and comparison contract for CET433'],
    verify: ['Omar can consume the feature/output contract. Shams can run the same evaluator for each scorer and reproduce the known-answer output. Select the operational threshold using training or validation only.'],
    stretch: 'Run the PDF stretch on the same eligible findings. Apply a versioned asset-criticality rule to frozen CVE scores, show why ranks moved, and preserve the existing applicability gates. Use a real Jammy row and a clearly labelled second asset profile.',
    handoff: 'Shams uses the protocol to freeze the split. Omar uses the same contract and comparison rule for model training.'
  },
  {
    id: 'D19', track: 'coursework', owner: 'Shams', stream: 'data', kind: 'course', weight: 3,
    support: ['Mahrous', 'Amr'], workTypes: ['Build', 'Testing'], depends: ['D12', 'D03', 'D11'],
    title: 'Build the publication-time dataset and leakage audit',
    goal: 'Give the models a real, legally usable dataset with a feature and label timeline the team can defend.',
    inputs: ['Amr’s frozen NVD, CISA KEV and FIRST EPSS source bundle with origin, timestamps and revisions.', 'Published-at evidence for any historical feature that changes over time.'],
    research: 'Which CVSS, CWE, description or exploit-availability fields can be proven available at the prediction cutoff?',
    build: ['Define one row per CVE. Use publication-time features only. Exclude later edits or fields without timestamp evidence. If Exploit-DB metadata is considered, verify rights and historical availability first.', 'Join KEV observation dates with the frozen label window. Keep EPSS as a dated external benchmark at a comparable decision time and record coverage gaps. Split by publication year before fitting any transforms and seal the held-out IDs.', 'Publish EDA for imbalance, nulls, join coverage, deduplication and feature availability. Keep imputation, encoding, scaling, text fitting and imbalance handling inside training pipelines as applicable.'],
    deliverables: ['Versioned dataset and dictionary', 'Fixed train/validation/test IDs and provenance manifest', 'Colab EDA and leakage checklist'],
    verify: ['Check that CVE IDs do not overlap across partitions, every evaluated cohort has a mature label window, and no KEV membership, later EPSS score or post-cutoff enrichment leaks into model features.'],
    handoff: 'Give Omar training/validation data and the inference schema. Keep the final labels sealed until the model and threshold are frozen.'
  },
  {
    id: 'A18', track: 'coursework', owner: 'Omar', stream: 'ai', kind: 'course', weight: 4,
    support: ['Shams', 'Mahrous'], workTypes: ['Build', 'Experiment'], depends: ['D19'],
    title: 'Train and explain three temporal CVE rankers',
    goal: 'Give CET433 a reproducible trained baseline, two stronger candidates and a versioned scoring interface.',
    inputs: ['Shams’s training and validation splits, the feature dictionary, Mahrous’s metric contract and the CVSS-only comparison rule.'],
    research: 'Does Gradient Boosting improve the top-of-queue results over Logistic Regression and Random Forest when all receive the same point-in-time inputs?',
    build: ['Use one scikit-learn Pipeline per algorithm: Logistic Regression, Random Forest and Gradient Boosting. Tune all three on chronological training folds with a fixed seed. Fit TF-IDF inside the training pipeline for a candidate that supports it and compare with its tabular version when feasible.', 'Choose the model and business threshold on validation. Export versioned scores and a schema sample for the app. Save a confusion matrix, precision, recall and F1 for the baseline and candidate comparison.', 'Once Shams scores the frozen holdout, attach SHAP for selected top CVEs and for one false positive and one false negative when those error types occur. Record the achieved results, including weak or inconclusive gains.'],
    deliverables: ['Colab model notebook and shared GitHub code', 'Model comparison and versioned prediction artifact', 'SHAP cases, model card and inference schema'],
    verify: ['Score the same unseen inputs twice under fixed versions. Validate that the app can load scores; protect the holdout from feature fitting, tuning and threshold selection.'],
    handoff: 'Send predictions and model metadata to Shams for final scoring and use the same response shape in the ERA upload route.'
  },
  {
    id: 'D20', track: 'coursework', owner: 'Shams', stream: 'data', kind: 'course', weight: 2,
    support: ['Mahrous', 'Omar'], workTypes: ['Testing', 'Research'], depends: ['A18'],
    title: 'Publish the held-out scorecard and defense pack',
    goal: 'Make the gains, errors, drift and operational value independently explainable in the course defense.',
    inputs: ['The sealed holdout, dated EPSS scores, the frozen threshold and model predictions, and Omar’s explanation artifacts.'],
    research: 'How much does precision at the patch budget change between years and against the dated EPSS comparison?',
    build: ['Report Precision@top 10%, precision, recall, F1 and confusion matrices on the untouched holdout. Use the full eligible cohort for the main comparisons and compare all methods again on the same EPSS-covered subset. Report EPSS coverage and missing values.', 'Show year-to-year drift and one business metric, such as analyst minutes per observed KEV item found at a fixed review budget. State support counts, assumptions and limitations.', 'Coordinate the 10–15 page report with the business case, limitations, deployment and costs, and ethics. Include Colab, the GitHub README, demo links and a 10-minute talk per phase. Give Mahrous, Shams and Omar one technical section each, an individual contribution log and shared oral rehearsal.'],
    deliverables: ['Held-out metrics, year comparison and error audit', 'Course report and GitHub README', 'Phase talk outlines, demo script and contribution log'],
    verify: ['Each result links to a split, cutoff and model version. The three members can explain the full pipeline and show their own contributions.'],
    handoff: 'Mahrous presents the policy and decision cases, Shams presents data and evaluation, and Omar presents model choices and the working app.'
  },
  {
    id: 'P10', owner: 'Omar', stream: 'platform', kind: 'course', weight: 3,
    support: ['Mahrous', 'Shams'], workTypes: ['Build', 'Integration'], depends: ['D12', 'D13', 'D14', 'C24'],
    title: 'Ship asset upload and a working comparison view',
    goal: 'Let an analyst upload an approved asset export, inspect the ranked patch shortlist and compare the baseline with the evaluated model.',
    inputs: ['Existing ERA triage and applicability outputs, the versioned scoring contract and a regrouped patch shortlist from Mahrous.'],
    research: 'What does the analyst need on screen to understand a changed rank, a missing score or a blocked fix?',
    build: ['Accept a sanitized asset CSV or JSON sample and validate its format and scope. Reuse the existing applicability and priority APIs; consume a stable score/graph interface while components are in development.', 'Show CVSS-only and model ranks, the separate ERA policy queue, evidence and release-specific fix references, and explicit Unknown, missing-score and unavailable-model states.', 'Integrate D12, D14 and C24 in the analyst screen first. Test the deterministic D12 path while A18 is training. Open the D13 revision trace from the selected finding and add a matching grounded answer when its contract is ready.'],
    deliverables: ['Asset-upload API and one runnable triage screen using real Jammy evidence', 'Sanitized unseen upload sample and screenshot or short recording', 'Baseline, model and fallback acceptance evidence', 'Pinned build, local start steps and a tested finding-to-evidence link'],
    verify: ['Use unseen input, valid and invalid uploads, an Unknown, and a missing model score. Confirm context labels, evidence links and unchanged deterministic fallback.'],
    handoff: 'Provide the working screen and replay instructions for team demo and course defense.'
  },
  {
    id: 'D13', owner: 'Mahrous', stream: 'data', kind: 'era', weight: 2,
    support: ['Omar', 'Shams', 'Amr'], workTypes: ['Integration', 'Testing'], depends: ['D03', 'D09', 'D12', 'P07'],
    title: 'Close the revision-triggered reassessment handoff',
    goal: 'Show that an evidence revision updates the relevant finding and leaves unrelated findings stable.',
    inputs: ['Pinned D13 review branch and SQLite replay evidence, saved D12 Jammy rsync case, D03 update event and the P07 job boundary.'],
    research: 'Which event and finding revisions prove that reassessment ran once and that the earlier explanation is stale?',
    build: ['Record the branch, commit, migration and environment used. Run the approved saved replay and capture the before/after verdict, priority, evidence revision and unaffected comparison finding.', 'Repeat the same event and check idempotency. Check the PostgreSQL path in an authorized test environment when available and record its status separately from SQLite.'],
    deliverables: ['Revision replay trace with an unaffected finding and duplicate-event check', 'Environment and migration record with separate SQLite and PostgreSQL outcomes'],
    verify: ['Stable replay IDs show which records changed and which stayed stable. Record PostgreSQL as pending if the authorized environment is unavailable.'],
    handoff: 'Give Omar the environment and job handoff, and use the verified replay trace in C16.'
  },
  {
    id: 'D15', owner: 'Mahrous', stream: 'data', kind: 'era', weight: 2,
    support: ['Amr', 'Shams'], workTypes: ['Research', 'Testing'], depends: ['D05', 'D09'],
    title: 'Close the matching benchmark evidence for the demo',
    goal: 'Show an independent check of the applicability decisions used for Jammy triage.',
    inputs: ['D15 vendor evidence review and existing gold set, the D05/D09 applicability boundary and the pinned evaluation revision.'],
    research: 'Which verdict or reason-code errors would change whether a real finding reaches the analyst queue?',
    build: ['Freeze a reviewed subset covering Affected, Not Affected and Unknown. Preserve authoritative evidence and have a reviewer check disputed labels without relying on model output.', 'Replay supported cases against the pinned matcher. Count results by verdict, document mismatches and list cases awaiting evidence or review.'],
    deliverables: ['Pinned benchmark subset and label-evidence notes', 'Verdict-level results and mismatch review linked from the C16 demo'],
    verify: ['A teammate can trace each reviewed label back to its source and reproduce the reported counts. Separate expected labels, observed outcomes and pending checks.'],
    handoff: 'Give C16 the cases and results supporting its applicability claims.'
  },
  {
    id: 'C16', owner: 'Mahrous', stream: 'cyber', kind: 'era', weight: 2,
    support: ['Shams', 'Amr', 'Omar'], workTypes: ['Integration', 'Testing'], depends: ['D12', 'D13', 'D14', 'D15', 'C24', 'P10', 'A10'],
    title: 'Prove the live Jammy evidence-to-priority flow',
    goal: 'Run ERA on an approved Ubuntu VM and show a change that reaches the analyst’s shortlist.',
    inputs: ['The saved D12 Jammy run, the D13 review branch, Shams’s scoped runtime and Amr’s reviewed fix evidence.'],
    research: 'Which evidence revision changed the priority or verdict and which findings were unaffected by the update?',
    build: ['Verify D12 and D13 entry points and pin the usable revision. Review any open D03, D12 and D15 handoffs at kickoff and record which checks depend on them. Capture fresh read-only VM inventory with Shams and preserve a sanitized export, timestamp and digest.', 'Run asset assessment through verdicts, the ranked and grouped queue and evidence links. Replay the saved rsync advisory-change case as a labelled replay and show the resulting before/after state and one unrelated finding.', 'Run the UI against the same delivered evidence bundle. While integration is pending, prove each completed stage from the saved bundle and write down the outstanding live check. Record the VM run and replay separately and show one Unknown with a targeted evidence request.'],
    deliverables: ['Sanitized Jammy input and run manifest', 'Ranked findings and before/after reassessment trace', 'Pinned build and local start steps, short demo and acceptance checklist'],
    verify: ['A second operator starts the pinned build on the demo workstation and completes the P10 walkthrough against the same Jammy evidence manifest. They identify one traceable rank or verdict change and distinguish fresh VM evidence from the saved advisory replay. Record any unavailable live lab check.'],
    handoff: 'Share the evidence bundle and walkthrough with the five-person team and link the approved subset from the course demo.'
  },
  {
    id: 'D03', owner: 'Amr', stream: 'data', kind: 'era', weight: 3,
    support: ['Shams', 'Omar'], workTypes: ['Build', 'Testing'], depends: ['D02'],
    title: 'Freeze and hand over real vulnerability source snapshots',
    goal: 'Supply a repeatable source bundle for the course models and the ERA triage demo.',
    inputs: ['Existing NVD/CVE collection, CISA KEV and dated FIRST EPSS source handling.'],
    research: 'Which source revisions can be rebuilt reliably and which historical fields have trustworthy availability timestamps?',
    build: ['Reuse existing ingestion to capture and pin the NVD CVE baseline and changes for the shared window. Attach the versioned D11 KEV and EPSS exports to the manifest. Record retrieval dates, usage terms, hashes and redistribution status.', 'Export canonical CVE IDs, source timestamps and source-specific missing states. Record duplicate IDs, late revisions, unavailable historical fields and the exact source cutoff. Include advisory links for the selected Ubuntu demo findings.', 'Hand over a small real starter batch early for development and a frozen bundle for results. Record parity on a repeat import.'],
    deliverables: ['Versioned source manifest and hashes', 'Real source snapshots or reproducible download references', 'Join coverage, freshness and re-import evidence'],
    verify: ['Shams can reproduce the bundle and trace a CVE, a KEV observation and an EPSS value to the specific snapshots. Missing scores and unavailable history stay explicit.'],
    handoff: 'Give Shams the data and provenance. Give Omar a fixed, permission-reviewed advisory sample for the ingestion comparison.'
  },
  {
    id: 'D11', owner: 'Amr', stream: 'data', kind: 'era', weight: 2,
    support: ['Shams', 'Mahrous'], workTypes: ['Build', 'Testing'], depends: ['D02'],
    title: 'Pin dated KEV and EPSS signals for CET433 and ERA',
    goal: 'Provide distinct observations and prediction signals at documented dates.',
    inputs: ['The existing D11 source adapters and the course observation window.'],
    research: 'Which KEV observation dates and archived EPSS snapshots can be traced to published source versions?',
    build: ['Export dated KEV observations and historical EPSS snapshots where available. Pin provenance, coverage and record IDs. Document unavailable snapshots and missing values.'],
    deliverables: ['Dated KEV and EPSS exports', 'Source versions and missing-coverage summary'],
    verify: ['Trace one KEV observation and one EPSS score back to the preserved source revision. D19 uses the observation window and D20 uses the dated EPSS benchmark.'],
    handoff: 'Amr attaches this output to the D03 bundle for Shams.'
  },
  {
    id: 'D14', owner: 'Amr', stream: 'data', kind: 'era', weight: 3,
    support: ['Mahrous', 'Hams'], workTypes: ['Build', 'Testing'], depends: ['D05'],
    title: 'Prove the vendor fix evidence used in the demo',
    goal: 'Show which Ubuntu package updates are supported by vendor evidence and where the evidence is incomplete.',
    inputs: ['Ubuntu advisories and fixed versions, approved Jammy package evidence and the existing D05 and D14 formats.'],
    research: 'When do several findings share one verified fix and when do release or version differences require separate actions?',
    build: ['Select a small set from the real Jammy findings. Preserve vendor advisory ID and revision, Ubuntu release, source package and fixed version.', 'Record one shared fix and one unresolved or incompatible candidate. Describe the missing field or reason the action is withheld.', 'Review version comparisons with Mahrous and give Hams precise source excerpts for the grounded answers.'],
    deliverables: ['Versioned Jammy fix records', 'Cited shared and withheld cases', 'Review notes for graph and assistant consumers'],
    verify: ['Confirm that every fix claim resolves to an authoritative revision and that withheld or incompatible cases do not enter the eligible action queue.'],
    handoff: 'Mahrous uses the records for the grouping graph and Hams uses the cited snippets for answer validation.'
  },
  {
    id: 'A11', owner: 'Hams', stream: 'ai', kind: 'era', weight: 2,
    support: ['Amr', 'Mahrous'], workTypes: ['Build', 'Integration'], depends: ['A09', 'D14'],
    title: 'Implement missing-evidence behavior in the chatbot',
    goal: 'Show a local answer that cites an exact vendor passage and a targeted evidence request for an Unknown.',
    inputs: ['A07 retrieval and A09 model artifacts, a fixed findings export and versioned Ubuntu advisory excerpts.'],
    research: 'Which evidence is sufficient to explain a priority or discuss a vendor-backed fix for the observed release?',
    build: ['Add the insufficient-evidence outcome to the existing A09 response path. Return the finding ID and the specific missing field in the agreed response shape.', 'Use the validator to keep unsupported fix claims out of the answer. Run one supported and one missing-evidence case through the same handler.', 'Have Omar display the missing-evidence response in A10 and verify it on the selected demo finding.'],
    deliverables: ['Missing-evidence branch implemented in the A09 runtime', 'Passing test for withheld fix and targeted evidence request', 'Response Omar can render through the same chat interface'],
    verify: ['Demonstrate a valid citation, a useful Unknown and a fix claim withheld when a release match is missing.'],
    handoff: 'Hams gives Omar the runnable response path and smoke-test inputs. Omar integrates it in A10.'
  },
  {
    id: 'A13', deferred: true, owner: 'Hams', stream: 'ai', kind: 'era', weight: 3,
    support: ['Mahrous', 'Amr'], workTypes: ['Experiment', 'Testing'], depends: ['A11'],
    title: 'Measure citation coverage, abstention and analyst usefulness',
    goal: 'Make the assistant’s usefulness and failure cases visible on independently reviewed, answerable and unanswerable questions.',
    inputs: ['The assistant response trace and A13 evaluation protocol. Freeze the questions before reviewing outputs.'],
    research: 'Where does the local candidate help an analyst beyond raw retrieval, and when should the UI show evidence only?',
    build: ['Score 12 reviewed questions across priority explanation, vendor fixes and insufficient evidence. Include outdated and conflicting sources.', 'Compare retrieval-only evidence with the grounded answer on source support, correct abstention, analyst task success and CPU latency.', 'Publish the case-level results and give Omar a small set of integration acceptance cases with expected outputs.'],
    deliverables: ['Fixed evaluation questions', 'Citation, abstention and latency scorecard', 'Failure examples and UI acceptance cases'],
    verify: ['A reviewer can reproduce the result and open the cited evidence. Document any unsupported claim and the selected fallback.'],
    handoff: 'Provide the demo decision and a review pack for the graduation project’s ongoing A11/A13/A17 evaluation.'
  },
  {
    id: 'A19', deferred: true, meetingNote: 'NM-02', owner: 'Omar', stream: 'ai', kind: 'meeting', weight: 2,
    support: ['Amr'], workTypes: ['Research', 'Experiment'], depends: ['D03'],
    title: 'Compare agentic CVE extraction with a deterministic script',
    goal: 'Find out whether an AI extraction step helps with public advisory intake on the same frozen sample.',
    inputs: ['Use the same small, reviewed set of public CVE and vendor advisory metadata for both approaches. Start from cached advisory records and Amr’s field checklist.'],
    research: 'Does an agentic parser recover useful source-backed fields on irregular advisory records at acceptable cost and repeatability?',
    build: ['Compare a deterministic script with a bounded read-only AI workflow over the same fixed public advisory sample. Extract CVE ID, publication date, affected product, source reference and missing or malformed fields.', 'Measure exact field agreement against reviewed answers, citation correctness, fabricated fields, latency and cost. Include one missing field and irregular advisory format.', 'Write the decision and keep the script as the default if the AI method adds no measured value.'],
    deliverables: ['Reproducible extraction comparison', 'Reviewed field-level scorecard and timing', 'Keep, revise or drop decision'],
    verify: ['Both approaches receive the same source bytes and schema. Each extracted field can be traced to a source span or marked missing.'],
    handoff: 'Share the extraction decision with Amr. Keep this experiment independently runnable from Hams’s assistant work.'
  },
  {
    id: 'C24', meetingNote: 'NM-03', owner: 'Shams', stream: 'cyber', kind: 'meeting', weight: 3,
    support: ['Mahrous', 'Omar'], workTypes: ['Build', 'Integration'], depends: ['C05', 'P07'],
    title: 'Automate the approved inventory-to-assessment runtime',
    goal: 'Provide one repeatable run that takes a scoped inventory input to a timestamped assessment report.',
    inputs: ['The approved Jammy VM or its labelled replay bundle, C05 inventory, the existing job ledger interface and known advisory revisions.'],
    research: 'Which runtime states should the analyst see when collection is stale, an input is missing or a job is interrupted?',
    build: ['Wrap existing inventory validation, assessment and output export behind one explicit run command or job entry point. Record run ID, input hashes, revisions, duration and status.', 'Demonstrate one successful read-only VM run and one failed or interrupted input with a recorded reason. Replay safely without duplicating results.', 'Reuse the current job ledger where available. Use an explicit local replay mode if a platform dependency is pending.'],
    deliverables: ['Runtime entry point and reproduction guide', 'Run manifest with stage durations', 'Successful run and failure/replay evidence'],
    verify: ['One teammate reproduces the same assessment from the same bundle. A stale or partial input never appears as a fresh completed run.'],
    handoff: 'Mahrous uses the runtime for the scheduled demo and Omar consumes its status shape in the UI.'
  },
  {
    id: 'D21', deferred: true, owner: 'Shams', stream: 'data', kind: 'bonus', weight: 2,
    support: ['Mahrous', 'Omar'], workTypes: ['Experiment', 'Testing'], depends: ['D20', 'C16'],
    title: 'Show how a fixed patch budget changes what can be addressed',
    goal: 'Give the course team an extra demonstrable result tied to an analyst’s maintenance budget.',
    inputs: ['The held-out scorecard and the same grouped, evidence-backed lab queue.'],
    research: 'How does reviewing a fixed number of package actions affect the number of findings covered and the residual queue?',
    build: ['Compare per-CVE and grouped-action views at the same documented action budget. Count distinct actions, findings covered and explicitly deferred or blocked items.', 'Show one small what-if chart or report with stated assumptions and link it to the UI demo.'],
    deliverables: ['Budget-impact table or chart with reproduction notes'],
    verify: ['Compare the same eligible input and capacity across both views. Keep lab action coverage distinct from observed KEV metrics.'],
    handoff: 'Shams presents the result, Mahrous reviews policy interpretation and Omar links it in the demo. Extra marks depend on instructor approval.'
  }
];

const sprintTwoTasks = sprintTwoPackages.filter(task => !task.deferred);
const sprintTwoById = Object.fromEntries(sprintTwoTasks.map(task => [task.id, task]));
const sprintTwoDeferredById = Object.fromEntries(sprintTwoPackages.filter(task => task.deferred).map(task => [task.id, task]));
const sprintTwoCurrentAiIds = new Set(['A04', 'A09', 'A10', 'A11']);
const sprintTwoCheckpoints = [
  ['Wed 9 Dec · 20:00', 'Agree one model score contract and one Jammy run manifest. Pin a working application revision and check the VM and database access. Put one real finding on the triage screen and call both Hams interfaces locally.'],
  ['Thu 10 Dec · 20:00', 'Wire C24, D12 and D14 into P10. Make one grouped fix and one Unknown explainable from the same Jammy evidence. Wire category and impact tags and cited chat into the app through A10. Freeze the holdout and review Phase 1 materials in parallel.'],
  ['Fri 11 Dec · 20:00', 'Rehearse the complete C16 walkthrough on one demo workstation and save the build, manifest and run notes. Freeze the course model and threshold before scoring the holdout.'],
  [sprintTwo.deadline, 'Have a second operator start the pinned build and repeat the walkthrough. Present the measured CET433 results and individual contributions. Attempt the stretch and bonus after the core walkthrough passes.']
];

function sprintTwoOwnerTasks(owner) {
  return sprintTwoTasks.filter(task => task.owner === owner);
}

function sprintTwoCourseworkCards(owner, selected) {
  const course = sprintTwoOwnerTasks(owner).filter(task => task.track === 'coursework');
  return course.length ? '<div class="section-head"><h2>CET433 coursework</h2></div>' + course.map(task => sprintTwoTaskCard(task, task === selected)).join('') : '';
}

function sprintTwoPlan(sub = '') {
  const selected = sprintTwoById[sub];
  const owner = selected?.owner || (Object.hasOwn(sprintTwo.lanes, sub) ? sub : '');
  const profile = sprintTwo.lanes[owner];
  const people = Object.entries(sprintTwo.lanes);
  const tabs = `<nav class="toc week-tabs" aria-label="Sprint 02 owners">
    <a href="#sprint-02" class="${owner ? '' : 'selected'}">Sprint overview</a>
    ${people.map(([name]) => `<a href="#sprint-02/${name}" class="${name === owner ? 'selected' : ''}">${name}</a>`).join('')}
  </nav>`;
  const head = heading('ERA / ' + sprintTwo.phase.toUpperCase(), profile ? owner + ', here is what you need to do.' : sprintTwo.title, sprintTwo.goal) +
    `<p class="tagline">8–12 December 2026 · Final review ${esc(sprintTwo.deadline)}</p>` + tabs;
  const checkpoints = table(['Checkpoint (Cairo)', 'Review'], sprintTwoCheckpoints);
  if (profile) {
    return head + sprintTwoResponsibility(owner) + `<div class="section-head"><h2>Owned work</h2></div>
      ${sprintTwoOwnerTasks(owner).filter(task => !task.track).map(task => sprintTwoTaskCard(task, task === selected)).join('') + sprintTwoCourseworkCards(owner, selected)}
      <details class="decision"><summary><h3>Team handoffs and checkpoints</h3></summary><div class="body"><p>${esc(profile.team)}</p>${checkpoints}</div></details>`;
  }
  const laneCards = people.map(([name, lane]) => {
    const rows = sprintTwoOwnerTasks(name);
    const core = rows.filter(task => !sprintTwoOptional(task)).reduce((sum, task) => sum + task.weight, 0);
    const optional = rows.reduce((sum, task) => sum + (sprintTwoOptional(task) ? task.weight : 0) + (task.stretchWeight || 0), 0);
    return `<article class="card week-owner"><h3>${name}</h3><p>${esc(lane.handoff)}</p>
      <span class="schedule-tag first">${core} core pts${optional ? ' · +' + optional + ' optional pts' : ''}</span>
      ${sprintTwoLinks(rows.map(task => task.id))}<p><a href="#sprint-02/${name}">Open ${name}’s sprint plan →</a></p></article>`;
  }).join('');
  return head + `<article class="card week-goal"><h2>What the team will show</h2>
    <p>Fresh approved Jammy inventory → evidence-backed verdicts → ranked and grouped patch shortlist → advisory-change replay and grounded evidence explanation.</p>
    <p><b>Starting point</b> · Reuse the recorded D12 Jammy run, ERA triage and D13 review work. Confirm the usable integration revision at kickoff and capture fresh VM evidence for Sprint 02.</p>
    <p><b>MVP first.</b> Each core owner hands over code, runnable data or an integrated screen and proves it with a smoke check. Run the required CET433 comparisons in parallel. Larger benchmarks, experiments and reports stay in the follow-up backlog.</p>
    <p><a class="button teal" href="${sprintWorkRoute('', 'both', sprintTwo.id)}">Open Sprint 02 in Execution</a> <a class="button soft" href="#sprint">Sprint 01</a> <a class="button soft" href="#delivery/week">Sprint 00</a></p></article>
    ${sprintTwoProductDemo()}
    <div class="section-head"><h2>Team work packages</h2></div><p class="tagline">Points estimate relative effort. CET433 marks follow its rubric.</p><div class="week-owner-grid">${laneCards}</div>` +
    sprintTwoBacklogSummary() + sprintTwoCourseSummary() + `<div class="section-head"><h2>Meeting minutes</h2></div>
    <p>NM-01 records Mahrous’s D12 package grouping work. NM-02 records Omar’s A19 extraction comparison as a follow-up after MVP. NM-03 records Shams’s C24 automated runtime.</p>
    ${sprintTwoLinks(['D12', 'A19', 'C24'])}
    <div class="section-head"><h2>Checkpoints</h2><a href="sprint-template.md">ERA sprint template</a></div>${checkpoints}
    <article class="card"><h2>Sprint acceptance</h2>${list(sprintTwoAcceptance)}</article>`;
}

function sprintTwoProductDemo() {
  return `<article class="card"><h2>Saturday deliverable · Runnable Jammy triage</h2>
    <p>Run the API and analyst UI from one pinned build on one workstation. Use the approved Jammy VM as the evidence source. An operator starts from the run notes and follows one manifest through collection, findings, ranking and evidence review.</p>
    ${table(['Operator action', 'Observable result', 'Delivery'], [
      ['Load an approved Jammy inventory', 'A real inventory import or authorized run with its timestamp, digest and revision', 'C24 · Shams, P10 · Omar'],
      ['Open the top priorities and review the source', 'One Affected finding, one Unknown, and a release-specific package action with linked evidence. Baseline and evaluated model are identified when both are available.', 'D12 · Mahrous, D14 · Amr, P10 · Omar'],
      ['Replay the saved advisory change', 'The saved rsync example shows a before/after result, the evidence revision and one unrelated finding that stays stable', 'D13 and C16 · Mahrous'],
      ['Open a finding and ask the chatbot a question', 'The finding shows classifier category and impact tags. The chatbot cites a retrieved source or reports which evidence is missing.', 'A04, A09 and A11 · Hams; A10 · Omar']
    ])}
    <p>Use the deterministic D12 queue if evaluated A18 scores are unavailable and label the comparison as pending. Show a standalone AI feature as a progress checkpoint if needed and record its UI integration as pending. Keep a labelled evidence replay available if the VM is unavailable. Record any live check still pending.</p>
    <p><b>Hand over a runnable build.</b> Save the revision, local start steps, sanitized input, replay trace and a short walkthrough. Mahrous records C16 acceptance, Omar owns the integrated screen and a second operator repeats the workflow. The operator verifies the classifier tags and chatbot on the same finding.</p>
    ${sprintTwoLinks(['C16', 'P10', 'C24', 'D12', 'D13', 'D14', 'A04', 'A09', 'A11', 'A10'])}</article>`;
}

const sprintTwoAcceptance = [
  'Show when the approved Jammy VM was collected. Replay the retained rsync case separately and identify the evidence revision, verdict change and unrelated finding.',
  'Upload one unseen asset list in ERA and show CVSS-only, model and ERA policy views with source links. Demonstrate an Unknown, the model fallback and the grouped review output.',
  'Open a finding in P10 and verify the live classifier and chatbot through A10. Show predicted category and impact tags, one cited answer and one missing-evidence response.',
  'Save the pinned build, runtime evidence, source manifest and smoke-check result for the MVP handoff. Track CET433 results on the coursework path.',
  'Use sanitized evidence and measured outputs. Document live failures and pending dependencies. Label any replay and end the demo at review of the proposed actions.'
];

function sprintTwoLinks(ids) {
  return '<div class="chips">' + ids.map(id => sprintTwoById[id]
    ? '<a class="chip" href="#sprint-02/' + id + '">' + esc(id) + '</a>'
    : '<a class="chip" href="#work/' + id + '">' + esc(id) + '</a>').join('') + '</div>';
}

function sprintTwoBacklogSummary() {
  const scope = [
    ['Sprint 01 continuation', ['D03', 'D11', 'D12', 'D13', 'D14', 'D15', 'P10']],
    ['Existing packages with Sprint 02 deliverables', ['C16', 'A04', 'A09', 'A10', 'A11']],
    ['New work in the existing categories', ['C24']],
    ['CET433 coursework in parallel', ['D19', 'D20', 'A18']],
    ['After MVP acceptance', ['A05', 'A08', 'A13', 'A15', 'A19', 'D21']],
    ['Check at kickoff', ['D16', 'A17']]
  ];
  return `<div class="section-head"><h2>Project backlog and Sprint 02 scope</h2></div>
    <div class="table-wrap"><table><thead><tr><th scope="col">Work in this sprint</th><th scope="col">Backlog packages</th></tr></thead>
    <tbody>${scope.map(([label, ids]) => `<tr><th scope="row">${esc(label)}</th><td>${sprintTwoLinks(ids)}</td></tr>`).join('')}</tbody></table></div>
    <p>D13 provides the reassessment evidence. D15 provides independent matching evidence for C16. Review D16 source freshness when the demo depends on it. A17 retains its organization-scenario evaluation. A sprint entry records planned work. Confirm completion against accepted outputs.</p>`;
}

function sprintTwoCourseSummary() {
  return '<div class="section-head"><h2>CET433 Project 3 · AI Vulnerability Prioritization</h2></div>' +
    table(['Scope', 'Evidence to deliver', 'Owners'], [
      ['Phase 1 · 8 marks', 'Market case, point-in-time CVE features, KEV labels, leak-free EDA and a CVSS-only versus Logistic Regression baseline.', 'Mahrous · Shams · Omar'],
      ['Phase 2 · 12 marks', 'Three algorithms, temporal tuning and holdout, Precision@top 10%, EPSS, SHAP, drift, working asset upload, report and individual defense.', 'Mahrous · Shams · Omar'],
      ['PDF stretch · D12', 'Weight findings by asset criticality and explain priority movement on the same eligible rows.', 'Mahrous leads · Shams measures · Omar surfaces it'],
      ['Team bonus candidate · D21', 'Compare per-CVE review with grouped package actions under a fixed maintenance budget. Extra marks require instructor approval.', 'Shams leads · Mahrous reviews · Omar connects the demo']
    ]) + '<p class="tagline">Course source: CET433 Project Ideas, pp. 1–2, 5 and 11</p>';
}

function sprintTwoOptional(task) {
  return task.kind === 'stretch' || task.kind === 'bonus';
}

function sprintTwoResponsibility(owner) {
  const href = id => '#sprint-02/' + id;
  const questions = sprintTwoResearch[owner].map(([id, title, context, closeWith, timing]) => ({
    id, kind: 'Research decision', title, context, closeWith, timing, href: href(id), linkLabel: 'Open ' + id + ' sprint guide'
  }));
  return sprintOwnerGuide({
    sprint: sprintTwo,
    owner,
    profile: sprintTwo.lanes[owner],
    start: sprintTwoOwnerTasks(owner).filter(task => !task.track).slice(0, 2).map(task => ({ id: task.id, title: task.title, href: href(task.id) })),
    questions,
    ownedHref: sprintWorkRoute(owner, 'owned', sprintTwo.id),
    supportHref: sprintWorkRoute(owner, 'support', sprintTwo.id),
    backlogHref: '#work/owned-' + owner
  }) + `<aside class="note sprint-demo-contribution"><b>Your contribution to the Saturday demo</b><p>${esc(sprintTwo.lanes[owner].demoContribution)}</p></aside>`;
}

function sprintTwoTaskCard(task, open = false) {
  const guide = sprintTwoMvpAiGuides[task.id] || sprintTwoGuides[task.id];
  const original = originalExecutionTasks[task.id];
  const scope = task.deferred ? 'After MVP acceptance' : original ? (sprintOneTaskIds.has(task.id) ? 'Sprint 01 continuation' : 'Existing backlog task') : 'New backlog task';
  const ownerLink = `<a href="#sprint-02/${task.owner}">${task.owner}'s sprint plan</a>`;
  const projectLinks = sprintTwoCurrentAiIds.has(task.id)
    ? `<a href="handoffs/tasks/${task.id}.reference.json" download>Download the original project reference</a>`
    : original
    ? `<a href="#work/${task.id}">Full backlog task</a> · <a href="handoffs/tasks/${task.id}.reference.json" download>Download the existing reference</a>`
    : `<a href="#workflow/${task.id}">Project dependencies</a>`;
  const groups = [
    ['inputs', 'Inputs & examples', 'What you need to start', list(task.inputs) + sprintTwoLinks(task.depends) + `<h4>Reference case</h4><p>${esc(guide.example)}</p>`, true],
    ['research', 'Research', 'Decision and evidence to compare', `<p>${esc(task.research)}</p><p>${esc(guide.start)}</p><p>${esc(guide.decision)}</p>`],
    ['build', 'Build', 'Suggested implementation steps', list(task.build, true)],
    ['test', 'Test & acceptance', 'Evidence to show in review', list(task.verify)],
    ['output', 'Output files', 'Agreed deliverables and suggested filenames', list(task.deliverables) + `<h4>Suggested artifact names</h4>${list(guide.artifacts)}`],
    ['handoff', 'Support & handoff', 'Who helps, reviews and uses the output',
      `<p>${esc(task.handoff)}</p><p><b>Supporting teammates</b> · ${esc(task.support.join(', '))}</p><p>${ownerLink} · ${projectLinks}</p>`]
  ];
  if (task.stretch) {
    groups.push(['stretch', 'Optional stretch · ' + task.stretchWeight + ' pts', 'Asset criticality', '<p>' + esc(task.stretch) + '</p>']);
  }
  if (task.id === 'D12') {
    groups.push(['graph', 'NM-01 · Package grouping graph', 'Working graph and grouped action export', list([
      'Use Amr’s D14 vendor fix records and the C23 relationship notes. Link the asset, Ubuntu release, source package, affected CVEs and verified fix. Add dependency edges supported by package metadata.',
      'Export the graph and grouped action JSON. Preserve each verdict and evidence reference. Test a shared fix, a different release or incompatible fix, and a case with missing evidence.',
      'Hand the graph and grouped actions to Omar for P10. Use them in the C16 demo and compare the number of distinct actions with per-CVE review.'
    ]) + sprintTwoLinks(['D14', 'C23'])]);
  }
  return sprintTaskGuide(task, guide, {
    sprint: sprintTwo.label,
    scope: task.meetingNote ? scope + ' · ' + task.meetingNote : scope,
    stream: names[task.stream],
    kind: sprintTwo.kinds[task.kind],
    optional: sprintTwoOptional(task)
  }, groups, open);
}
