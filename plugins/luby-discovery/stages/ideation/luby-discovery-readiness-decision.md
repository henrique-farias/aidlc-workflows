---
slug: luby-discovery-readiness-decision
name: Discovery Readiness Decision
plugin: luby-discovery
phase: ideation
execution: CONDITIONAL
condition: Execute for the luby-discovery-workflow scope after client feedback.
lead_agent: luby-discovery-business-agent
support_agents:
  - aidlc-architect-agent
mode: inline
summary_confirmation: required
reviewer: aidlc-product-lead-agent
review_artifact: luby-discovery-readiness-assessment
reviewer_max_iterations: 2
review_class: adversarial
produces:
  - luby-discovery-readiness-assessment
  - luby-discovery-readiness-decision
optional_produces:
  - luby-discovery-cycle-history
  - luby-discovery-cycle-snapshot
consumes:
  - artifact: luby-discovery-client-feedback
    required: true
  - artifact: luby-discovery-client-presentation
    required: true
  - artifact: luby-discovery-scope-estimate
    required: true
  - artifact: luby-discovery-intent-delta
    required: true
  - artifact: luby-discovery-market-delta
    required: true
  - artifact: luby-discovery-feasibility-delta
    required: true
requires_stage:
  - luby-discovery-client-feedback
sensors:
  - upstream-coverage
scopes:
  - luby-discovery-workflow
inputs: Latest client-approved presentation, feedback, scope evidence, deltas and prior immutable cycle archives
outputs: readiness-assessment.md, readiness-decision.md, cycle-history.md, cycle-snapshot.md and cycles/cycle-N/ under this stage record directory
---

# Discovery Readiness Decision

End each cycle with one decision: `READY FOR INCEPTION` or `NEW CYCLE`.

## Steps

### Step 1: Check universal readiness

Write `readiness-assessment.md`. Require confirmed evidence for:

- scope: included, excluded and acceptance points;
- budget: amount or accepted range, flexibility and assumptions;
- deadline: target, drivers and milestones;
- risks: event, impact, owner, response and acceptance;
- flows: client-approved user journeys in business language.

A changed or open item produces `NEW CYCLE`.

### Step 2: Check closed-scope readiness

For closed scope, also require:

- main, alternate and error flows;
- complete scope-to-flow-to-estimate trace;
- explicit exclusions and dependencies;
- acceptance points for every scope item;
- estimate basis and confidence;
- Gantt bars tied to scope and capacity;
- client decision dates.

Any missing link produces `NEW CYCLE`.

### Step 3: Write the decision

Write `readiness-decision.md` with the verdict, evidence, blockers and exact
next action. Never use a score to hide a missing requirement.

### Step 4: Standard approval gate

Open the normal stage gate. Present only the standard choices:

1. **Approve** — accept the verdict written in `readiness-decision.md`.
2. **Request Changes** — revise the assessment or verdict.

The client owns this decision. The reviewer only checks the evidence.

On Request Changes, use the normal rejection and revision path. Run the
reviewer again before reopening the gate. Do not create a cycle archive yet.

### Step 5: Preserve the approved cycle

Run this step only after the reviewer has finished and the person chose
Approve. This stage owns all cycle history. Never change an upstream artifact.

1. Resolve `cycle N` from existing immutable directories under `cycles/`.
2. Create `cycles/cycle-N/` with exact snapshots of the final presentation,
   scope estimate, client feedback, three deltas, assessment and decision.
3. Write `cycles/cycle-N/cycle-snapshot.md` with source paths, approval time and
   content hashes when available.
4. Append the approved cycle summary and verdict to `cycle-history.md`.
5. Write the latest archive manifest to `cycle-snapshot.md`.

Never delete or rewrite an earlier `cycles/cycle-N/` directory. If fixed
`cycle-history.md` was overwritten during a stage redo, rebuild it from the
immutable `cycles/*/cycle-snapshot.md` files before appending.

On stage re-entry, use Modify. Keep would omit the new cycle, while Redo may
replace fixed outputs. The immutable cycle directories remain authoritative.

The history and snapshot artifacts are optional before the gate because they
must represent approved content. They become mandatory after Approve and before
any jump or stage completion.

### Step 6: Route the approved verdict

- When the approved verdict is `READY FOR INCEPTION`, preserve the cycle first,
  then report the stage as approved through the normal protocol. The workflow
  advances to Inception.
- When the approved verdict is `NEW CYCLE`, preserve the cycle first, then run
  `aidlc engine orchestrate next --stage intent-capture` and follow the returned
  directive. Do not report approval into Inception.
