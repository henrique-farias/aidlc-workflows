---
slug: luby-discovery-client-presentation
name: Client Discovery Presentation
plugin: luby-discovery
phase: ideation
execution: CONDITIONAL
condition: Execute for the luby-discovery-workflow scope after feasibility.
lead_agent: luby-discovery-business-agent
support_agents:
  - aidlc-product-agent
  - aidlc-delivery-agent
mode: inline
summary_confirmation: required
produces:
  - luby-discovery-client-presentation
  - luby-discovery-scope-estimate
consumes:
  - artifact: intent-statement
    required: true
  - artifact: stakeholder-map
    required: true
  - artifact: competitive-analysis
    required: false
  - artifact: feasibility-assessment
    required: true
  - artifact: constraint-register
    required: true
  - artifact: luby-discovery-intent-delta
    required: true
  - artifact: luby-discovery-market-delta
    required: true
  - artifact: luby-discovery-feasibility-delta
    required: true
requires_stage:
  - luby-discovery-cycle-delta
sensors:
  - upstream-coverage
scopes:
  - luby-discovery-workflow
inputs: Current intent, research, feasibility, cycle deltas and team capacity
outputs: client-presentation.html and scope-estimate.md under this stage record directory
---

# Client Discovery Presentation

Create the client-facing result for the current Discovery cycle.

## Steps

### Step 1: Resolve cycle and depth

Read the prior cycle history when it exists. Use cycle 1 when absent, otherwise
the next number. The history is owned and appended by readiness-decision.
Classify the project as exploratory, open scope or closed scope from confirmed
client evidence. Never infer closed scope only from a fixed date.

### Step 2: Build structured scope evidence

Write `scope-estimate.md` with stable scope item IDs. For every item record:

- business outcome and included behavior;
- exclusions and assumptions;
- flow IDs and acceptance points;
- dependencies and risks;
- estimate range, basis and confidence;
- planned milestone and predecessor items.

Do not estimate from labels alone. Missing capacity, dependencies or acceptance
criteria remain open and block readiness.

For closed scope, cover main, alternate and error flows. Every scope item must
trace to a flow, estimate and acceptance point.

### Step 3: Create the visual HTML

Write a self-contained `client-presentation.html`. Use inline CSS and SVG; do
not require a network connection. Make it printable and usable on a projector.
Include, in order:

1. executive view;
2. business flow diagrams;
3. macro component map;
4. shallow architecture view;
5. included and excluded scope;
6. visual estimate table;
7. Gantt chart tied to scope IDs;
8. risks and open decisions;
9. changes since the prior cycle;
10. provisional readiness panel.

Use business words. Exclude API routes, classes, database fields, source paths
and AI-DLC ceremony. Explain any unavoidable term in three plain words.

The Gantt is a planning result, not a promise. Show assumptions, capacity and
confidence beside it.

### Step 4: Prepare archive evidence

List every current artifact that readiness-decision must preserve. Include the
HTML, scope estimate, three delta files, current feedback target and source
artifact revisions. Do not write or append cycle history in this stage.

### Step 5: Complete

Follow the normal stage protocol and present the HTML and estimate evidence for
approval.
