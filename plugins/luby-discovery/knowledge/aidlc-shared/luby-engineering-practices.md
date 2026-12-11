# Luby engineering practices

Status: candidate Luby baseline, dated 2026-12-11. Derived from the BDM Credit
Cards repository at commit `9fd22ce` and its AI-DLC practice records.

The `luby-discovery-workflow` scope treats this baseline as fixed and omits
`practices-discovery`. Other core scopes still use their normal practice stage
until Luby-specific replacement scopes exist.

Every rule below is tagged as portable, scope-dependent or stack-dependent.
A project profile must name each difference.

## 1. Way of working

**Portable defaults**

- **Integration branch**: `main`.
- Create short branches with `feat/`, `fix/` or `chore/` prefixes.
- Merge through a pull request and squash the branch.
- Use Conventional Commits: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`.
- Run lint, type checks, tests and applicable builds before merge.
- Keep architecture documents current with architecture changes.
- The project chooses its required reviewer count and enforcement tools.

The BDM example has no `commitlint` or Husky enforcement. Its branch and commit
rules depend on team discipline.

## 2. Walking skeleton

**Scope-dependent default**

When the selected scope enables a walking skeleton, build one thin path first.
It should prove the key layers, integrations, build and delivery path connect.
A scaffold-only skeleton is valid when the approved intent is scaffolding.
Scopes with `skeleton: off` skip this ceremony.

## 3. Testing posture

**Portable defaults**

- **Methodology**: `test-after`.
- **Ordering**: implement one small testable layer or component, then write and
  run its tests before starting the next.
- Every bug fix adds a regression test.
- Existing tests remain green.
- The repository-selected test runner is authoritative.
- Coverage exclusions are explicit and justified.

**Scope-dependent coverage**

The default line floor is 80% for `mvp`, `enterprise`, `feature`, `infra` and
`classic`. `poc`, `refactor` and `workshop` add no new floor. CI should enforce
the selected floor for every applicable package.

### TypeScript profile

**Stack-dependent defaults**

- TypeScript uses strict mode and avoids `any`.
- Jest is the default runner for services, libraries and applications.
- ESM services and libraries use `ts-jest` when Jest needs transformation.
- Platform presets apply where needed, such as `jest-expo` for Expo.

These are TypeScript profile choices, not universal Luby rules.

## 4. Deployment

**Portable defaults**

- Keep one trunk unless a project profile names another branch model.
- Use tags or environment settings for environment differences.
- Non-production deployment may run automatically after merge.
- Production requires manual technical and product approval.
- Define rollback and post-deploy checks before production.

The BDM records mention `main` and `develop`, but no local `develop` branch
exists. No deployment workflow exists under `.github/workflows/`. Treat the
recorded environment flow as intent, not verified automation.

## 5. Code style

**Portable defaults**

- Repository configuration is the source of truth.
- Formatter and linter roles remain separate when tools are split.
- Names follow language and framework conventions.
- CI blocks merges on configured style or type failures.

**BDM TypeScript profile**

Prettier formats code. Biome checks code and organizes imports. Biome formatting
is disabled. This is a BDM choice, not a universal Luby default.

## 6. Security and supply chain

**Portable defaults**

- Never commit credentials, keys or secrets.
- Use a secret manager or environment injection.
- Validate data at external boundaries.
- Pin the package manager and commit the lockfile.
- Install dependencies with a frozen lockfile in CI.
- Limit package install scripts through an allowlist where supported.
- Scan source before dependency installation when risk warrants it.
- Give CI only the permissions each job needs.
- Mask sensitive data in logs and audit events.

## 7. Architecture documentation

**Portable when the project adopts `codekb/`**

Each deployable or shared library keeps:

- `summary`: purpose and business responsibility;
- `architecture`: boundaries and important choices;
- `integration-map`: incoming and outgoing dependencies.

The global view keeps product flows, macro architecture, decisions, risks and
open questions. Entity, API and storage detail stays outside client Discovery.

## 8. BDM project profile

These choices belong to BDM and must not become global Luby rules:

- pnpm monorepo with `apps/`, `libs/`, `packages/` and `codekb/`;
- Node 22, TypeScript ESM and strict mode;
- four service layers: domain, business, controller and framework;
- Inversify only in the framework layer;
- Zod schemas at HTTP boundaries;
- Aurora Serverless v2 with RDS Proxy and Prisma where selected;
- DynamoDB where selected;
- AWS data residence in `sa-east-1` for the documented LGPD posture;
- KMS encryption and no stored card PAN or CVV;
- append-only audit events with actor and centralized masking;
- root `codekb/` aligned with AI-DLC architecture records.

### Contested BDM deployment choice

Project memory forbids canary releases and says rolling updates. The codekb
open-decisions file still describes `Canary10Percent5Minutes`. No deploy workflow
proves either route. Keep this choice open until the project resolves it.

## 9. Known BDM evidence gaps

- Frontend CI checks coverage only for backoffice and mobile.
- The mobile CI job has no build step.
- No service or library CI workflow is present.
- Practice memory still contains stale Vitest text beside newer Jest rules.
- Project memory contains duplicate rules and a stray separator.
- Some codekb summary links point to pages absent from this checkout.

These gaps are inputs for cleanup. They are not Luby defaults.

## 10. Evidence

- `.kiro/aidlc-common/stages/inception/practices-discovery.md`
- `aidlc/spaces/default/memory/org.md`
- `aidlc/spaces/default/memory/team.md`
- `aidlc/spaces/default/memory/project.md`
- `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`
- `biome.json`, `jest.config.mjs`, `tsconfig*.json`
- `.github/workflows/frontend-ci.yml`
- `.github/workflows/security.yml`
- `codekb/global/summary.md`
- `codekb/global/architecture.md`
- `codekb/global/business-rules.md`
- `plugins/luby-discovery/memory/rules.md`
