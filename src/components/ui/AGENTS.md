# UI components

- Follow the repository's AGENTS.md. Keep component notes here brief and out of README.md.
- Keep each component in its own directory with a colocated CSS Module. Use camelCase classes without component prefixes and `cx` from `@/utils/cx` to combine them.
- Use semantic colour, typography, padding and radius tokens. Examples in the Design System should render the real components and respond to the browser viewport.

## CardButton

- Import from `@/components/ui/Card/CardButton`. The CardButton module currently exports only `CardButton` and its props type.
- Renders a native `<button type="button">`; pass an `onClick` callback and non-interactive children. Standard button attributes, `className`, `disabled` and ARIA attributes are supported.
- Uses `--size-card-padding` and `--radius-card`: both are 12px on mobile and 16px from 768px.
- Uses the default surface, a transparent border that becomes accent on hover, and an accent focus outline. Disabled cards do not receive the hover border.
- Live example: `/design-system/card`.
