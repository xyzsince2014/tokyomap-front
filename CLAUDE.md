# tokyomap-front

React 18 + TypeScript SPA showing users' tweets on a live map of Tokyo.
It talks only to tokyomap-bff: REST under `/api`, and Socket.IO for tweets.

## Commands

Use pnpm, never npm or yarn. Node version is in `.nvmrc`.

| Purpose | Command |
|---|---|
| Install | `pnpm install --frozen-lockfile` |
| Dev server (http://localhost:3000) | `pnpm start` |
| Lint | `pnpm lint` |
| Type check | `pnpm exec tsc --noEmit` |
| Unit tests | `pnpm test` |
| Build | `pnpm build:dev` |

The dev server proxies `/api` and `/socket.io` to the BFF running on `localhost:8080`.

## Architecture

- `src/containers/`: state, hooks and handlers. Each wraps the component of the same name.
- `src/components/`: presentational only. Props in, JSX out.
- `src/hooks/`: reusable stateful logic.
- `src/services/`: BFF and browser API calls. Create HTTP clients with `axiosFactory`.
- `src/store/`: Redux Toolkit slice and saga, for the socket feature only.
- `src/tests/`: Jest specs, mirroring the `src/` layout (`*.spec.ts`, `*.spec.tsx`).

Where state goes:
- Fetched over REST: TanStack Query
- Pushed over the socket: Redux + saga
- Everything else: local component state

Routes are defined in `src/App.tsx`: `/` (map) and `/checkout`.

## Conventions

- Components are arrow functions typed as `React.FC`.
- Follow the formatting of the file being edited. Do not reformat unrelated lines.
- Reuse existing dependencies. Ask before adding a new one.
- Do not silence lint or type errors with disable comments, `any`, or weaker config.
- Do not weaken, skip or delete a test to make it pass.

## Styling

Styles are global SCSS in `src/assets/scss/`, organised with [FLOCSS](https://github.com/hiloki/flocss)
and named with MindBEMding (`block__element--modifier`).

| Layer | Directory | Prefix | Use for |
|---|---|---|---|
| Foundation | `foundation/` | none | Variables, functions and mixins. Outputs no CSS |
| Layout | `layout/` | `l-` | Page-level placement and containers |
| Component | `objects/components/` | `c-` | Small parts reused across features |
| Project | `objects/projects/` | `p-` | Styles specific to one feature |
| Utility | `objects/utils/` | `u-` | Single-purpose overrides |

- Put new styles in Project by default. Move them to Component only once reused.
- One block per file, named after it: `.p-checkout` in `projects/_checkout.scss`.
- Add `@forward` for a new file to `layout/_index.scss` or `objects/_index.scss`.
  Without it the styles are not loaded.
- Name elements and modifiers as `.p-block__element--modifier`.
  Always write the base class with the modifier.
- Load shared values with `@use 'foundation' as f;`. Reuse its colours and variables.
- For responsive styles use `f.view-at(p)` (768px and up) or `f.view-at(s)` (below).
- Do not style one block from inside another, or add inline styles or CSS-in-JS.
- Do not edit `libs/`.

## Sensitive areas

Change these only when the task explicitly requires it, and list the change
under "Needs human review" in the PR:

- Payment: `src/containers/Checkout/`, `src/components/Checkout/`,
  `src/services/payment/`, `src/utils/money.ts`
- Authentication: `src/services/auth/`, `src/hooks/auth/`
- Environment: `env/`. A human must review the PR before it is merged.

Payment amounts are dollars in the form and integer cents in the API.
Card details go only to paidy.js. Never log, store or send them elsewhere.

Never edit without being asked: `scripts/deploy-dev.sh`, `.github/workflows/`.
Everything in the bundle is public, so never put secrets in `env/`.

## Git

- Git Flow: branch `feature/*` from `develop`, and open PRs against `develop`.
- Never commit or push directly to `master` or `develop`. Never merge PRs.
