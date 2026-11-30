# Project components

- Project domain types live in `@/types/projects`. Preserve nullable PDB IDs, year-only dates, and preformatted metric strings from the supplied metadata.
- `ProjectCard/ProjectCard` accepts `project: Project` and `onOpen(projectId)`. It uses CardButton for native button behaviour and hover/focus styles. Keep children non-interactive.
- Use one bottom-right image badge for the protein array's count and publication date. Use `formatDateOrYear` from `@/utils/dateFormatting`, which reuses an `Intl.DateTimeFormat` with the browser's default locale and UTC timezone. Year-only dates stay as years.
- Mock data lives in `src/data/projects.json`; preview images live in `public/images/projects`. Use each project's imageUrl, since projects can share images.
- Thumbnail assets are 580×435 WebP images (quality 85), matching the centred 4:3 crop at 2× the current desktop image area. Original PNGs remain in the source `mock/images` folder outside this project.
- Live responsive example: `/design-system/project-card`.

## ProjectModal

- Import from `@/components/projects/ProjectModal/ProjectModal`. Mount with `project` and `onClose`; unmount on close and key by project ID when changing projects to reset protein selection.
- Reuses Modal with the project title in its header. Details show `detailedDescription`, the shared formatted date, all metrics and tags rendered as Pills.
- The body splits into details and visualisation columns from 768px and stacks on mobile. Protein selection uses native radio buttons in a two-column fieldset labelled Protein, directly above Tags, and starts at the first protein. For a single protein, show only its name beneath Protein, without a radio. The visualisation remains a blank placeholder; do not load structures yet.
- Open from Projects page cards or the live example at `/design-system/project-modal`.
