'use strict';

function aiPrioritizationView() {
  return heading(
    'CET433 / SELECTED TOPIC',
    'AI Vulnerability Prioritization',
    'Upload an asset list, rank the eligible findings using a trained model, then show how asset criticality and a fixed maintenance budget change the proposed work.'
  ) + `
    <article class="card week-goal">
      <h2>Course delivery and ERA integration</h2>
      <p><b>Internal course target</b> Saturday 12 December 2026, 18:00 Cairo time. Mahrous, Omar and Shams run the course demo and review the submission package. The instructor’s official due date is still unconfirmed.</p>
      <p><b>Sprint 02 review</b> ${esc(sprintTwo.deadline)}. Reuse the same D12 policy, P10 app route and source evidence where both tracks need them. Each track has its own acceptance check.</p>
      <p><a class="button soft" href="#sprint-02">Open Sprint 02</a></p>
    </article>
    <div class="section-head"><h2>Owners and shared tasks</h2></div>
    ${table(['Owner', 'Deliverable and acceptance'], [
      ['Mahrous', 'D12 — Implement CVSS-only scoring, keep applicability gates, and add the versioned asset-criticality rule. Show why one eligible finding moves when asset context is enabled.'],
      ['Omar', 'A18 and P10 — Train and tune three time-split pipelines, ship the selected model and connect it to Upload & Rank. A new asset list produces actual model scores or an explicit missing-score state.'],
      ['Shams', 'D19 and D20 — Freeze the point-in-time dataset and holdout, compare against EPSS, measure drift and assemble the defense results. Deliver the D21 budget comparison with Mahrous and Omar.'],
      ['Amr · source handoff', 'D03 and D11 — Supply the frozen advisory data and dated KEV and EPSS records. The course team owns the joins, evaluation and submission.']
    ])}
    ${sprintTwoLinks(['D12', 'A18', 'P10', 'D19', 'D20', 'D03', 'D11'])}
    <div class="section-head"><h2>What to ship</h2></div>
    ${table(['Deliverable', 'What a reviewer can open or run'], [
      ['Phase 1 · 8 marks', 'One-page problem and market case, sourced publication-time CVE features and KEV labels, leakage checks, and measured CVSS-only versus Logistic Regression baseline.'],
      ['Phase 2 · 12 marks', 'Logistic Regression, Random Forest and Gradient Boosting compared on chronological splits. Report Precision@Top 10%, precision, recall, F1, confusion matrices, dated EPSS comparison, year drift and SHAP examples. State the threshold, business metric and assumptions.'],
      ['Working ERA demo', 'Upload a previously unused approved asset list. Show an eligible ranked queue, model version, explanation and an explicit unavailable or missing-score state. Repeat the upload and verify that results are reproducible.'],
      ['PDF stretch · Asset Criticality', 'Toggle between model score and asset-aware ranking using the same eligible rows and frozen model scores. Show a rank change, the criticality input and the reason.'],
      ['Team bonus candidate · Patch Budget', 'Set a fixed action budget and compare per-CVE review with grouped package actions on the same ranked queue. Show distinct actions, covered findings and remaining findings. Course acceptance uses the recorded queue and does not require running patches. Extra marks depend on instructor approval.'],
      ['Submission package', 'Runnable Colab, shared GitHub repo and README, 10–15-page report, demo, a 10-minute talk per phase and individual contributions.']
    ])}
    <div class="section-head"><h2>Course checkpoints · Cairo time</h2></div>
    ${table(['Target', 'Evidence due'], [
      ['Wed 9 Dec', 'Freeze the sources, label window, feature cutoff, split and CVSS baseline contract. Agree the upload schema and model output.'],
      ['Thu 10 Dec', 'Train the three pipelines and connect the first real inference path to ERA. Freeze the chosen model and threshold before scoring the holdout.'],
      ['Fri 11 Dec', 'Run the held-out scorecard, complete the Asset Criticality stretch and rehearse the upload demo. Add Patch Budget once the evaluated queue is ready.'],
      ['Sat 12 Dec · 18:00', 'A teammate runs a fresh upload, reproduces the rank change, confirms the available bonus output and checks the submission package.']
    ])}
    <p class="tagline">Course requirements are based on CET433 Project Ideas, pp. 1–2, 5 and 11.</p>
  `;
}

