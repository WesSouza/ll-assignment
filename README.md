# ll-assignment

React and TypeScript with TanStack Start, Vite, PostCSS and Cloudflare Workers.

Pages render in the browser, with SSR disabled globally in `src/start.ts`. The Worker serves the HTML document shell and backend API routes. Page content requires JavaScript.

## Local development

Use Node.js 22.12+ (or a newer version supported by Vite) and pnpm 10.33.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Start the development server manually. Open the URL printed by Vite.

- `/` — responsive projects grid using the mock data; cards open project details and an interactive Mol* protein viewer.
- `/api/projects` — returns the mock projects used by the main page.
- `/api/health` — placeholder GET endpoint returning `{"status":"ok"}`.
- `/api/proteins/:pdb` — proxies a protein's BinaryCIF structure from RCSB, with identifier validation, a request timeout and cache headers.
- `/design-system` — Design System, with a Styles reference for typography, semantic colours, spacing and border radius.

## Validation and deployment

```sh
pnpm build
pnpm typecheck
pnpm lint
pnpm format:check
```

The build generates TanStack's route tree, checks TypeScript, and produces client assets and a Worker in `dist/`. Keep `src/routeTree.gen.ts` in Git; it is generated, not hand-edited.

When ready to publish, authenticate Wrangler with Cloudflare, review the Worker name in `wrangler.jsonc`, and run `pnpm deploy`. Deployment is manual. The Cloudflare Vite plugin generates the deployment configuration from the source Wrangler configuration.

Backend handlers run in the Workers runtime with Node.js API compatibility, not a standalone Node.js process. The compatibility date enables Node.js compatibility by default. Development uses the Workers runtime through Cloudflare's Vite plugin.

The viewer loads Mol* only when a project opens. Structure requests go through the Worker API. Changing proteins or closing the dialog releases the viewer resources; loading failures offer a retry. Run `pnpm test` for utility and API-handler tests.

Protein visualisation uses [Mol*](https://molstar.org/); coordinates come from the [RCSB PDB BinaryCIF service](https://www.rcsb.org/docs/programmatic-access/file-download-services).

## Styling

Use `@/` to import from `src` (for example, `@/styles/global.css?url`) instead of `../` paths. TypeScript and Vite share this alias, and ESLint rejects parent-directory imports in application source. Same-folder imports such as `./design-system.module.css` remain relative.

Use CSS Modules (`*.module.css`) by default for page and component styles, imported as `styles` in TSX. Shared tokens and base/reset rules stay global in `src/styles/tokens.css` and `src/styles/global.css`. Static styles belong in CSS; inline styles are reserved for values driven by data, such as design-system samples.

## Code quality

Prettier uses two spaces, single quotes, no semicolons, trailing commas, LF endings and a 100-character print width. Run `pnpm format` to format source and configuration files; generated routes, build output and the lockfile are excluded.

TypeScript enables strict mode plus checks for unchecked indexed access, exact optional properties, unused locals and parameters, missing returns, overrides, switch fallthrough, unchecked side-effect imports, unreachable code and unused labels. Library declaration checking remains skipped.

ESLint uses recommended JavaScript rules, strict type-aware TypeScript rules, exhaustive switch checks, type-only import checks and the recommended React Hooks rules. Lint warnings fail the check. Run `pnpm lint` to check or `pnpm lint:fix` to apply safe automatic fixes. Generated routes and build output are excluded. Formatting is handled separately by Prettier.

TypeScript is pinned to 6.0.3 for compatibility with the installed `typescript-eslint` version. Keep compiler upgrades within its supported range.
