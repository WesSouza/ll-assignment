# Shared styles and design tokens

- Follow the repository's AGENTS.md. Keep design-system details here and in the Design System page, not in README.md.
- `tokens.css` owns shared CSS variables. `global.css` owns resets and document defaults. Keep page and component selectors in their colocated CSS Modules.
- CSS is processed by PostCSS through Vite. Prefer native CSS features and existing dependencies.

## Colours

- Define named palette variables first, then semantic aliases referencing them. Components use semantic aliases rather than palette colours or hex values.
- Preserve the existing roles: `--colour-accent`, `--colour-accent-deep`, `--colour-text-primary`, `--colour-text-secondary`, `--colour-surface-page`, `--colour-surface-default`, `--colour-surface-selected`, `--colour-surface-tinted`, and `--colour-border-default`.
- Keep the Design System page on `--colour-surface-page` so default-surface components remain visible. Colour samples show semantic names, hex values and semantic variable names.
- `--colour-text-on-accent` aliases white for text on accent surfaces, including primary buttons.

## Spacing and radius

- Use fixed pixels for spacing and radius. The `--size-*` scale is hairline 1px, xxs 2px, xs 4px, s 8px, m 12px, l 16px, xl 32px and xxl 64px.
- Use primitive sizes directly for general spacing; define semantic aliases when a component needs a shared responsive value.
- `--size-card-padding` references `--size-m` on mobile and `--size-l` from 768px.
- `--size-base` is 12px on mobile and 16px from 768px. Card padding aliases this value, and `--size-modal-padding` aliases card padding.
- `--size-grid-item-min-width` is 160px on mobile and 288px from 768px. Grid uses it for auto-fitting equal-width columns; pages may override it in their CSS Modules. Grid gaps use `--size-base`.
- `--size-page-max-width` is 1440px. The Projects page uses it with automatic inline margins, `--size-xl` vertical padding and `--size-base` horizontal padding. The modal subtracts twice the base spacing for its desktop maximum width.
- `--radius-modal` aliases card radius. On mobile, apply it only to the top corners; desktop uses it on all corners.
- Radius primitives are `--radius-none` (0px), `--radius-s` (4px), `--radius-m` (8px), `--radius-l` (12px) and `--radius-xl` (16px).
- `--radius-card` references `--radius-l` on mobile and `--radius-xl` from 768px.
- Buttons use `--size-button-padding-block` (8px mobile, 12px desktop), `--size-button-padding-inline` (12px mobile, 16px desktop), and `--radius-button` (8px). All appearances share these values; desktop starts at 768px.

## Typography

- Font sizes use rem, calculated from a 16px root. Keep `html` at `font-size: 100%` to respect browser preferences.
- Interpret the reference's numbers as pixels despite its pt labels: 24 means 24px, represented as 1.5rem. Do not apply a point-to-pixel conversion.
- Use Helvetica Neue with Helvetica, Arial and sans-serif fallbacks. Regular weight is 400; medium is 500. Line heights are unitless: headings 1.25, body 1.5.
- Combine family, weight, size and line height in semantic `--font-*` presets. Components use `font: var(--font-section-title)` or another role; colour remains separate.
- Use one responsive token per role, without desktop/mobile suffixes. Set mobile sizes by default and override their size variables at 768px.

| Role          | Mobile | Desktop | Weight  |
| ------------- | ------ | ------- | ------- |
| Page title    | 24px   | 24px    | Medium  |
| Card title    | 12px   | 14px    | Medium  |
| Modal title   | 14px   | 18px    | Medium  |
| Body          | 10px   | 12px    | Regular |
| Headline      | 8px    | 10px    | Regular |
| Section title | 10px   | 12px    | Medium  |

## Design System reference

- Navigation labels match the item's component folder name exactly, such as `Card` or `ProjectCard`.
- Each example's heading and document title match its exported component name exactly, such as `CardButton` or `ProjectCard`. Folder names and exported component names can differ; preserve that distinction.
- Keep desktop and mobile typography samples visible together. Set their fixed rem sizes manually in the page's CSS Module; this is an intentional exception to automatic responsive sizing.
- Show the same responsive font variable beneath both samples. Keep the page concise: samples, values and variable names rather than explanatory prose.
- Live component examples use the real components and respond to the browser viewport.
- The typography/component breakpoint is 768px. The Styles reference uses three columns from 1200px. Breakpoints use pixels.
- Update the reference page and relevant AGENTS.md files when shared tokens change.
