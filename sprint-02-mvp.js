'use strict';

const sprintTwoMvpAi = [
  {
    id: 'A04', owner: 'Hams', stream: 'ai', kind: 'era', weight: 3,
    support: ['Omar', 'Mahrous'], workTypes: ['Build', 'Integration', 'Testing'], depends: ['A01'],
    title: 'Ship runnable vulnerability description classification',
    goal: 'Accept a vulnerability description and return its technical category and impact tags in a format Omar can call and display.',
    inputs: ['A01 category and impact labels, previously reviewed descriptions and the existing classifier baseline or checkpoint if available.'],
    research: 'Which existing classifier can run on the demo workstation with the agreed JSON contract?',
    build: ['Wrap the available baseline or checkpoint in a local predict function or service. Reuse the existing implementation and label definitions.', 'Accept the description as text. Return category and impact tags, a model version and an explicit insufficient-text state when appropriate. Share one request and response with Omar immediately.', 'Run the classifier for one reviewed description and one sparse description. Wire the output to the same demo finding through A10.'],
    deliverables: ['Runnable inference module and locally loadable model or baseline', 'Versioned request and response example compatible with A01', 'Passing contract smoke tests on reviewed and insufficient text'],
    verify: ['A teammate starts the inference module and gets category and impact from a real description. Missing text produces the expected fallback. The output is model enrichment and leaves the applicability verdict intact.'],
    handoff: 'Hams owns inference. Omar consumes the interface and shows its tags in the existing finding view.'
  },
  {
    id: 'A09', owner: 'Hams', stream: 'ai', kind: 'era', weight: 3,
    support: ['Omar', 'Amr'], workTypes: ['Build', 'Integration', 'Testing'], depends: ['A06', 'D14'],
    title: 'Ship the local LLM chatbot and RAG runtime',
    goal: 'Answer an analyst question about the selected Jammy finding using retrieved evidence and return a citation Omar can display.',
    inputs: ['A locally available LLM and runtime, the existing retrieval baseline, the demo finding ID and the D14 advisory evidence.'],
    research: 'Can the available model start on the demo workstation and complete one grounded answer through the agreed interface?',
    build: ['Run one available model with the existing retrieval path over the scoped demo evidence. Accept a finding ID and a question, and return the answer, evidence version and citation IDs.', 'Use A11 for the insufficient-evidence response. Supply Omar with a real response and a startup command or a callable module as soon as the first question works.', 'Replace the static chat response in the demo through A10 and verify a real cited answer on the same build.'],
    deliverables: ['Runnable local chatbot and retrieval entry point', 'Pinned model and evidence bundle with startup steps', 'Working request and response examples for the UI integration'],
    verify: ['A teammate starts the runtime and sends a question about the demo finding. The response references a retrieved source, and an unavailable runtime shows a clear UI state.'],
    handoff: 'Omar connects the chatbot to the assistant UI and tests it against the same finding used for P10 triage.'
  },
  {
    id: 'A10', owner: 'Omar', stream: 'ai', kind: 'era', weight: 2,
    support: ['Hams', 'Mahrous'], workTypes: ['Build', 'Integration', 'Testing'], depends: ['A04', 'A09', 'A11', 'P10'],
    title: 'Integrate the classifier and chatbot into the demo build',
    goal: 'Make the finding UI call Hams’s classifier and chatbot through the existing API boundary and render the returned evidence.',
    inputs: ['The A04 and A09 live interfaces, the A11 missing-evidence behavior, the P10 finding view and the P11 gateway boundaries.'],
    research: 'Can the existing UI and gateway accept both responses without changing the finding verdict or evidence links?',
    build: ['Wire the finding view to the classifier and render its category and impact tags. Wire the assistant UI to the live chat handler and render its source links.', 'Use the same approved finding ID for both calls. Add a clear unavailable or insufficient-data state and keep the assistant strictly read-only.', 'From the pinned demo build, exercise both flows and hand Mahrous the exact startup steps and passing checks for C16.'],
    deliverables: ['Finding UI with live classifier output and assistant UI with live cited answers', 'Passing API/UI smoke check for both features and a documented fallback state'],
    verify: ['A second teammate opens a real Jammy finding and sees inferred tags, sends a question, and opens the returned source. If a path still uses a demo stub or is unavailable, record it as pending integration.'],
    handoff: 'Omar owns the application wiring. Mahrous repeats the integrated flow at C16 acceptance.'
  }
];

const sprintTwoMvpAiGuides = {
  A04: {
    problem: 'A prototype that only reports classification metrics gives the application no way to turn a new vulnerability description into useful tags.',
    example: 'Submit a reviewed advisory description and inspect its technical category and impact tags. Send a sparse description and check the explicit insufficient-text result.',
    enough: 'One runnable classifier, one stable JSON contract and a successful handoff to the finding UI.',
    start: 'Load the classifier artifact from the baseline work or use the available approved baseline. Run it on a reviewed description.',
    decision: 'Agree the tag fields and insufficient-text response with Omar before wiring the UI.',
    improvement: ['After Working Prototype acceptance, review failure cases before selecting any comparison to run.', 'A small error list can identify the most valuable change.', 'Use observed mismatches from the runnable version to decide whether a follow-up is worthwhile.'],
    artifacts: ['Classifier module', 'Predict request and response fixture', 'Passing inference smoke tests']
  },
  A09: {
    problem: 'The analyst needs a chatbot that answers a new question using the selected finding’s evidence. A benchmark report cannot supply a live response to the UI.',
    example: 'Ask why a known Jammy finding is affected. Inspect the cited advisory, then ask a question for which the evidence is missing.',
    enough: 'One local model with working retrieval, one callable interface and a cited answer on data the demo already uses.',
    start: 'Load one available model and one verified evidence bundle. Send the first question from the command line.',
    decision: 'Agree the answer, citation and evidence revision fields with Omar.',
    improvement: ['After Working Prototype acceptance, revisit model choice only if a measured problem blocks the workflow.', 'Runtime errors and response latency identify a concrete capacity constraint.', 'Record the observed constraint before adding another model candidate.'],
    artifacts: ['Chat runtime entry point', 'Pinned model and evidence configuration', 'Real chat response fixture']
  },
  A10: {
    problem: 'A standalone AI service supplies useful responses only after the application calls it and renders its result against the right finding.',
    example: 'Open one Jammy finding, inspect its generated tags, ask a question and open the source returned by the local chatbot.',
    enough: 'Both features are callable through the demo application, reuse the same finding, and give a clear response when a dependency is unavailable.',
    start: 'Agree the response shapes with Hams and wire one screen to the two local interfaces.',
    decision: 'Keep predicted tags separate from authoritative matching and display source links beside the answer.',
    improvement: ['After Working Prototype acceptance, add a regression case for a stale evidence revision.', 'An explicit stale state makes revisions visible to the analyst.', 'Replay a revised source and check which version the UI displays.'],
    artifacts: ['Finding and assistant UI integration', 'API integration tests', 'Demo smoke-test record']
  }
};
