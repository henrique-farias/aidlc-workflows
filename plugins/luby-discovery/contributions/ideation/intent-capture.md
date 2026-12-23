---
target: intent-capture
plugin: luby-discovery
adds:
  scopes:
    - luby-discovery-workflow
fragments:
  - anchor: after-step:1
    order: 100
---

## fragment: after-step:1

### Luby Discovery cycle opening

Only when the active scope is `luby-discovery-workflow`:

1. Read the prior `luby-discovery-cycle-history` and client feedback when they
   exist. These are historical evidence from a completed cycle, not current
   graph dependencies.
2. Set this run to cycle 1 when history is empty; otherwise use the next number.
3. On cycle 1, capture the complete intent normally.
4. On later cycles, ask first about changed facts, rejected assumptions, new
   risks and unresolved decisions.
5. Regenerate the consolidated intent so it remains complete and current.

Never treat an earlier cycle as current evidence when the client changed it.
