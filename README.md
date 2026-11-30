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

- `/` — intentionally empty index.
- `/api/health` — placeholder GET endpoint returning `{"status":"ok"}`.
- `/design-system` — Styles: typography, semantic colours and spacing reference. Its index route and CSS Module live together in `src/routes/design-system/`.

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

## Styling

Use `@/` to import from `src` (for example, `@/styles/global.css?url`) instead of `../` paths. TypeScript and Vite share this alias, and ESLint rejects parent-directory imports in application source. Same-folder imports such as `./design-system.module.css` remain relative.

Use CSS Modules (`*.module.css`) by default for page and component styles, imported as `styles` in TSX. Shared tokens and base/reset rules stay global in `src/styles/tokens.css` and `src/styles/global.css`. Static styles belong in CSS; inline styles are reserved for values driven by data, such as design-system samples.

## Design system

`src/styles/tokens.css` defines named colours first and semantic aliases second. UI styles use the semantic aliases. Spacing uses `--size-*` directly, without component-specific spacing aliases: all sizes are fixed pixels (1, 2, 4, 8, 12, 16, 32 and 64px). Only font sizes use rem. The root stays at 100% to respect browser font preferences.

Typography follows the supplied reference using Helvetica Neue, with Helvetica/Arial fallbacks, regular 400 and medium 500. Reference font-size numbers are interpreted as pixels despite their pt labels, then converted to rem (24px = 1.5rem and 12px = 0.75rem at the default root). Responsive typography uses a provisional 768px breakpoint; the reference does not specify one. The reference page displays desktop and mobile samples together with fixed rem sizes defined in its CSS Module and switches from stacked sections to three columns at 1200px.

Use semantic typography presets such as `font: var(--font-page-title)` or `font: var(--font-body)`. Each combines shared family, weight, size and line-height variables; colour remains separate. Responsive presets follow the existing 768px size breakpoint. Application styles use the same token at every viewport; font sizes switch automatically without `-desktop` or `-mobile` variants. The Styles page overrides sample sizes locally so both versions remain visible, while displaying the same responsive token name.

Vite processes the CSS through PostCSS, configured in `postcss.config.mjs`. Native CSS variables and Vite's CSS import handling require no extra PostCSS plugins. No font files are bundled.

## Code quality

Prettier uses two spaces, single quotes, no semicolons, trailing commas, LF endings and a 100-character print width. Run `pnpm format` to format source and configuration files; generated routes, build output and the lockfile are excluded.

TypeScript enables strict mode plus checks for unchecked indexed access, exact optional properties, unused locals and parameters, missing returns, overrides, switch fallthrough, unchecked side-effect imports, unreachable code and unused labels. Library declaration checking remains skipped.

ESLint uses recommended JavaScript rules, strict type-aware TypeScript rules, exhaustive switch checks, type-only import checks and the recommended React Hooks rules. Lint warnings fail the check. Run `pnpm lint` to check or `pnpm lint:fix` to apply safe automatic fixes. Generated routes and build output are excluded. Formatting is handled separately by Prettier.

TypeScript is pinned to 6.0.3 for compatibility with the installed `typescript-eslint` version. Keep compiler upgrades within its supported range.
