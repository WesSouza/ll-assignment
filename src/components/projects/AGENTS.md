# Project components

- Project domain types live in `@/types/projects`. Preserve nullable PDB IDs, year-only dates, and preformatted metric strings from the supplied metadata.
- `ProjectCard/ProjectCard` accepts `project: Project` and `onOpen(projectId)`. It uses CardButton for native button behaviour and hover/focus styles. Keep children non-interactive.
- Use one bottom-right image badge for the protein array's count and publication date. Use `formatDateOrYear` from `@/utils/dateFormatting`, which reuses an `Intl.DateTimeFormat` with the browser's default locale and UTC timezone. Year-only dates stay as years.
- Mock data lives in `src/data/projects.json`; the Projects page loads it through `@/api-client/projects` and `/api/projects`; preview images live in `public/images/projects`. Use each project's imageUrl, since projects can share images.
- Thumbnail assets are 580×435 WebP images (quality 85), matching the centred 4:3 crop at 2× the current desktop image area. Original PNGs remain in the source `mock/images` folder outside this project.
- Live responsive example: `/design-system/project-card`.

## ProjectModal

- Import from `@/components/projects/ProjectModal/ProjectModal`. Mount with `project` and `onClose`; unmount on close and key by project ID when changing projects to reset protein selection.
- Reuses Modal with the project title in its header. Details show `detailedDescription`, the shared formatted date, all metrics and tags rendered as Pills.
- The body splits into details and visualisation columns from 768px and stacks on mobile. Protein selection uses native radio buttons in a two-column fieldset labelled Protein, directly above Tags, and starts at the first protein. For a single protein, show only its name beneath Protein, without a radio. StructureViewer renders the selected protein.
- Open from Projects page cards or the live example at `/design-system/project-modal`.
- Centre each radio on its label's first line using the inherited line height, including when the label wraps.

## StructureViewer

- Import from `@/components/projects/StructureViewer/StructureViewer` and pass a protein (`ProjectStructure` or undefined). Missing PDB IDs show an unavailable state.
- Loads Mol* on demand through a client-only dynamic import so it stays out of the Worker bundle. Uses a custom canvas and the existing Button for retry, with no Mol* UI stylesheet or changes to global tokens.
- Fetch structures with `@/api-client/proteins`, through `/api/proteins/:pdb`. Successful and in-flight requests are cached in memory by PDB ID; failures are evicted so they can be retried. The endpoint validates PDB IDs and proxies BinaryCIF from RCSB; the browser must not bypass it.
- Each load owns its mount and abort signal. Switching proteins or closing the modal cancels scene loading and disposes WebGL resources. Shared API requests finish to populate the cache. Log every caught component loading error with `console.error`, including cancellation. ResizeObserver keeps the canvas fitted to its container.
- Support loading, error/retry and missing-structure states. Rotation and zoom use Mol* drag, scroll and touch interactions; do not add a toolbar or instruction text below the canvas.
- Chain colours and the canvas background use existing CSS colour tokens; ligand element colours retain their scientific meaning.
