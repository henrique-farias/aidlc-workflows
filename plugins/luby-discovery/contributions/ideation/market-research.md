---
target: market-research
plugin: luby-discovery
adds:
  scopes:
    - luby-discovery-workflow
fragments:
  - anchor: after-step:1
    order: 100
---

## fragment: after-step:1

### Luby Discovery delta research

Only when the active scope is `luby-discovery-workflow`:

- Read the prior cycle history and client feedback when they exist.
- On cycle 1, research the full market question.
- On later cycles, research only changed claims, new competitors, changed
  constraints and questions the client returned.
- Preserve unchanged confirmed findings by reference. Do not re-present them as
  new research.
- Keep source links in the core stage artifacts. The plugin-owned delta stage
  will compare this cycle against the prior archive.
