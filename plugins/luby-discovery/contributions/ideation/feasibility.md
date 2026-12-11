---
target: feasibility
plugin: luby-discovery
adds:
  scopes:
    - luby-discovery-workflow
fragments:
  - anchor: after-step:1
    order: 100
---

## fragment: after-step:1

### Luby Discovery delta feasibility

Only when the active scope is `luby-discovery-workflow`:

- Read the prior cycle history and client feedback when they exist.
- On cycle 1, assess the full proposal.
- On later cycles, reassess only changed scope, deadlines, budget assumptions,
  dependencies, regulations and high-impact flows.
- Express client-facing risks as event, impact, owner and response.
- Keep technical evidence in the core stage artifacts. The plugin-owned delta
  stage will compare this cycle against the prior archive.
