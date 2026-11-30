# Project components

- Project domain types live in `@/types/projects`. Preserve nullable PDB IDs, year-only dates, and preformatted metric strings from the supplied metadata.
- `ProjectCard/ProjectCard` accepts `project: Project` and `onOpen(projectId)`. It uses CardButton for native button behaviour and hover/focus styles. Keep children non-interactive.
- Use one bottom-right image badge for the protein array's count and publication date. Use `formatDateOrYear` from `@/utils/dateFormatting`, which reuses an `Intl.DateTimeFormat` with the browser's default locale and UTC timezone. Year-only dates stay as years.
- Mock data lives in `src/data/projects.json`; preview images live in `public/images/projects`. Use each project's imageUrl, since projects can share images.
- Thumbnail assets are 580×435 WebP images (quality 85), matching the centred 4:3 crop at 2× the current desktop image area. Original PNGs remain in the source `mock/images` folder outside this project.
- Live responsive example: `/design-system/project-card`.
