'use strict';

const sprintTwo = {
  id: 'sprint-02',
  label: 'Sprint 02',
  phase: 'Working Prototype',
  title: 'Sprint 02 - ERA Working Prototype',
  goal: 'Run ERA in the browser from approved network discovery to authenticated inventory, a reviewed Patch Plan, a verified Ubuntu patch and visible AI assistance.',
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
      demoContribution: 'Show why the selected action is eligible, what was approved and how the finding changed after fresh verification.',
      heading: 'Own the Patch Plan and verify the end-to-end browser flow.',
      role: 'Own the D12 ranked queue and version-bound Patch Plan, D13 reassessment, D15 applicability checks and C16 browser acceptance.',
      team: 'Review scope and plan binding with Shams and Amr. Give Omar the plan contract and review the integrated run and evidence with him.',
      handoff: 'A working ranked queue and Patch Plan plus the C16 evidence chain from discovery to verified patch.',
      skills: 'Temporal evaluation, patch grouping, risk policy and reproducibility.',
      waiting: 'Use the existing Jammy finding and D12 queue to build one reviewable plan. Agree what forces reapproval before the first pilot.',
      acceptance: 'From the browser, trace one asset, approved plan, exact applied version and independent verification evidence.'
    },
    Shams: {
      demoContribution: 'Start with a network observation and prove what changed on the enrolled VM after the approved patch.',
      heading: 'Discover assets, collect versions and independently verify the pilot.',
      role: 'Own C24 for agentless network discovery, authenticated Ubuntu inventory and independent post-patch verification. Keep D19 and D20 on the CET433 track.',
      team: 'Agree the approved source with Mahrous. Give Omar real discovery and inventory results. Collect fresh evidence after Amr\'s approved pilot.',
      handoff: 'A runnable discovery and inventory job with actual asset records, plus a separate post-patch inventory and health result.',
      skills: 'Data provenance, temporal leakage checks, metrics, drift and runtime testing.',
      waiting: 'Pick one approved lab DHCP or network controller export. Pair its Ubuntu asset with the existing C05 inventory connector and give Omar a real job response.',
      acceptance: 'ERA shows a discovered asset, verified versions on the enrolled VM, Inventory pending for an unenrolled device and a separate verification result after Apply.'
    },
    Omar: {
      demoContribution: 'Show the real app from discovery to verification, including what the AI adds to a finding.',
      heading: 'Connect Discovery, Assets, Patch Plan and AI in the ERA app.',
      role: 'Extend the P10 and P06 integration for discovery, inventory, findings and patch status. In A10 integrate Hams\'s classifier, chat and Finding Brief. Keep A18 on the CET433 track.',
      team: 'Use Shams\'s real runtime, Mahrous\'s plan and Amr\'s runner outcomes through the existing platform boundary. Use the existing Hams interfaces and connect the new brief action alongside them.',
      handoff: 'One pinned ERA build where a teammate can use the discovery, assets, patch and AI features through the browser.',
      skills: 'Tabular ML, temporal cross-validation, SHAP, typed API integration and source extraction evaluation.',
      waiting: 'Start from the existing Assets integration. Agree the first real C24 job response and D12 plan shape. Continue connecting Hams\'s existing AI features in parallel.',
      acceptance: 'A teammate uses one browser view to see discovery, authentic inventory, Patch Plan, approval and independent verification. Classifier, chat and Finding Brief work on a real finding.'
    },
    Hams: {
      demoContribution: 'Show three distinct AI actions on a finding in ERA, with real inference and generation.',
      heading: 'Show live classification, grounded chat and an AI Finding Brief.',
      role: 'Own A04 inference, A09 local LLM and retrieval, A11 validation and abstention, and A13 Finding Brief generation.',
      team: 'Use the classifier and chatbot interfaces already shared with Omar. Add the brief as a separate read-only action sharing the local model and retrieval. Mahrous checks all three on the integrated build.',
      handoff: 'Runnable classifier, chat and brief generation with real finding responses that Omar can display through A10.',
      skills: 'Grounded retrieval, citation validation, human evaluation and local model latency.',
      waiting: 'Continue A04 and A09. Once a real finding runs through both, generate a short Finding Brief from the same evidence and hand Omar its response shape.',
      acceptance: 'The browser displays type and impact from the classifier, answers a typed question with a real citation and generates a brief with impact and a next review step. A missing source yields an explicit gap.'
    },
    Amr: {
      demoContribution: 'Show the exact eligible fix, the approved package update and the runner outcome feeding the verification step.',
      heading: 'Turn vendor evidence into a real, approved Ubuntu patch outcome.',
      role: 'Own D03 advisory intake, D14 candidate eligibility and execution of the approved one-package lab pilot, and parallel D11 threat data enrichment.',
      team: 'Give Hams the reviewed source passages and Mahrous the exact vendor-fixed version. Use Omar\'s runner boundary and hand the result to Shams for independent checks.',
      handoff: 'Importable advisory records, one reviewed Jammy package fix and the actual approved pilot outcome.',
      skills: 'Source revisions, temporal provenance, Ubuntu fix evidence and reproducible ingestion.',
      waiting: 'Pick one eligible fix from the existing Jammy inventory. Check the fixed version and package source, then agree the disposable VM, snapshot and plan with Mahrous.',
      acceptance: 'ERA links the exact advisory and shows the approved pilot outcome. Applied stays distinct from Verified until Shams checks the version and health.'
    }
  }
};

const sprintTwoPackages = [
  ...sprintTwoMvpAi,
  {
    id: 'D12', meetingNote: 'NM-01', owner: 'Mahrous', stream: 'data', kind: 'course', weight: 6, stretchWeight: 2,
    support: ['Shams', 'Omar', 'Amr'], workTypes: ['Build', 'Research', 'Testing'], depends: ['D09'],
    title: 'Ship ranked actions and an evidence-bound Patch Plan',
    goal: 'Turn the ranked eligible Jammy fix into a reviewable, version-bound Patch Plan the ERA app can display and approve.',
    inputs: ['Existing ranking policy and D14 fix records, C24 package evidence, and C10 approval policy.', 'D09 applicability and P10 plan and finding interfaces.'],
    research: 'Which matching evidence makes a grouped action safe to propose, and which inventory changes should invalidate its plan or approval?',
    build: ['Reuse D12 ranking, deterministic ties and package grouping. Keep finding IDs and evidence references with each action and keep Unknown or conflicting evidence in review.', 'Build a C10-style Patch Plan for one eligible Lab VM and one package. Bind asset ID, installed version, fixed version, finding and advisory revision, preflight checks, recovery reference and approval expiry.', 'Share the versioned plan with P10 and the pilot owner. A changed target, package version or evidence revision requires a fresh plan and approval. Retain the CVSS baseline for CET433.'],
    deliverables: ['Callable D12 ranked queue and grouped action output', 'Version-bound Patch Plan that P10 can review and the pilot can consume after approval'],
    verify: ['Open the plan from a real finding. Check that Unknown or incompatible cases do not enter the eligible queue. Recheck scope, installed version and the approval before the pilot accepts the plan.'],
    stretch: 'Run the PDF stretch on the same eligible findings. Apply a versioned asset-criticality rule to frozen CVE scores, show why ranks moved, and preserve the existing applicability gates. Use a real Jammy row and a clearly labelled second asset profile.',
    handoff: 'Give Omar the plan payload and approval states, and Amr the exact approved plan for the lab pilot.'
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
    title: 'Add Discovery, Assets and Patch Plan to the ERA web app',
    goal: 'Use the existing integration to show one actual network observation, authenticated inventory, its findings and the full patch pilot status in the browser.',
    inputs: ['The P06 integration and existing Assets API and UI, C24 runtime results and C03 identity.', 'D12 ranking and Patch Plan, D13 finding history, D14 reviewed fix evidence and P08/P12 runner and campaign boundaries.'],
    research: 'Which provenance and state fields help the operator distinguish discovered, inventoried, awaiting approval, applied and independently verified?',
    build: ['Extend the existing P06 Assets screen and API. Add a network discovery run entry point backed by the approved lab input and existing job boundary. Show assets, discovery source, last seen and run status.', 'Bind the C24 inventory result to the same asset. Show OS and package versions only where collected and display Inventory pending, collection failure or stale data where appropriate.', 'Use the same finding screen for the ranked action, vendor evidence and D13 history. Add the D12 Patch Plan preview, explicit approval and the C11 pilot result through the existing P08/P12 boundary.', 'Render Applied and Verified as separate states. Resolve Verified from the independent C24 verification evidence and reassessed finding. Preserve the finding ID and A10 classifier and chat contracts.'],
    deliverables: ['Working Discovery and Assets flow connected to real C24 records', 'Browser Patch Plan, approval and pilot status on the same finding', 'Tested browser URL, pinned revision and observable failure and verification states'],
    verify: ['Start a lab discovery run from ERA and open an asset, its collected inventory and its finding. An unenrolled newly discovered asset exposes no inferred versions.', 'Open the Patch Plan bound to the target and evidence revision. An unapproved, expired or changed plan stays blocked. Verify the state after restart using the real runner result and fresh evidence.'],
    handoff: 'Give Shams the asset and job integration points, give Amr the approved runner interface, and send Mahrous a pinned build and browser URL for C16.'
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
    title: 'Verify the Working Prototype from network discovery to verified patch',
    goal: 'Have a second teammate complete the Discovery, Inventory, Finding, Patch Plan, approved Apply and Verify flow in the browser on one Lab VM.',
    inputs: ['Approved C01 lab scope, disposable Ubuntu VM and recovery snapshot, C24/P10 integrated build, D12 plan, D14 pilot and D13 evidence history.', 'Existing A10 classifier, chatbot and A13 Finding Brief for the same workflow.'],
    research: 'Which evidence proves each step occurred on the same asset, and which outcomes must remain blocked or unverified?',
    build: ['Start the pinned build and the approved lab discovery input. Trace a newly discovered asset through Assets, fresh authenticated inventory and the resulting finding.', 'Open the grouped fix and source, approve the version-bound Patch Plan as an authorized reviewer and run the one-package lab pilot. Re-read the version and service health using the independent C24 run, then show the recalculated finding and final status.', 'Check the saved rsync advisory replay and the AI classifier, chatbot and Finding Brief on the same integrated build. Restart and have a second teammate repeat the walkthrough on reset lab state. If only the retained trail is available, record that as evidence review for the affected steps.'],
    deliverables: ['Pinned build and tested browser URL', 'Linked discovery, inventory, plan, approval, execution and independent verification evidence for one asset', 'Observed pass or blocked result for each walkthrough step'],
    verify: ['The second operator can trace the same asset ID through the whole workflow. Applied stays distinct from Verified. Preview, saved replay and install logs alone do not count as a verified patch.'],
    handoff: 'Share the browser URL and the recorded per-step acceptance results. If a live prerequisite is blocked, retain evidence for completed steps and record the exact blocker for the pilot.'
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
    title: 'Provide vendor fix evidence and run the approved Ubuntu patch pilot',
    goal: 'Prove one release-specific Ubuntu fix with vendor evidence and produce a real execution outcome for the ERA app.',
    inputs: ['Ubuntu vendor advisory and fixed version, approved disposable Jammy VM with a recovery snapshot, C24 baseline inventory and a signed-off D12/C10 plan.', 'C09 eligibility, C11 pilot, C12 outcome and recovery handling and the existing P08/P12 job boundary.'],
    research: 'Does the vendor-fixed package version apply to this exact Ubuntu release and is it available from the approved package source?',
    build: ['Produce the versioned Jammy fix record with source package, release, fixed version and exact advisory reference. Give Hams the same reviewed excerpts for the existing chatbot cases.', 'Run the C09 preflight and C11 pilot on one disposable approved Lab VM with a recovery snapshot. Recheck target, plan binding and current version before changing the single approved package through the Ubuntu package manager.', 'Return the actual runner result and any reboot, interruption or uncertain outcome to P10. Keep any unavailable prerequisite visible as blocked. Hand off to Shams for independent verification.'],
    deliverables: ['Machine-readable vendor fix evidence and a withheld example', 'Runnable, approval-gated lab pilot for one package and its actual outcome with the linked plan ID'],
    verify: ['The exact eligible fix resolves to a vendor advisory. An unapproved or stale plan cannot run. A successful install is recorded as Applied until independent evidence verifies the fix.'],
    handoff: 'Give Mahrous and Omar the reviewed fix record and pilot result. Give Hams the source excerpt and Shams the run identifier for verification.'
  },
  {
    id: 'A11', owner: 'Hams', stream: 'ai', kind: 'era', weight: 2,
    support: ['Amr', 'Mahrous'], workTypes: ['Build', 'Integration'], depends: ['A09', 'D14'],
    title: 'Show grounded AI answers and a working missing-evidence state',
    goal: 'Make the live assistant cite a supported answer and show a specific next evidence request when the local sources are incomplete.',
    inputs: ['Existing A09 retrieval and reply contract, the D14 reviewed source excerpts and one real finding with incomplete evidence.'],
    research: 'Which evidence gap should change the question the AI asks back, and which answer or plan claims should be withheld?',
    build: ['Return one supported answer and one targeted evidence request through the existing A09 response shape. Validate that the cited source supports the claim for the selected evidence revision.', 'Expose one concrete missing field in the app and keep unsupported fix claims out of both chat and the A13 Finding Brief.', 'Test the same finding through A10 in answered, insufficient-evidence and unavailable runtime states.'],
    deliverables: ['Live cited answer and missing-evidence state through the existing AI interface', 'Evidence checks powering chat and the proposed Finding Brief'],
    verify: ['Open the citation for a supported answer. Ask a question that lacks sufficient evidence and confirm the UI reports the actual missing field.'],
    handoff: 'Hams supplies working responses and validators. Omar displays them through A10.'
  },
  {
    id: 'A13', owner: 'Hams', stream: 'ai', kind: 'era', weight: 3,
    support: ['Omar', 'Mahrous', 'Amr'], workTypes: ['Build', 'Integration', 'Testing'], depends: ['A04', 'A09', 'A11'],
    title: 'Ship an AI Finding Brief in the live ERA findings view',
    goal: 'Generate an on-demand analyst brief on an actual Jammy finding from the same local model and retrieval pipeline.',
    inputs: ['A04 description classification, A09 local chat and retrieval, A11 validation and an existing P10 finding with a stable ID.'],
    research: 'Which short summary helps a reviewer understand impact and decide what to inspect next, and what should appear when the source is incomplete?',
    build: ['Build a callable Generate Finding Brief action that accepts the selected finding and retrieves its evidence using the existing A09 path.', 'Return a short plain-language finding summary, likely impact based on available evidence, and one next review step. Include source links and identify evidence gaps. Keep the canonical verdict, priority and Patch Plan intact.', 'Give Omar the brief response to display in the same finding view through A10. Handle loading, unavailable and insufficient-evidence states. Exercise the deployed view on a supported and an incomplete case.'],
    deliverables: ['Runnable Finding Brief generation on real findings with a stable response shape', 'Integrated Generate Finding Brief action and visible result on the ERA finding page'],
    verify: ['Generate a brief from a real finding in the browser, compare key claims to the opened sources, and repeat using incomplete evidence. The response identifies the gap and creates no patch or approval.'],
    handoff: 'Hams owns the callable brief and expected results. Omar owns its browser interaction through A10. Mahrous checks it during C16.'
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
    title: 'Run network discovery, Ubuntu inventory and independent verification',
    goal: 'Turn approved network observations into tracked assets, collect package evidence on enrolled Ubuntu VMs and produce fresh verification after the patch pilot.',
    inputs: ['C01 approved lab scope and a lab DHCP lease table or network controller export.', 'C03 asset identity, C04 discovery, C05 authenticated inventory and the existing C24 runtime and job contract.', 'C13 independent verification and the agreed health check for the pilot VM.'],
    research: 'Which network observations are reliable enough for an asset record, and what evidence is required before claiming an installed package version or a verified fix?',
    build: ['Ingest an approved lab DHCP lease table or network controller export as the first network discovery source. Normalize the source, address or device identifier, last-seen time and run ID. Reuse C03 identity and retain uncertain associations for review.', 'Show a discovered device without an enrollment as Inventory pending. Collect OS and installed packages from an enrolled Ubuntu VM with the existing read-only C05 connector. Store collection time, outcome and evidence revision separately from discovery.', 'Send assets, inventory and assessment status to Omar using the existing app integration contract. On retry preserve the asset identity, previous good evidence and the recorded failure or stale state.', 'After the pilot reports installation, run a fresh read-only collection and the agreed service health check. Send the observed package version and health result for C08/D13 reassessment and C16 verification.'],
    deliverables: ['Runnable C24 discovery and inventory job using real approved lab evidence', 'Asset observations, inventory and run states consumed by P10', 'Fresh post-patch inventory and service health evidence for the pilot'],
    verify: ['In ERA, a real network observation becomes an Asset. An enrolled VM shows versions from C05 and a discovery-only asset shows Inventory pending.', 'A retry does not duplicate a known asset. An expired or failed collection leaves the prior evidence visible with its original timestamp.', 'A successful install with missing or failing independent checks stays Verification pending or Verification failed.'],
    handoff: 'Give Omar the existing asset, inventory and job contract examples. Give Amr and Mahrous the baseline and independently collected post-patch evidence.'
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
const sprintTwoCurrentAiIds = new Set(['A04', 'A09', 'A10', 'A11', 'A13']);
const sprintTwoCheckpoints = [
  ['Wed 9 Dec, 20:00', 'Agree the approved lab network source and asset and job shape. Put the first real discovery record in Assets. Keep classifier and chat integration moving.'],
  ['Thu 10 Dec, 20:00', 'Show authenticated inventory, a ranked finding and its Patch Plan in ERA. Connect the patch status and the first generated Finding Brief.'],
  ['Fri 11 Dec, 20:00', 'Rehearse one approved disposable VM patch and independent verification. Fix blockers that stop the browser walkthrough.'],
  [sprintTwo.deadline, 'A second teammate drives the browser walkthrough. Share the tested URL, pinned build and the result for each step.']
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
    <p>One ERA app workflow on an approved Lab VM. Start with network discovery, open the host and its authenticated inventory, review the ranked finding and Patch Plan, approve and apply one Ubuntu package update, and verify it with fresh evidence.</p>
    <p><b>Discovery design.</b> Use an approved lab DHCP lease table or network controller feed as the first network source. If direct access is unavailable, run the same ingestion from its dated export and label the source as an import. Asset visibility works without an endpoint agent. Use authenticated collection only for enrolled Ubuntu systems. Additional device types remain visible with the evidence available.</p>
    <p><b>Build on the current app.</b> Extend the existing Assets integration and preserve the classifier and chatbot contracts. Run the prototype and CET433 coursework in parallel.</p>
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
    <p>Use the actual ERA app on one demo workstation, an approved discovery source and one disposable Ubuntu Jammy VM.</p>
    ${table(['Operator action', 'Observable result', 'Delivery'], [
      ['Run Network Discovery and open Assets', 'An approved network observation becomes an Asset with its source and last-seen time. An unenrolled device shows Inventory pending.', 'C24 / Shams, P10 / Omar'],
      ['Collect Inventory and open a Finding', 'The enrolled VM shows fresh OS and package versions, an applicability verdict and a ranked action with exact vendor evidence.', 'C24 / Shams, D03 and D14 / Amr, P10 / Omar'],
      ['Review and approve a Patch Plan', 'The browser shows the target, installed and fixed versions, evidence revision and approval state for one supported package.', 'D12 / Mahrous, D14 / Amr, P10 / Omar'],
      ['Apply and Verify', 'The runner returns the actual one-package lab outcome. A fresh collection, service health and matching reassessment drive Verified.', 'D14 / Amr, C24 / Shams, D13 and C16 / Mahrous, P10 / Omar'],
      ['Use the AI on a real finding', 'See classifier type and impact, ask a grounded question and generate a short Finding Brief with impact, a next review step and linked evidence.', 'A04, A09, A11 and A13 / Hams, A10 / Omar'],
      ['Restart and inspect history', 'A teammate can use the pinned build and inspect the run and verdict history, including the separately labelled rsync advisory replay.', 'C16 / Mahrous, P10 / Omar']
    ])}
    <p><b>Acceptance evidence.</b> Scope, approval, recovery snapshot, installed version and service health must be confirmed for the lab pilot. When a step is blocked, report its actual state. Keep preview, advisory replay, Applied and Verified distinguishable.</p>
    ${sprintTwoLinks(['C24', 'P10', 'D12', 'D14', 'D13', 'C16', 'A04', 'A09', 'A11', 'A13', 'A10'])}</article>`;
}

const sprintTwoAcceptance = [
  'A teammate starts the pinned build, runs Network Discovery from an approved lab source and opens the resulting asset and its authenticated Ubuntu inventory in ERA.',
  'The same asset has a real finding with a ranked action, vendor source and version-bound Patch Plan. An unenrolled discovery record shows Inventory pending.',
  'An authorized operator approves and applies one exact package plan on the disposable Lab VM. ERA shows Applied until fresh inventory, service health and reassessment support Verified.',
  'Live AI shows classifier tags, a cited chat answer and an on-demand Finding Brief. The AI UI reports missing evidence when the selected finding lacks support.',
  'After restart, inspect the persisted result and saved rsync advisory replay. Record any blocked step and retain the independent verification evidence.'
];

function sprintTwoLinks(ids) {
  return '<div class="chips">' + ids.map(id => sprintTwoById[id]
    ? '<a class="chip" href="#sprint-02/' + id + '">' + esc(id) + '</a>'
    : '<a class="chip" href="#work/' + id + '">' + esc(id) + '</a>').join('') + '</div>';
}

function sprintTwoBacklogSummary() {
  const scope = [
    ['Sprint 01 continuation', ['D03', 'D12', 'D13', 'D14', 'D15', 'P10']],
    ['Existing packages with Sprint 02 deliverables', ['C16', 'A04', 'A09', 'A10', 'A11', 'A13']],
    ['New work in the existing categories', ['C24']],
    ['CET433 coursework in parallel', ['D19', 'D20', 'A18']],
    ['Data enrichment in parallel', ['D11']],
    ['Referenced project tasks', ['C01', 'C04', 'C05', 'P06', 'C09', 'C10', 'C11', 'C13', 'P08', 'P12']],
    ['After Working Prototype acceptance', ['A05', 'A08', 'A15', 'A19', 'D21']],
    ['Check at kickoff', ['D16', 'A17']]
  ];
  return `<div class="section-head"><h2>Project backlog and Sprint 02 scope</h2></div>
    <div class="table-wrap"><table><thead><tr><th scope="col">Work in this sprint</th><th scope="col">Backlog packages</th></tr></thead>
    <tbody>${scope.map(([label, ids]) => `<tr><th scope="row">${esc(label)}</th><td>${sprintTwoLinks(ids)}</td></tr>`).join('')}</tbody></table></div>
    <p>D13 provides the reassessment evidence. D15 provides independent matching evidence for C16. Review D16 source freshness when the demo depends on it. A17 retains its organization-scenario evaluation. A sprint entry records planned work. Confirm completion against accepted outputs.</p>`;
}

function sprintTwoCourseSummary() {
  return '<div class="section-head"><h2>CET433 Project 3 · AI Vulnerability Prioritization</h2><a href="#ai-prioritization">Open the course delivery plan</a></div>' +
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
