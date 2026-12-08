'use strict';

function readingTaskCard(t,open=false){
 if(t.id==='C03')return c03TaskCard(t,open).replace('data-clarity-pilot="C03"','data-task-brief="C03"').replace('Presentation trial on C03. After reading,','Check your understanding. After reading,');
 const r=TASK_CLARITY_ROWS[t.id];if(!r)throw Error('Missing task explanation: '+t.id);
 const [headline,problem,situations,delivery,research,start,choices,improvement]=r;
 const supporters=t.support.length>1?t.support.slice(0,-1).join(', ')+' and '+t.support.at(-1):t.support[0];
 const original=referenceTaskCard(t,open),marker='<div class="task-body">',bodyStart=original.indexOf(marker);
 const support=executionSection('Support & handoff '+fieldTag(t,'supportContributions'),'Who helps, when they join and what they deliver',supportTable(t));
 const technical=original.slice(bodyStart+marker.length,original.lastIndexOf('</div></details>'))
  .replace(simpleTaskGuide(t),'').replace(taskGrowthSection(t),'')
  .replace(support,`<div id="task-handoff-${t.id}" class="task-section-anchor">${support}</div>`)
  .replace('Numbered actions and implementation details','Suggested route; adapt the method while meeting the agreed contract')
  .replace('Implementation steps '+fieldTag(t,'implementationSteps'),'Suggested implementation route '+fieldTag(t,'implementationSteps'));
 const target=(section,label,button=false)=>`<a ${button?'class="button soft" ':''}href="#task-${section}-${t.id}" data-task-section="task-${section}-${t.id}">${label}</a>`;
 return original.slice(0,bodyStart)+`<div class="task-body clarity-pilot" data-task-brief="${t.id}">
 <header class="clarity-intro"><span class="kicker">UNDERSTAND THE TASK · ${t.id}</span><h2>${esc(headline)}</h2><p><b>${esc(t.owner)}</b> coordinates this delivery${t.support.length?`, with ${esc(supporters)} contributing the agreed inputs and reviews`:''}.</p></header>
 <nav class="task-section-nav" aria-label="${t.id} reading guide">${[['purpose','The problem'],['delivery','Enough to deliver'],['investigate','Questions to explore'],['technical','Technical reference']].map(([id,label])=>target(id,label)).join('')}</nav>
 <section id="task-purpose-${t.id}" class="clarity-reading task-section-anchor"><h3>The problem you are solving</h3><p>${esc(problem)}</p><div class="clarity-example"><h4>Picture these two situations</h4>${situations.map(s=>`<p>${esc(s)}</p>`).join('')}<small>These are design situations to investigate, not collected observations or finished test results.</small></div></section>
 <section id="task-delivery-${t.id}" class="clarity-reading task-section-anchor"><span class="kicker">REQUIRED DELIVERY</span><h3>What is enough to complete ${t.id}?</h3><p>${esc(delivery)}</p><ul><li><b>The complete package:</b> deliver the files and research/review artifacts named in the output reference, or document equivalent paths where the contract permits.</li><li><b>Evidence it works:</b> run the listed checks, save the inputs/revisions and observed outcomes, and disclose failures or checks not run. Proposed examples do not count as completed tests.</li><li><b>A reviewed handoff:</b> use the named support/reviewer contributions and record their findings and disposition. Resolve acceptance blockers before declaring completion.</li></ul><p class="clarity-finish"><b>You can stop at this agreed delivery.</b> All existing acceptance criteria still apply. An optional improvement is not another condition for completion.</p><p><b>Inputs and timing:</b> ${t.depends.length?'acceptance depends on '+t.depends.map(id=>`<a href="#work/${id}">${id} · ${esc(tasks[id].owner)}</a>`).join(', ')+'.':'no task prerequisite is listed; check the external inputs before starting.'} Use labelled references for preparation while waiting for delivered inputs. This plan does not record their completion.</p>${t.releaseLayer!=='Current core'?`<p><b>Scope:</b> ${esc(t.releaseLayer)}. Confirm its scope and readiness before implementation; this guide does not activate deferred work.</p>`:''}${t.conditionalGates.length?`<aside class="note clarity-scope"><b>Capability conditions</b>${list(t.conditionalGates)}</aside>`:''}<div class="actions">${target('inputs','Inputs & sample references',true)}${target('output','See exact files & output example',true)}${target('test','See the full acceptance checklist',true)}</div><details class="simple-details"><summary>Who receives this work, and who reviews it?</summary><p>${t.next.length?t.next.map(id=>`<a href="#work/${id}">${id} · ${esc(tasks[id].owner)}</a>`).join(' · '):'The named reviewers and final project handover; no downstream task is listed.'}</p><p>Dependency links show where the result is used. The support and handoff section records each person’s agreed review.</p>${target('handoff','Read the named support and handoff details')}</details></section>
 <section id="task-investigate-${t.id}" class="clarity-reading task-section-anchor"><h3>What should you think about and research?</h3><p>${esc(research)}</p><p><b>A useful first investigation:</b> ${esc(start)}</p><p><b>Your design choices:</b> ${esc(choices)}</p><p>The entry point and suggested build route are references. Choose a method you can justify; review changes to shared formats or scope with their consumers.</p><div class="actions">${target('research','Source starting points & deeper questions',true)}</div></section>
 ${readingOptionalImprovement(t,improvement)}
 <details id="task-technical-${t.id}" class="clarity-technical task-section-anchor"><summary><span><b>Open the technical reference</b><small>Inputs, sample files, research, suggested build route, acceptance, output preview and plan history</small></span><span class="clarity-disclosure" aria-hidden="true">+</span></summary><div class="clarity-technical-body"><p class="clarity-reference-note">Use this reference whenever it helps. It contains the existing contract and examples, not a finished solution. Choose your method; review shared contract changes with the consumers.</p>${technical}</div></details><p class="clarity-review-note">Check your understanding: can you explain the problem, your delivery, a decision to investigate and who reviews it? Ask the team about unclear terms; use AI to explore and challenge solutions once you understand the assignment.</p></div></details>`;
}

function readingOptionalImprovement(t,[idea,reason,comparison]){return `<section id="task-growth-${t.id}" class="simple-growth clarity-optional task-section-anchor"><div><span>OPTIONAL · AFTER ACCEPTANCE OF THE CORE</span><h2>A useful improvement to consider</h2></div><p><b>Possible improvement:</b> ${esc(idea)}</p><details class="simple-details"><summary>Why try it, and how would we know it helps?</summary><p><b>Reason:</b> ${esc(reason)}</p><p><b>Experiment:</b> ${esc(comparison)}</p><p><b>Decision:</b> agree the comparison and success measure with the relevant owner/reviewer before trying it. Keep the addition only if the observed benefit justifies its cost without weakening safety or evidence quality. A negative or inconclusive result is valid; keep the accepted core.</p></details><p>This is an optional idea, not another acceptance condition. Propose an alternative with a reason and a fair comparison, or finish at the core delivery. Coordinate overlap with existing tasks before adding scope.</p></section>`;}

const TEAM_CLARITY={
 Hams:{
  heading:'Make AI useful, measurable and understandable in the analyst workflow.',
  role:'Own the AI task definitions, datasets, classification baseline, retrieval, model/answer evaluation and prioritization research. You also own UX research and design, so users can understand the evidence and make the intended decisions.',
  team:'Amr provides attributable advisory data and helps prepare prioritization inputs. Shams provides asset evidence and its limitations. Mahrous supplies applicability, policy and the transparent prioritization baseline. Omar implements your reviewed UX and connects AI behavior through the shared gateway.',
  handoff:'Give the team reviewed label/data rules, chosen retrieval/model configurations, evidence-backed answer behavior, implementable designs and reproducible evaluation results. Explain failures and limits as well as gains.',
  start:[['A01','define the AI tasks and labels'],['UX01','understand the first user decisions']],
  route:'Build the versioned dataset and safe splits (A02/A03), then establish A04 classification and A06/A07 retrieval baselines. UX02 translates the agreed journey into a design Omar can implement. Qualify model behavior and independent evaluation before drawing A17/A15 contribution conclusions.',
  boundary:'Omar owns production UI/API integration. Mahrous retains applicability and policy; Amr retains source collectors. Stronger classifiers, reranking and other extensions need their own evidence and readiness gates.',
  waiting:'Prepare reviewed examples, source relevance judgments, evaluation questions or a small low-fidelity flow. Keep final holdout cases out of model/prompt selection.'
 },
 Omar:{
  heading:'Make the team components work together as one usable, guarded system.',
  role:'Own the shared platform: API/data contracts, database, login and permissions, durable jobs, frontend implementation, runner gateway and deployment. Your project-wide responsibility is to preserve evidence and authority as work crosses component boundaries.',
  team:'Amr supplies advisory and execution/recovery contracts; Shams supplies asset observations; Mahrous supplies matching and approval policy. Hams owns UX research/design and AI behavior, which you connect to the platform.',
  handoff:'Give teammates stable interfaces and reproducible environments. Give users a traceable evidence workflow, permission-checked actions, honest progress/failure states and a release someone else can restore.',
  start:[['P01','prove the backend and available hardware'],['P02','agree the shared contracts with producers']],
  route:'Build P03 persistence and P04 authorization, implement Hams reviewed design in P05, then connect one real asset in P06. Expand jobs, runners, triage and campaign views through their listed prerequisites. Qualify hosting/recovery before the final release.',
  boundary:'Domain owners retain asset/advisory meanings, matching/policy and AI/UX decisions. Reuse one job ledger and one assistant gateway. Disconnected deployment is a separate P17 qualification, not an assumed hosting capability.',
  waiting:'Build labelled mocks, consumer checks and one boundary at a time. Use the same contracts so real delivered inputs can replace examples without inventing a second integration.'
 },
 Shams:{
  heading:'Make the asset data dependable for the rest of the project.',
  role:'Own how we describe and identify devices, collect inventory, preserve its evidence and verify what changed. Your asset-quality and independent verification work tells matching and prioritization which facts they can rely on.',
  team:'Amr supplies the approved lab and executes patch/recovery operations. Omar connects your formats to the platform. Mahrous reviews the asset fields and evidence needed for matching, closure and recurrence. Hams uses reviewed asset context and limitations in AI/UX work.',
  handoff:'Give collector implementers a common observation format, consumers attributable inventory/change/quality evidence and the team independent verification results. Make missing, old and conflicting facts explicit.',
  start:[['C03','agree asset format and identity rules'],['C05','coordinate Ubuntu inventory collection']],
  route:'Draft the C22 evaluation protocol early. Build the core C18/C19 change and quality checks when their inputs are ready, then evaluate them. C04 adds scoped discovery. C13 independent post-patch verification follows its own execution prerequisites.',
  boundary:'The seven core packages form the main route. Six additional packages have scope/readiness gates; they are not simultaneous commitments. Amr keeps advisory data and patch/recovery execution; Mahrous keeps matching and policy.',
  waiting:'Prepare a small labelled contract example, an identity decision or the evaluation protocol for the next core task. Start an advanced study only when its need, inputs and team capacity are confirmed.'
 },
 Amr:{
  heading:'Make vulnerability knowledge and approved remediation reproducible.',
  role:'Own advisory sources, normalization, vendor affected/fixed data, provenance, enrichment and source rights. You also own the reproducible lab and approved patch execution/recovery, connecting documented repair options to actual supported target behavior.',
  team:'Shams collects and independently checks asset evidence. Mahrous decides applicability, priority and approval policy. Omar supplies storage, runner authorization and campaign state. Hams consumes your attributable source data for AI and evaluation.',
  handoff:'Give matching vendor-backed assertions and fix candidates with revisions and prerequisites. Give the team reproducible lab states and truthful execution/recovery outcomes; unresolved source or usage restrictions must stay visible.',
  start:[['D01','qualify sources and real advisory samples'],['D02','agree the advisory format'],['C02','prepare the approved lab']],
  route:'Build the supported Ubuntu catalog in D05 and baseline/update ingestion in D03 once storage is ready. Add dated signals and fix prerequisites for their consumers. Start the Ubuntu patch pilot and recovery only after the approval, runner and campaign gates pass.',
  boundary:'Shams owns asset collection and independent verification; Mahrous owns matching/policy. Additional vendor profiles need explicit qualification. A documented fix is not itself permission to execute it.',
  waiting:'Prepare vendor edge cases, preserved source revisions and a rebuildable lab state. Separate advisory rights questions from organizational data-access research owned by Shams.'
 },
 Mahrous:{
  heading:'Turn evidence into explainable security decisions and safe policy.',
  role:'Own product matching, applicability/unknown decisions, transparent priority policy, approval rules and change-driven reassessment. Coordinate the technical handoffs and the evidence needed to judge the supported project claims.',
  team:'Amr supplies vendor/advisory/fix evidence. Shams supplies asset identity, inventory and independent verification. Omar enforces the API, authorization, jobs and audit boundaries. Hams compares AI/hybrid prioritization and evaluates user-facing explanations against reviewed criteria.',
  handoff:'Give the team attributable verdicts, evidence gaps, policy traces and reviewed approval/closure rules. Give evaluation independently reviewed matching cases and a reproducible end-to-end evidence story.',
  start:[['C01','agree and enforce the approved lab scope'],['D08','prepare product-identity candidates'],['D09','define the applicability decisions']],
  route:'While D08/D09 inputs are pending, prepare affected/fixed/unknown decision tables with labelled references. After those inputs arrive, integrate assessments in C08, define D12 priority policy and C10 approval rules, and evaluate D15 matching cases with independent review.',
  boundary:'C03/C13 production belongs to Shams; you review matching and closure. Hams owns the AI/hybrid experiment, and Amr owns the catalog/execution. Coordination does not transfer those deliveries to you.',
  waiting:'Write evidence-backed decision tables, boundary cases and the review protocol. Draft evaluation labels with an independent reviewer rather than deriving expected answers from your engine.'
 }
};

function teamClarityOverview(name,o,rows,scope){
 const p=scope?.profile || TEAM_CLARITY[name];if(!p)throw Error('Missing project role: '+name);
 const phase=scope?.sprint;
 const taskLink=(id,label)=>phase?.id===sprintTwo.id&&sprintTwoById[id]
   ? `<a href="#sprint-02/${id}">${label}</a>`
   : `<a href="#work/${id}"${scope?` data-task-section="task-${id}"`:''}>${label}</a>`;
 const linked=text=>esc(text).replace(/\b((?:UX|[CDAP])\d{2})\b/g,id=>tasks[id]?taskLink(id,id):id);
 const ownedHref=scope?sprintWorkRoute(name,'owned',phase?.id):'#work/owned-'+name;
 const supportHref=scope?sprintWorkRoute(name,'support',phase?.id):'#work/support-'+name;
 return `<section class="responsibility-overview clarity-person" aria-label="${esc(name)} ${scope?(phase?.label || 'Sprint 01'):'full plan'}">
 <span class="kicker">${scope?(phase?.label || 'Sprint 01').toUpperCase():'FULL PLAN'} · ${esc(name)}</span>
 <h3>${esc(p.heading)}</h3><p class="tagline">${esc(scope?.intro || 'Your role across the whole project. Open a task for its delivery, design questions and technical reference.')}</p>
 <p><b>Your role:</b> ${esc(p.role)}</p><p><b>How you work with the team:</b> ${esc(p.team)}</p>
 <p><b>What you hand over:</b> ${esc(p.handoff)}</p>
 <aside class="note personal-start"><b>Start here</b><p>${p.start.map(([id,description])=>taskLink(id,id+' · '+esc(description))).join(' · ')}.</p>
 <p>${linked(p.route)}</p><p>${esc(scope?.prerequisites || 'Prepare research and labelled examples while waiting; each task still needs its own prerequisites for acceptance. This is a planned route, not a record of completed inputs.')}</p></aside>
 <div class="actions clarity-task-links"><a class="button soft" href="${esc(ownedHref)}">My main deliveries</a><a class="button soft" href="${esc(supportHref)}">Where I help teammates</a></div>
 <details class="simple-details"><summary>${scope?'Sprint task map, scope boundaries and skills':'Full task map, scope boundaries and skills'}</summary>
 <p><b>Scope and shared ownership:</b> ${linked(p.boundary)}</p><p><b>${scope?'Sprint':'Full'} map:</b> ${linked(scope?.map || o[3])}</p>
 <p>${rows.owned.length} owned packages · ${rows.supporting.length} supporting packages. These are navigation counts, not an effort or contribution score.</p>
 <p><b>Learn as the work needs it:</b> ${esc(scope?.skills || o[4])}</p><p><b>While waiting:</b> ${esc(p.waiting)}</p><p><b>Evidence of completion:</b> ${esc(scope?.acceptance || o[8])}</p></details>
 ${researchResponsibilityPanel(name,rows.questions,scope?.researchIntro)}</section>`;
}
