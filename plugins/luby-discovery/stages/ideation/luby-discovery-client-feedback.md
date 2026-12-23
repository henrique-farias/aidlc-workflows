---
slug: luby-discovery-client-feedback
name: Client Feedback
plugin: luby-discovery
phase: ideation
execution: CONDITIONAL
condition: Execute for the luby-discovery-workflow scope after the client presentation.
lead_agent: luby-discovery-business-agent
support_agents:
  - aidlc-product-agent
mode: inline
summary_confirmation: required
produces:
  - luby-discovery-client-feedback
  - luby-discovery-feedback-questions
consumes:
  - artifact: luby-discovery-client-presentation
    required: true
  - artifact: luby-discovery-scope-estimate
    required: true
requires_stage:
  - luby-discovery-client-presentation
sensors:
  - upstream-coverage
scopes:
  - luby-discovery-workflow
inputs: Client comments pasted in chat or provided through a named text, Markdown, PDF or Word file
outputs: client-feedback.md and feedback-questions.md under this stage record directory
---

# Client Feedback

Collect feedback without forcing one delivery format.

## Steps

### Step 1: Accept feedback

Accept either:

- text pasted in the conversation; or
- a file path or file name the person provides.

For a named file, use the framework's `workspace document-input` route. Never
search for a likely file or read ignored, secret or out-of-project files by a
different route.

### Step 2: Classify every comment

Write `client-feedback.md`. Give each comment a stable ID and classify it as:

- confirmed;
- change requested;
- rejected assumption;
- new requirement;
- open question;
- accepted risk;
- deferred item.

Map each comment to scope, budget, deadline, risk, flow or presentation only.
Keep the client's words verbatim beside the normalized meaning.

### Step 3: Close ambiguities

Write `feedback-questions.md`. Ask only about comments whose effect cannot be
resolved. Use the normal structured question flow and plain business language.

### Step 4: Record the delta

State which scope IDs, estimates, Gantt bars, risks and flows must change in a
new cycle. If nothing changes, say so explicitly.

### Step 5: Complete

Follow the normal stage protocol and present the feedback summary for approval.
