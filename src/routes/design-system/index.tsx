import { createFileRoute } from '@tanstack/react-router'
import { cx } from '@/utils/cx'
import styles from './design-system.module.css'

const toneClasses = {
  accent: styles.toneAccent,
  primary: styles.tonePrimary,
  secondary: styles.toneSecondary,
}

export const Route = createFileRoute('/design-system/')({
  head: () => ({ meta: [{ title: 'Styles · Design System · ll-assignment' }] }),
  component: Styles,
})

const typography = [
  {
    label: 'Page Title',
    token: 'page-title',
    pixels: 32,
    weight: 'Medium',
    tone: 'accent',
    sampleClass: styles.pageTitleSample,
  },
  {
    label: 'Card Title, Desktop',
    token: 'card-title',
    pixels: 16,
    weight: 'Medium',
    tone: 'accent',
    sampleClass: styles.cardTitleDesktop,
  },
  {
    label: 'Card Title, Mobile',
    token: 'card-title',
    pixels: 14,
    weight: 'Medium',
    tone: 'accent',
    sampleClass: styles.cardTitleMobile,
  },
  {
    label: 'Modal Title, Desktop',
    token: 'modal-title',
    pixels: 22,
    weight: 'Medium',
    tone: 'accent',
    sampleClass: styles.modalTitleDesktop,
  },
  {
    label: 'Modal Title, Mobile',
    token: 'modal-title',
    pixels: 16,
    weight: 'Medium',
    tone: 'accent',
    sampleClass: styles.modalTitleMobile,
  },
  {
    label: 'Body, Desktop',
    token: 'body',
    pixels: 14,
    weight: 'Regular',
    tone: 'primary',
    sampleClass: styles.bodyDesktop,
  },
  {
    label: 'Body, Mobile',
    token: 'body',
    pixels: 12,
    weight: 'Regular',
    tone: 'primary',
    sampleClass: styles.bodyMobile,
  },
  {
    label: 'Headline, Desktop',
    token: 'headline',
    pixels: 12,
    weight: 'Regular',
    tone: 'primary',
    sampleClass: styles.headlineDesktop,
  },
  {
    label: 'Headline, Mobile',
    token: 'headline',
    pixels: 10,
    weight: 'Regular',
    tone: 'primary',
    sampleClass: styles.headlineMobile,
  },
  {
    label: 'Section Title, Desktop',
    token: 'section-title',
    pixels: 14,
    weight: 'Medium',
    tone: 'secondary',
    sampleClass: styles.sectionTitleDesktop,
  },
  {
    label: 'Section Title, Mobile',
    token: 'section-title',
    pixels: 12,
    weight: 'Medium',
    tone: 'secondary',
    sampleClass: styles.sectionTitleMobile,
  },
] as const

const colours = [
  { label: 'Accent', hex: '#5955D7', semantic: 'accent' },
  { label: 'Accent Deep', hex: '#403CA5', semantic: 'accent-deep' },
  { label: 'Text Primary', hex: '#272727', semantic: 'text-primary' },
  { label: 'Text Secondary', hex: '#535466', semantic: 'text-secondary' },
  { label: 'Text On Accent', hex: '#FFFFFF', semantic: 'text-on-accent' },
  { label: 'Surface Page', hex: '#F2F2F2', semantic: 'surface-page' },
  { label: 'Surface Default', hex: '#FFFFFF', semantic: 'surface-default' },
  { label: 'Surface Selected', hex: '#D1D0F4', semantic: 'surface-selected' },
  { label: 'Surface Tinted', hex: '#ECEBF9', semantic: 'surface-tinted' },
  { label: 'Border Default', hex: '#CCCBDA', semantic: 'border-default' },
] as const

const spacing = [
  { name: 'hairline', pixels: 1 },
  { name: 'xxs', pixels: 2 },
  { name: 'xs', pixels: 4 },
  { name: 's', pixels: 8 },
  { name: 'm', pixels: 12 },
  { name: 'l', pixels: 16 },
  { name: 'xl', pixels: 32 },
  { name: 'xxl', pixels: 64 },
] as const

const radii = [
  { name: 'none', pixels: 0 },
  { name: 's', pixels: 4 },
  { name: 'm', pixels: 8 },
  { name: 'l', pixels: 12 },
  { name: 'xl', pixels: 16 },
] as const

function Styles() {
  return (
    <section aria-labelledby="styles-title">
      <h2 id="styles-title" className={styles.subtitle}>
        Styles
      </h2>
      <div className={styles.stylesGrid}>
        <section className={styles.panel} aria-labelledby="typography-title">
          <h3 id="typography-title" className={styles.sectionTitle}>
            Typography
          </h3>
          <div className={styles.typeList}>
            {typography.map(({ label, token, pixels, weight, tone, sampleClass }) => (
              <div key={label} className={styles.typeItem}>
                <h4 className={styles.label}>{label}</h4>
                <p className={cx(styles.typeSample, toneClasses[tone], sampleClass)}>
                  Helvetica Neue, {weight}, {pixels}px
                </p>
                <code className={styles.token}>--font-{token}</code>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.panel} aria-labelledby="colours-title">
          <h3 id="colours-title" className={styles.sectionTitle}>
            Colours
          </h3>
          <ul className={styles.colourList}>
            {colours.map(({ label, hex, semantic }) => (
              <li key={semantic} className={styles.colourItem}>
                <span
                  className={styles.swatch}
                  style={{ backgroundColor: `var(--colour-${semantic})` }}
                  aria-hidden="true"
                />
                <div className={styles.colourDescription}>
                  <h4 className={styles.label}>
                    {label} ({hex})
                  </h4>
                  <code className={styles.token}>--colour-{semantic}</code>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.panelStack}>
          <section className={styles.panel} aria-labelledby="spacing-title">
            <h3 id="spacing-title" className={styles.sectionTitle}>
              Spacing
            </h3>
            <ul className={styles.spacingList}>
              {spacing.map(({ name, pixels }) => (
                <li key={name}>
                  <div className={styles.spacingLabel}>
                    <code>--size-{name}</code>
                    <span className={styles.token}>{pixels}px</span>
                  </div>
                  <div className={styles.spacingTrack} aria-hidden="true">
                    <span className={styles.spacingBar} style={{ width: `var(--size-${name})` }} />
                  </div>
                </li>
              ))}
            </ul>
            <div className={styles.semanticSpacing}>
              <h4 className={styles.label}>Page maximum width</h4>
              <code className={styles.token}>--size-page-max-width</code>
              <span>1440px</span>
            </div>
            <div className={styles.semanticSpacing}>
              <h4 className={styles.label}>Base spacing</h4>
              <code className={styles.token}>--size-base</code>
              <span>12px mobile / 16px desktop</span>
            </div>
            <div className={styles.semanticSpacing}>
              <h4 className={styles.label}>Grid item minimum width</h4>
              <code className={styles.token}>--size-grid-item-min-width</code>
              <span>160px mobile / 288px desktop</span>
            </div>
            <div className={styles.semanticSpacing}>
              <h4 className={styles.label}>Card padding</h4>
              <code className={styles.token}>--size-card-padding</code>
              <span>12px mobile / 16px desktop</span>
              <div className={styles.paddingPreview} aria-hidden="true">
                <span />
              </div>
            </div>
            <div className={styles.semanticSpacing}>
              <h4 className={styles.label}>Modal padding</h4>
              <code className={styles.token}>--size-modal-padding</code>
              <span>12px mobile / 16px desktop</span>
            </div>
            <div className={styles.semanticSpacing}>
              <h4 className={styles.label}>Button padding</h4>
              <code className={styles.token}>--size-button-padding-block</code>
              <span>8px mobile / 12px desktop</span>
              <code className={styles.token}>--size-button-padding-inline</code>
              <span>12px mobile / 16px desktop</span>
              <div
                className={cx(styles.paddingPreview, styles.buttonPaddingPreview)}
                aria-hidden="true"
              >
                <span />
              </div>
            </div>
          </section>
          <section className={styles.panel} aria-labelledby="radius-title">
            <h3 id="radius-title" className={styles.sectionTitle}>
              Border radius
            </h3>
            <ul className={styles.radiusList}>
              <li className={styles.radiusItem}>
                <span
                  className={cx(styles.radiusPreview, styles.modalRadiusPreview)}
                  aria-hidden="true"
                />
                <div className={styles.colourDescription}>
                  <span>Modal: 12px top corners mobile / 16px desktop</span>
                  <code className={styles.token}>--radius-modal</code>
                </div>
              </li>
              {radii.map(({ name, pixels }) => (
                <li key={name} className={styles.radiusItem}>
                  <span
                    className={styles.radiusPreview}
                    style={{ borderRadius: `var(--radius-${name})` }}
                    aria-hidden="true"
                  />
                  <div className={styles.colourDescription}>
                    <span>{pixels}px</span>
                    <code className={styles.token}>--radius-{name}</code>
                  </div>
                </li>
              ))}
              <li className={styles.radiusItem}>
                <span
                  className={cx(styles.radiusPreview, styles.cardRadiusPreview)}
                  aria-hidden="true"
                />
                <div className={styles.colourDescription}>
                  <span>Card: 12px mobile / 16px desktop</span>
                  <code className={styles.token}>--radius-card</code>
                </div>
              </li>
              <li className={styles.radiusItem}>
                <span
                  className={cx(styles.radiusPreview, styles.buttonRadiusPreview)}
                  aria-hidden="true"
                />
                <div className={styles.colourDescription}>
                  <span>Button: 8px</span>
                  <code className={styles.token}>--radius-button</code>
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  )
}
