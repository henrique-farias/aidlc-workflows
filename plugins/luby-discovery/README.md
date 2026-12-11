# luby-discovery

AI-DLC plugin for incremental, client-facing Discovery.

## Flow

`intent-capture -> market-research -> feasibility -> cycle-delta -> client-presentation -> client-feedback -> readiness-decision -> Inception`

`NEW CYCLE` jumps back to `intent-capture`. `READY FOR INCEPTION` advances.
The scope runs the required core Inception path without
`practices-discovery`. `refined-mockups` remains opt-in because its required
rough-mockups chain is outside this flow.

## Design constraints

AI-DLC 2.11.5 cannot order a new same-phase plugin stage before a core stage.
Cycle opening therefore extends core `intent-capture` instead of adding a
separate stage.

Backward jumps preserve files but invalidate downstream artifacts and reviews.
Readiness owns immutable `cycles/cycle-N/` snapshots before replacing latest
cycle outputs.

## Validate

```bash
aidlc engine plugin validate plugins/luby-discovery
```
