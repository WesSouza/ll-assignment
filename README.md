# Latent Labs Assignment

A web app for the Latent Labs take-home assignment, displaying protein design projects with interactive Mol\* structure viewers. Project cards show a title, summary, date, preview image and metrics. Opening a card reveals project details and a viewer with protein selection, loading, error and retry states.

## Local development

Use Node.js 22.12+ (or a newer version supported by Vite) and pnpm 10.33.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite.

## Architecture

React and strict TypeScript provide the UI, with TanStack Start handling routing and API endpoints. Reusable UI components are separate from project-specific components, and API clients are separate from server handlers. Vite builds the application; Prettier and ESLint keep formatting and code checks consistent.

Cloudflare Workers is the deployment target, serving the HTML shell, assets and API routes. Node.js is used for development tooling and tests; deployed handlers run in the Workers runtime. Server-side rendering is disabled to simplify the browser-based viewer integration, so page content requires JavaScript.

The projects API serves a local copy of the supplied mock data, with image paths adapted for the app. Protein coordinates are fetched through a Worker endpoint from RCSB. Mol\* loads on demand, and the client caches structure downloads for reuse.

## Styling

Component styles use CSS Modules through PostCSS as a simple effective solution. Shared CSS variables in `src/styles/tokens.css` define typography, colour, spacing and border radius; `src/styles/global.css` contains base styles. This keeps component styling scoped while allowing shared visual changes through tokens.

## Routes

- `/` — responsive projects grid using the mock data; cards open project details and an interactive Mol* protein viewer.
- `/api/projects` — returns the mock projects used by the main page.
- `/api/health` — placeholder GET endpoint returning `{"status":"ok"}`.
- `/api/proteins/:pdb` — proxies a protein's BinaryCIF structure from RCSB, with identifier validation, a request timeout and cache headers.
- `/design-system` — Design System, with a Styles reference for typography, semantic colours, spacing and border radius.

## Validation and deployment

```sh
pnpm build
pnpm typecheck
pnpm test
pnpm lint
pnpm format:check
```

The build checks TypeScript and produces the client assets and Worker in `dist/`. Tests cover utilities and API behaviour.

To deploy, authenticate Wrangler with your Cloudflare account, review the Worker name in `wrangler.jsonc`, then run:

```sh
pnpm deploy
```

This builds and publishes the application to Cloudflare Workers. The GitHub repository, deployed app and viewable Figma links are shared separately with the submission.

## Design and project decisions

The visual direction draws on the Latent Labs website and platform preview, particularly their colours and rounded corners. I used Helvetica Neue, with Helvetica and Arial fallbacks, as a practical alternative to Surt. White cards on a pale grey background separate projects, while violet highlights titles and interactions.

I refined the final interface in code, including typography, responsive layouts, loading and error states, and the integrated 3D viewer. Desktop project details sit beside the viewer; on mobile, they stack within a scrollable dialog. I used Figma's MCP integration to bring the final design back into Figma. I am more comfortable using Figma for exploration and code for final designs.

## Chosen pillar: Design System

The design system focuses on the components needed for this application, with shared tokens and reusable cards, buttons, dialogs and loading indicators. The `/design-system` showcase makes these foundations and components easy to inspect.

## Time, scope and limitations

I worked on the project in separate chunks, spending approximately two hours designing and three hours coding.

I prioritised the projects-to-viewer flow and a small, consistent design system. The viewer uses a focused molecular canvas rather than the full Mol\* interface, and the details panel shows the description, date, metrics and tags without exposing every field in the dataset.

## Sources and AI assistance

- The assignment's supplied `mock/projects.json` and preview images provide the project content.
- The [Latent Labs website](https://www.latentlabs.com/) and platform preview informed the visual direction; the wordmark is a Latent Labs brand asset.
- [Mol\*](https://molstar.org/) provides protein visualisation, with coordinates from the [RCSB PDB BinaryCIF service](https://www.rcsb.org/docs/programmatic-access/file-download-services).
- [Lucide](https://lucide.dev/) provides interface icons.

I used Codex with GPT 6 Astra and individually crafted prompts to build design-system components, project components, pages and API endpoints. I manually reviewed and iterated on each stage to match my intent. Figma's MCP integration was used to bring the final design into Figma.
