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

## Button

- Import from `@/components/ui/Button/Button`. `appearance` accepts `transparent`, `primary` (default), or `secondary`. Standard button props, including `onClick`, `disabled`, and ARIA attributes, are supported; `type` defaults to `button`.
- All appearances share padding, an 8px radius, a 1px border and the card's 2px accent focus outline with 2px offset.
- `--size-button-padding-block` is 8px on mobile and 12px from 768px; `--size-button-padding-inline` is 12px on mobile and 16px from 768px.
- Transparent uses transparent background/border and primary text, with a tinted hover surface. Primary uses accent background, white text and accent-deep hover. Secondary uses the default white surface, accent border, primary text and a tinted hover surface. Disabled buttons do not receive hover changes.
- Live examples: `/design-system/button`, with one example per appearance.

## Modal

- Import from `@/components/ui/Modal/Modal`. Supply `open`, `onClose`, a text `title`, and `children`; `className` is optional. Set `open` to false in `onClose`.
- Uses native `dialog.showModal()` for modal focus handling. Escape, the transparent close Button with Lucide's `X`, and native dialog closure notify `onClose`. The title labels the dialog.
- Content fills the available body height and scrolls beneath a fixed header; an open instance locks document scrolling. Closing or unmounting releases the lock.
- Padding follows `--size-modal-padding` (card padding). Mobile fills the viewport below a base-spacing top gap, with square bottom corners. From 768px it is centred, with width capped at `--size-page-max-width` minus twice `--size-base`, and viewport gutters of `--size-base`.
- Live example: `/design-system/modal`, with large scrollable content using the component's responsive sizing.

## Grid

- Import from `@/components/ui/Grid/Grid`. Renders a div and accepts standard div props, including children and className.
- Auto-fitting columns share available width equally. `--size-grid-item-min-width` defaults to 160px on mobile and 288px from 768px. Pages can override it through a CSS Module class passed as `className`. Containers narrower than the minimum use one column that fits their width.
- Both row and column gaps use `--size-base`: 12px mobile, 16px desktop.
- Live example: `/design-system/grid`, using simple CardButtons.

## Logo

- Import from `@/components/ui/Logo/Logo`. Renders the Latent Labs SVG copied from the prototype into `src/assets/latent-labs.svg`, with accessible alternative text.
- Preserves the original 247×28 dimensions and violet artwork; scales down to fit its container. Accepts an optional `className`.
- Used in the Projects page header; live example: `/design-system/logo`.

## Pill

- Import from `@/components/ui/Pill/Pill`. A non-interactive span accepting standard span props and children.
- Uses the tinted surface, primary text, body typography, a 4px radius and 2px/8px padding. Live examples: `/design-system/pill`.

## LoadingIndicator

- Import from `@/components/ui/LoadingIndicator/LoadingIndicator` and pass a `message` string. Shows a Lucide LoaderCircle above the message, with a status announcement.
- Uses existing colour, spacing and typography tokens. Disables spinning for reduced-motion preferences. Used for projects and protein loading; live example: `/design-system/loading-indicator`.
