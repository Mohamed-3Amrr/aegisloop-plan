'use strict';

const sprintTwo = {
  id: 'sprint-02',
  label: 'Sprint 02',
  phase: 'Working Prototype',
  title: 'Sprint 02 - ERA Working Prototype',
  goal: 'Open ERA in a browser on one demo machine. Turn approved Ubuntu Jammy inventory into ranked findings and traceable recommendations, then classify and discuss a finding with the local assistant.',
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
      demoContribution: 'Drive the end-to-end check from the browser. Show why a fix ranks where it does and what changed after reassessment.',
      heading: 'Make the ranked queue and evidence changes visible.',
      role: 'Own the D12 ranking and package grouping, D13 reassessment, D15 applicability checks and C16 browser acceptance.',
      team: 'Use Amr’s vendor evidence, Shams’s real assessment run and Omar’s integrated app.',
      handoff: 'A callable queue and reassessment flow, reviewed applicability checks and one pinned build for the team to run.',
      skills: 'Temporal evaluation, patch grouping, risk policy and reproducibility.',
      waiting: 'Run the saved D12 Jammy data and D13 replay. Give Omar a real response with one grouped fix and one finding revision.',
      acceptance: 'In ERA, open a grouped action and trace its source. Replay the rsync revision and verify the finding changes while an unrelated finding stays stable.'
    },
    Shams: {
      demoContribution: 'Supply the inventory, findings and runtime status that P10 actually displays.',
      heading: 'Run Jammy inventory and assessment in one repeatable flow.',
      role: 'Own C24 as the prototype runtime. Keep D19 and D20 on the CET433 track.',
      team: 'Get the approved inventory and feed the run output and status into Omar’s upload flow. Review the first real cases with Mahrous and Amr.',
      handoff: 'One executable runtime command or job, machine-readable findings, and the run ID, timestamp and evidence references the UI needs.',
      skills: 'Data provenance, temporal leakage checks, metrics, drift and runtime testing.',
      waiting: 'Run existing read-only collection or import a sanitized Jammy export. Send Omar one real successful output and one invalid-input response.',
      acceptance: 'Repeat the run and see its findings in ERA. A failed or stale run has its own browser status and preserves the last successful result.'
    },
    Omar: {
      demoContribution: 'Own the browser walkthrough from upload to findings, evidence links and grounded chat.',
      heading: 'Deliver the ERA web app the team can use.',
      role: 'Own P10 for the findings workflow and A10 for wiring live classification and chat. Keep A18 on the CET433 track.',
      team: 'Wire the real C24 run, D12 queue, D13 history and D14 evidence. Agree the two AI interfaces with Hams early.',
      handoff: 'A pinned build, a tested browser URL and startup steps for the demo machine, and the integrated P10 and A10 screens.',
      skills: 'Tabular ML, temporal cross-validation, SHAP, typed API integration and source extraction evaluation.',
      waiting: 'Start the current API and UI. Bind a real Jammy finding first, then call each AI interface from the app as it becomes available.',
      acceptance: 'Open ERA in a fresh browser session, import the input, open a ranked finding and see the live classifier and chatbot. Surface failures in the UI.'
    },
    Hams: {
      demoContribution: 'Show both AI features in the real ERA app on the same finding.',
      heading: 'Ship classification and grounded chat on a real finding.',
      role: 'Own A04 classification inference, A09 local LLM and retrieval, and A11 evidence validation and abstention.',
      team: 'Hand Omar runnable interfaces and real responses early. Use Amr’s Jammy source excerpts and one finding from the C16 walkthrough.',
      handoff: 'Runnable inference and chat components with startup steps, request and response samples and smoke checks.',
      skills: 'Grounded retrieval, citation validation, human evaluation and local model latency.',
      waiting: 'Run the existing classifier on one advisory description and use one available local model with the chosen source excerpt.',
      acceptance: 'ERA shows type and impact from inference. The chatbot answers one grounded question with a source and asks for a specific field when evidence is missing.'
    },
    Amr: {
      demoContribution: 'Make the evidence behind a real browser finding and its proposed fix inspectable.',
      heading: 'Load real advisory records and vendor fix evidence into the app.',
      role: 'Own the D03 source import, D14 Jammy fix records and D11 dated KEV and EPSS enrichment.',
      team: 'Give Shams importable records, Mahrous release-specific fix facts, and Hams and Omar exact evidence passages and links.',
      handoff: 'An importable Jammy source bundle with canonical IDs, fixed versions, dated signals where available and explicit evidence gaps.',
      skills: 'Source revisions, temporal provenance, Ubuntu fix evidence and reproducible ingestion.',
      waiting: 'Pick the first findings from the saved approved Jammy input and run the existing import with a small public advisory subset.',
      acceptance: 'Open a finding in ERA and resolve its claim to the precise source. Show one eligible grouped fix and one withheld fix with its evidence gap.'
    }
  }
};

const sprintTwoPackages = [
  ...sprintTwoMvpAi,
  {
    id: 'D12', meetingNote: 'NM-01', owner: 'Mahrous', stream: 'data', kind: 'course', weight: 6, stretchWeight: 2,
    support: ['Shams', 'Omar', 'Amr'], workTypes: ['Build', 'Research', 'Testing'], depends: ['D09'],
    title: 'Ship the ranked queue and package grouping in ERA',
    goal: 'Return ranked Jammy findings and grouped package actions for P10 from the same assessed run.',
    inputs: ['CET433 Project 3 (pp. 1–2, 5 and 11), the existing D12 policy and a source-availability review with Amr and Shams.'],
    research: 'What does an observed KEV entry mean, and which errors cost the analyst time or leave high-risk work unseen?',
    build: ['Run the existing ranking path on the saved Jammy assessment. Return finding IDs, verdicts, scores, rank reasons and evidence references through the shared API contract.', 'Group eligible actions by Ubuntu release, source package and verified fix. Preserve every member finding. Keep Unknown and conflicting or incomplete fixes visible as review items.', 'Connect a response to P10 and verify ordering and grouping with Omar. Reuse the callable CVSS-only score for CET433 comparison.'],
    deliverables: ['Callable D12 ranking and grouped action output loaded by P10', 'Deterministic CVSS baseline and one repeatable ranking and grouping smoke check'],
    verify: ['In ERA, the same input returns the same queue and ties. Open one grouped action and its source-backed findings. An Unknown remains visible and carries no package action.'],
    stretch: 'Run the PDF stretch on the same eligible findings. Apply a versioned asset-criticality rule to frozen CVE scores, show why ranks moved, and preserve the existing applicability gates. Use a real Jammy row and a clearly labelled second asset profile.',
    handoff: 'Send Omar a real ranked response with a grouped action and evidence links. Share the CVSS baseline contract with Shams for CET433.'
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
    title: 'Ship the browser workflow for real Jammy findings',
    goal: 'Let an analyst import an approved inventory and inspect real findings, ranked actions and evidence in ERA.',
    inputs: ['Existing ERA triage and applicability outputs, the versioned scoring contract and a regrouped patch shortlist from Mahrous.'],
    research: 'What does the analyst need on screen to understand a changed rank, a missing score or a blocked fix?',
    build: ['Reuse the existing UI and API. Connect upload or approved runtime input to C24. Render real run status and the resulting findings.', 'Show verdict, priority reason, grouped action and the exact vendor source. Wire the D13 before and after history for the saved replay.', 'Make invalid uploads, Unknown findings and unavailable services visible. Use the D12 deterministic queue. Enable the CET433 model comparison when A18 scores are available.'],
    deliverables: ['Runnable upload-to-findings UI backed by the ERA API', 'Real ranked actions, vendor evidence and reassessment history in the findings view', 'Tested browser URL, pinned revision and startup steps'],
    verify: ['Import a valid and an invalid input. Refresh and reopen a real finding and its evidence. Check that missing model scores leave the deterministic queue working.'],
    handoff: 'Send C16 the integrated build and the exact steps for taking a real Jammy input to the finding used by A10.'
  },
  {
    id: 'D13', owner: 'Mahrous', stream: 'data', kind: 'era', weight: 2,
    support: ['Omar', 'Shams', 'Amr'], workTypes: ['Integration', 'Testing'], depends: ['D03', 'D09', 'D12', 'P07'],
    title: 'Expose a real evidence reassessment in ERA',
    goal: 'Show a persisted finding update and the supporting evidence revision in the browser.',
    inputs: ['Pinned D13 review branch and SQLite replay evidence, saved D12 Jammy rsync case, D03 update event and the P07 job boundary.'],
    research: 'Which event and finding revisions prove that reassessment ran once and that the earlier explanation is stale?',
    build: ['Run the existing D13 review path against the demo build and its configured supported database. Record the commit and migration.', 'Replay the saved Jammy rsync advisory change. Confirm the API returns before and after verdicts, evidence revision, updated priority and one unrelated finding.', 'Repeat the event to verify deduplication, then check history after a restart. Give Omar the finding ID and response for the P10 history view.'],
    deliverables: ['Callable D13 replay connected to the findings history view', 'Before and after results, duplicate-event check and test record for the demo database'],
    verify: ['In ERA, open the saved replay result and follow the source revision. Verify the unrelated finding stays stable and the history still loads after restart.'],
    handoff: 'Give Omar the real finding ID and history response. Use the integrated path for C16.'
  },
  {
    id: 'D15', owner: 'Mahrous', stream: 'data', kind: 'era', weight: 2,
    support: ['Amr', 'Shams'], workTypes: ['Research', 'Testing'], depends: ['D05', 'D09'],
    title: 'Verify the applicability cases used by the prototype',
    goal: 'Run a narrow acceptance check on the matcher that supplies the browser verdicts.',
    inputs: ['D15 vendor evidence review and existing gold set, the D05/D09 applicability boundary and the pinned evaluation revision.'],
    research: 'Which verdict or reason-code errors would change whether a real finding reaches the analyst queue?',
    build: ['Have Amr or Shams review one Affected, one Not Affected and one Unknown case independently of the matcher output. Map each expected verdict and evidence reference to an importable input.', 'Run the cases through the pinned matcher and check the actual UI findings and action eligibility. Correct or flag any mismatch in the demo path.'],
    deliverables: ['Executable smoke input and expected source-backed verdicts for the demo build', 'Observed verdicts and action eligibility from the same application run'],
    verify: ['Replay the three cases. Affected and eligible evidence reaches the queue, Not Affected carries no action, and Unknown carries a concrete evidence gap.'],
    handoff: 'Give C16 the runnable inputs and observed results. Raise any case that changes the triage decision before release.'
  },
  {
    id: 'C16', owner: 'Mahrous', stream: 'cyber', kind: 'era', weight: 2,
    support: ['Shams', 'Amr', 'Omar'], workTypes: ['Integration', 'Testing'], depends: ['D12', 'D13', 'D14', 'D15', 'C24', 'P10', 'A10'],
    title: 'Release and verify the ERA Working Prototype',
    goal: 'Make one browser walkthrough runnable by another teammate using approved Jammy evidence.',
    inputs: ['The saved D12 Jammy run, the D13 review branch, Shams’s scoped runtime and Amr’s reviewed fix evidence.'],
    research: 'Which evidence revision changed the priority or verdict and which findings were unaffected by the update?',
    build: ['Pin the integrated API and UI revision. Start it with the demo database and local AI service. Test the exact browser URL on the demonstration workstation.', 'Import a sanitized approved Jammy inventory and show the findings, ranked groups and vendor evidence. Open the saved rsync advisory replay as a labelled event and verify the before and after history.', 'On one finding, run the classifier and ask a grounded question in the chatbot. Check one unsupported question, then restart and repeat the walkthrough with another teammate driving.'],
    deliverables: ['Pinned working build, browser URL and tested local startup steps', 'Approved Jammy input and source manifest with the saved replay identified', 'Observed pass or pending result for every browser acceptance step'],
    verify: ['A teammate opens the actual ERA app, drives the workflow and inspects the same evidence chain. An unavailable component or a standalone check counts as pending integration.'],
    handoff: 'Share the tested URL, inputs and startup steps with the five-person team.'
  },
  {
    id: 'D03', owner: 'Amr', stream: 'data', kind: 'era', weight: 3,
    support: ['Shams', 'Omar'], workTypes: ['Build', 'Testing'], depends: ['D02'],
    title: 'Import the advisory records used by the real Jammy run',
    goal: 'Load source-backed advisory records ERA can match and display in the prototype.',
    inputs: ['Existing NVD/CVE collection, CISA KEV and dated FIRST EPSS source handling.'],
    research: 'Which source revisions can be rebuilt reliably and which historical fields have trustworthy availability timestamps?',
    build: ['Select a small real Jammy advisory subset from the approved inventory. Reuse ingestion to import canonical records with source IDs, captured revisions and vendor links.', 'Export the machine-readable demo records and their source manifest. Repeat the import and verify record IDs and evidence links.', 'Share the frozen source snapshots separately for CET433 data work.'],
    deliverables: ['Importable Jammy advisory data and an executable import or replay command', 'Provenance manifest and a real finding tied to an imported record'],
    verify: ['Re-import the bundle and open the matching finding in ERA. Trace its record ID and revision to the pinned source.'],
    handoff: 'Give Shams and Omar the importable starter batch and manifest, and share the larger source snapshots for course datasets.'
  },
  {
    id: 'D11', track: 'enrichment', owner: 'Amr', stream: 'data', kind: 'era', weight: 2,
    support: ['Shams', 'Mahrous'], workTypes: ['Build', 'Testing'], depends: ['D02'],
    title: 'Feed dated KEV and EPSS signals into the shared data bundle',
    goal: 'Supply dated signals and explicit missing values to the same finding or scoring contract.',
    inputs: ['The existing D11 source adapters and the course observation window.'],
    research: 'Which KEV observation dates and archived EPSS snapshots can be traced to published source versions?',
    build: ['Reuse D11 source adapters for dated KEV observations and EPSS scores. Join by canonical CVE ID and record the source revision and date.', 'Pass one available dated result and one missing result through the consuming contract. Keep a missing signal explicit and let the D12 queue continue.'],
    deliverables: ['Runnable D11 export, machine-readable signal rows and source versions'],
    verify: ['A consumer traces one populated result to its source. A missing result stays missing and ranking still runs.'],
    handoff: 'Attach the rows to Amr’s shared bundle for Shams and Mahrous. Wire to P10 where its current contract supports them.'
  },
  {
    id: 'D14', owner: 'Amr', stream: 'data', kind: 'era', weight: 3,
    support: ['Mahrous', 'Hams'], workTypes: ['Build', 'Testing'], depends: ['D05'],
    title: 'Wire the verified Jammy fix and evidence gap into ERA',
    goal: 'Make the fix behind a real grouped action traceable to the exact Ubuntu advisory.',
    inputs: ['Ubuntu advisories and fixed versions, approved Jammy package evidence and the existing D05 and D14 formats.'],
    research: 'When do several findings share one verified fix and when do release or version differences require separate actions?',
    build: ['Produce normalized Jammy fix records with source package, release, fixed version, advisory identifier and evidence reference.', 'Use the records in D12 grouping and in the P10 evidence view. Include one compatible fix and one withheld case with an explicit gap.', 'Pass the same reviewed excerpt and revision to Hams for the grounded chatbot example.'],
    deliverables: ['Machine-readable fix records consumed by D12 and P10', 'One traceable eligible fix and one withheld case with a source or explicit missing field'],
    verify: ['Open the eligible action and its precise source from ERA. Check that the withheld case remains visible and has no eligible action.'],
    handoff: 'Give Mahrous the fix records, Omar the evidence links and Hams the reviewed passages.'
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
    title: 'Run approved Jammy inventory through the assessment pipeline',
    goal: 'Produce real assessment findings and runtime states the ERA app can display.',
    inputs: ['The approved Jammy VM or its labelled replay bundle, C05 inventory, the existing job ledger interface and known advisory revisions.'],
    research: 'Which runtime states should the analyst see when collection is stale, an input is missing or a job is interrupted?',
    build: ['Wrap the existing read-only inventory or sanitized import, validation and assessment under one command or job. Keep a stable run ID, evidence revision, input digest and status.', 'Return machine-readable findings and status to P10. Include one completed run and one failed or stale input.', 'Replay the same input and verify stable result identities and clear timestamps.'],
    deliverables: ['Executable C24 entry point feeding P10', 'Real approved Jammy findings, run manifest and invalid-input response'],
    verify: ['Repeat the run on the same evidence and open its findings in ERA. The invalid input yields a visible failure while preserving the last completed run.'],
    handoff: 'Send Omar the runnable entry point and real outputs. Send Mahrous the sanitized input and captured run identity for C16.'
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
  ['Wed 9 Dec, 20:00', 'Agree the Jammy run and response shapes. Show one imported finding in ERA and call both AI interfaces locally.'],
  ['Thu 10 Dec, 20:00', 'Connect ranked actions, evidence links, type and impact, and grounded chat in the same build. Show the runtime failure state.'],
  ['Fri 11 Dec, 20:00', 'Run the complete walkthrough including the rsync replay and restart. Fix issues that stop a teammate completing the flow.'],
  [sprintTwo.deadline, 'A second teammate drives the browser walkthrough. Share the tested URL and pinned build with pass or pending status for each step.']
];

function sprintTwoOwnerTasks(owner) {
  return sprintTwoTasks.filter(task => task.owner === owner);
}

function sprintTwoParallelCards(owner, selected) {
  const parallel = sprintTwoOwnerTasks(owner).filter(task => task.track);
  return [['enrichment', 'Parallel data enrichment'], ['coursework', 'CET433 coursework']].map(([track, title]) => {
    const rows = parallel.filter(task => task.track === track);
    return rows.length ? '<div class="section-head"><h2>' + title + '</h2></div>' + rows.map(task => sprintTwoTaskCard(task, task === selected)).join('') : '';
  }).join('');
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
      ${sprintTwoOwnerTasks(owner).filter(task => !task.track).map(task => sprintTwoTaskCard(task, task === selected)).join('') + sprintTwoParallelCards(owner, selected)}
      <details class="decision"><summary><h3>Team handoffs and checkpoints</h3></summary><div class="body"><p>${esc(profile.team)}</p>${checkpoints}</div></details>`;
  }
  const laneCards = people.map(([name, lane]) => {
    const rows = sprintTwoOwnerTasks(name);
    return `<article class="card week-owner"><h3>${name}</h3><p>${esc(lane.handoff)}</p>
      ${sprintTwoLinks(rows.map(task => task.id))}<p><a href="#sprint-02/${name}">Open ${name}’s sprint plan →</a></p></article>`;
  }).join('');
  return head + `<article class="card week-goal"><h2>What the team will ship</h2>
    <p>One ERA web app workflow on approved Jammy evidence. Import an inventory, inspect ranked findings and open the vendor evidence. Replay a saved advisory change, then classify and discuss the selected finding in the app.</p>
    <p><b>Starting point.</b> Reuse the saved D12 Jammy run, the D13 review path and the existing findings UI. Pin one integration revision and replace demo responses with actual inference and retrieval.</p>
    <p><b>Completion rule.</b> Every prototype package delivers executable code, data the app loads, or a working feature that can be shown through the walkthrough. Run CET433 coursework in parallel. Defer standalone experiments and larger reports.</p>
    <p><a class="button teal" href="${sprintWorkRoute('', 'both', sprintTwo.id)}">Open Sprint 02 in Execution</a> <a class="button soft" href="#sprint">Sprint 01</a> <a class="button soft" href="#delivery/week">Sprint 00</a></p></article>
    ${sprintTwoProductDemo()}
    <div class="section-head"><h2>Team work packages</h2></div><div class="week-owner-grid">${laneCards}</div>` +
    sprintTwoBacklogSummary() + sprintTwoCourseSummary() + `<div class="section-head"><h2>Meeting minutes</h2></div>
    <p>NM-01 records Mahrous’s D12 package grouping work. NM-02 records Omar’s A19 extraction comparison as a follow-up after Working Prototype acceptance. NM-03 records Shams’s C24 automated runtime.</p>
    ${sprintTwoLinks(['D12', 'A19', 'C24'])}
    <div class="section-head"><h2>Checkpoints</h2><a href="sprint-template.md">ERA sprint template</a></div>${checkpoints}
    <article class="card"><h2>Sprint acceptance</h2>${list(sprintTwoAcceptance)}</article>`;
}

function sprintTwoProductDemo() {
  return `<article class="card"><h2>Saturday browser walkthrough</h2>
    <p>Start the actual ERA web app and API on one workstation. Share its tested browser URL, startup steps and one approved Jammy input with the team.</p>
    ${table(['Operator action', 'Observable result', 'Delivery'], [
      ['Import inventory', 'ERA shows a real assessment run, timestamp and findings. Invalid input shows a failure and the last completed run stays available.', 'C24 / Shams, D03 / Amr, P10 / Omar'],
      ['Open a finding and its ranked action', 'View verdict, reason for priority, grouped eligible fix and the exact vendor source. An Unknown shows the missing evidence.', 'D12 and D15 / Mahrous, D14 / Amr, P10 / Omar'],
      ['Open the saved rsync advisory replay', 'ERA shows the earlier and updated result, the evidence revision and an unrelated finding that stays stable.', 'D13 / Mahrous, P10 / Omar'],
      ['Classify and ask a question on the same finding', 'ERA shows type and impact from inference. The local chatbot cites retrieved evidence and asks for a specific field when evidence is missing.', 'A04, A09 and A11 / Hams, A10 / Omar'],
      ['Restart and repeat', 'A second teammate starts the pinned build and drives the same walkthrough. Findings and revision history still load.', 'C16 / Mahrous, P10 / Omar']
    ])}
    <p>Use the D12 queue while course model scores are pending. If the VM is unavailable, use the approved captured inventory and show its capture date. Label the saved advisory replay and stop at review of proposed actions.</p>
    <p><b>Record what actually ran.</b> Each working step gets a result. Mark a disconnected or unavailable feature as pending. A standalone component can pass its own smoke check while its integration remains pending.</p>
    ${sprintTwoLinks(['C16', 'P10', 'C24', 'D03', 'D12', 'D13', 'D14', 'D15', 'A04', 'A09', 'A11', 'A10'])}</article>`;
}

const sprintTwoAcceptance = [
  'A second teammate starts the pinned build and opens the tested ERA browser URL. They import approved Jammy evidence and confirm its capture time, run ID and findings.',
  'In the same app, show a ranked grouped fix with a vendor source, an Unknown with a specific evidence gap and the saved rsync before and after history.',
  'Open a finding and verify live classification and chat. Show type and impact, one cited answer and one explicit request for missing evidence.',
  'After restart, reopen the findings and history. Hand over the browser URL, startup steps, sanitized input and recorded pass or pending status for each step.'
];

function sprintTwoLinks(ids) {
  return '<div class="chips">' + ids.map(id => sprintTwoById[id]
    ? '<a class="chip" href="#sprint-02/' + id + '">' + esc(id) + '</a>'
    : '<a class="chip" href="#work/' + id + '">' + esc(id) + '</a>').join('') + '</div>';
}

function sprintTwoBacklogSummary() {
  const scope = [
    ['Sprint 01 continuation', ['D03', 'D12', 'D13', 'D14', 'D15', 'P10']],
    ['Existing packages with Sprint 02 deliverables', ['C16', 'A04', 'A09', 'A10', 'A11']],
    ['New work in the existing categories', ['C24']],
    ['CET433 coursework in parallel', ['D19', 'D20', 'A18']],
    ['Data enrichment in parallel', ['D11']],
    ['After Working Prototype acceptance', ['A05', 'A08', 'A13', 'A15', 'A19', 'D21']],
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
    outcome: sprintTwo.lanes[owner].demoContribution,
    profile: sprintTwo.lanes[owner],
    start: sprintTwoOwnerTasks(owner).filter(task => !task.track).slice(0, 2).map(task => ({ id: task.id, title: task.title, href: href(task.id) })),
    questions,
    ownedHref: sprintWorkRoute(owner, 'owned', sprintTwo.id),
    supportHref: sprintWorkRoute(owner, 'support', sprintTwo.id),
    backlogHref: '#work/owned-' + owner
  });
}

function sprintTwoTaskCard(task, open = false) {
  const guide = sprintTwoMvpAiGuides[task.id] || sprintTwoGuides[task.id];
  const original = originalExecutionTasks[task.id];
  const scope = task.deferred ? 'After Working Prototype acceptance' : task.track === 'enrichment' ? 'Parallel data enrichment' : original ? (sprintOneTaskIds.has(task.id) ? 'Sprint 01 continuation' : 'Existing backlog task') : 'New backlog task';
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
