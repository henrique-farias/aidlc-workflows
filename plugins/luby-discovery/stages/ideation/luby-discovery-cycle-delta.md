---
slug: luby-discovery-cycle-delta
name: Discovery Cycle Delta
plugin: luby-discovery
phase: ideation
execution: CONDITIONAL
condition: Execute for the luby-discovery-workflow scope after core research and feasibility.
lead_agent: luby-discovery-business-agent
support_agents:
  - aidlc-product-agent
  - aidlc-architect-agent
mode: inline
summary_confirmation: required
produces:
  - luby-discovery-intent-delta
  - luby-discovery-market-delta
  - luby-discovery-feasibility-delta
consumes:
  - artifact: intent-statement
    required: true
  - artifact: stakeholder-map
    required: true
  - artifact: competitive-analysis
    required: false
  - artifact: market-trends
    required: false
  - artifact: feasibility-assessment
    required: false
  - artifact: constraint-register
    required: false
  - artifact: raid-log
    required: false
requires_stage:
  - intent-capture
  - market-research
  - feasibility
sensors:
  - upstream-coverage
scopes:
  - luby-discovery-workflow
inputs: Current core artifacts plus immutable history and feedback from the prior completed cycle
outputs: intent-delta.md, market-delta.md and feasibility-delta.md under this stage record directory
---

# Discovery Cycle Delta

Compare the current core artifacts with the prior completed cycle.

## Steps

### Step 1: Resolve the cycle

Read `luby-discovery-cycle-history` and the prior client feedback when present.
They are historical evidence left by an earlier completed cycle. Do not declare
them as current-cycle graph dependencies, because this stage precedes their new
versions.

Use cycle 1 when no history exists. Cycle 1 records the full baseline as new.

### Step 2: Write the intent delta

Write `intent-delta.md` with changed facts, rejected assumptions, new goals,
new stakeholders and unresolved decisions. Link every item to its current core
artifact and prior cycle entry.

### Step 3: Write the market delta

Write `market-delta.md` with changed market claims, competitors, evidence and
business effect. When market research produced no artifact, state why and mark
this delta as not applicable.

### Step 4: Write the feasibility delta

Write `feasibility-delta.md` with changed scope, budget, deadline, dependency,
regulatory and risk facts. When feasibility produced no artifact, preserve the
reason and list any open feasibility question.

### Step 5: Complete

Follow the normal stage protocol. These three plugin-owned artifacts are the
only delta outputs required by later plugin stages.
