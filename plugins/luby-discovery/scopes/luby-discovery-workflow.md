---
name: luby-discovery-workflow
plugin: luby-discovery
depth: Comprehensive
keywords:
  - discovery
  - product discovery
  - closed scope
  - escopo fechado
description: Incremental client discovery before Inception
skeleton: off
runner: true
guard_policy: strict
sensors: on
learnings: on
summary_confirmation: on
plan_approval: on
collaborators: on
---

# Luby Discovery scope

Use this scope to turn an initial business idea into a client-approved scope.
It loops without a fixed limit until scope, budget, deadline, risks and flows
are confirmed.

Core `intent-capture`, `market-research` and `feasibility` stages join this
scope through contributions. A plugin-owned delta stage isolates cycle outputs
from every other scope. Plugin stages then produce the visual client
presentation, collect feedback and decide whether to start Inception.

After `READY FOR INCEPTION`, the scope runs the required core Inception path
without `practices-discovery`. `refined-mockups` remains opt-in because it needs
the separate rough-mockups chain. The fixed Luby practices base replaces the
practice interview.

Closed-scope work always uses Comprehensive depth. An unresolved or untraced
scope item prevents readiness.
