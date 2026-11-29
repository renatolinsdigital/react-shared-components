# Theming

The library has one theme, in two colour modes: dark and light. The colours are CSS custom
properties, so the mode can change at runtime and an app can override any colour. Why the system
works this way is in [The design system](design-system.md#2-one-theme-two-modes).

## Contents

- [Choosing the mode](#choosing-the-mode)
- [The colour tokens](#the-colour-tokens)
- [Overriding a colour](#overriding-a-colour)
- [Contrast](#contrast)
- [Canvases](#canvases)
- [Fonts](#fonts)
- [What cannot be overridden](#what-cannot-be-overridden)

## Choosing the mode

`styles.css` declares the colour tokens. Dark is the default. Put `data-theme="light"` on
`<html>` to switch the page to light mode:

```ts
document.documentElement.dataset.theme = 'light';
```

The attribute works on any element, for that element and everything inside it. A band that stays
dark in a light page takes `data-theme="dark"`:

```tsx
<section data-theme="dark">
  <Card title="Featured" description="This card stays dark when the page is light." />
</section>
```

The switch itself, and remembering the visitor's choice, belong to the app. The demo page starts
from the system preference, remembers the choice in `localStorage`, and sets the mode in
`index.html` before the first paint, so a light-mode visitor never sees a dark flash: see
[demo/index.html](../demo/index.html) and [demo/theme.ts](../demo/theme.ts).

## The colour tokens

| Token                                                                                      | Used for       |
| ------------------------------------------------------------------------------------------ | -------------- |
| `--color-bg`, `--color-bg-elevated`, `--color-bg-card`, `--color-bg-input`                 | Surfaces       |
| `--color-border`, `--color-border-hover`                                                   | Borders        |
| `--color-text`, `--color-text-secondary`, `--color-text-muted`                             | Text           |
| `--color-accent`, `--color-accent-hover`, `--color-accent-dim`, `--color-accent-secondary` | Accent         |
| `--color-danger`, `--color-success`, `--color-warning`, `--color-info`                     | Status colours |

The values of both modes live in [src/styles/\_theme.scss](../src/styles/_theme.scss).

## Overriding a colour

Override a token in the app's own CSS, loaded after the library's stylesheet:

```css
:root {
  --color-accent: #ff4466;
  --color-accent-hover: #ff6680;
  --color-accent-dim: rgba(255, 68, 102, 0.1);
}
```

Change the accent's three tokens together: `-hover` is the hover fill of a primary button and a
pressed tag, and `-dim` tints the focus ring of the fields, the current `SideNav` link and a
hovered tag.

A rule on `:root` changes the token in both modes, as long as the mode is set on `<html>`. To give
each mode its own value, target the attribute:

```css
:root,
[data-theme='dark'] {
  --color-accent: #ff4466;
}

[data-theme='light'] {
  --color-accent: #b0002a;
}
```

The second form also reaches parts of the page with their own `data-theme`, which declare their
palette on themselves and so ignore a rule on `:root`.

## Contrast

The contrast of each text colour on the two main surfaces, measured with the WCAG formula.
WCAG AA asks for 4.5:1 for body text.

| Token                    | Dark, on `bg` | Dark, on `bg-elevated` | Light, on `bg` | Light, on `bg-elevated` |
| ------------------------ | ------------- | ---------------------- | -------------- | ----------------------- |
| `--color-text`           | 18.2:1        | 16.9:1                 | 17.2:1         | 18.7:1                  |
| `--color-text-secondary` | 7.0:1         | 6.5:1                  | 6.8:1          | 7.5:1                   |
| `--color-text-muted`     | 3.5:1         | 3.2:1                  | 4.3:1          | 4.7:1                   |
| `--color-accent`         | 16.7:1        | 15.6:1                 | 5.0:1          | 5.5:1                   |
| `--color-danger`         | 5.8:1         | 5.4:1                  | 5.2:1          | 5.6:1                   |
| `--color-success`        | 9.4:1         | 8.8:1                  | 4.5:1          | 5.0:1                   |
| `--color-warning`        | 10.4:1        | 9.7:1                  | 4.6:1          | 5.0:1                   |
| `--color-info`           | 10.6:1        | 9.9:1                  | 5.1:1          | 5.5:1                   |

Every text colour reaches 4.5:1 except `--color-text-muted`, which stays under it in dark mode and
on the light page background. The components use it for placeholders and small secondary labels,
such as `Card`'s eyebrow and `SideNav`'s group titles. In the app's own markup, keep it for hints
a visitor can do without.

The text of a primary button, `--color-bg` on `--color-accent`, measures 16.7:1 in dark mode and
5.0:1 in light mode. An override of the accent should be checked against the same numbers.

## Canvases

A canvas cannot read CSS custom properties, so `MatrixContainer` and `OrbitalDots` take their
colour in their `config`, as an `'r,g,b'` string. A page with both modes passes the colour of the
active one:

```tsx
import { MATRIX_THEME_CONFIG, MatrixContainer, OrbitalDots } from 'react-shared-components';

// theme is 'dark' or 'light', from the app's own state
const matrixConfig = useMemo(() => MATRIX_THEME_CONFIG[theme], [theme]);
const dotsConfig = useMemo(
  () => ({ color: theme === 'light' ? '82,115,0' : '200,255,0' }),
  [theme],
);

<MatrixContainer config={matrixConfig}>...</MatrixContainer>
<OrbitalDots config={dotsConfig}>...</OrbitalDots>
```

`MATRIX_THEME_CONFIG` holds a quiet backdrop per mode: small, faint glyphs in a green that reads
on that mode's background. The rain's own defaults are bright green at full strength, drawn for a
dark page, so a page with a light mode should pass a colour. The demo keeps the accent of each
mode as `r,g,b` in [demo/theme.ts](../demo/theme.ts). After overriding `--color-accent`, pass the
new colour to the canvases as well.

## Fonts

The components name three fonts, and fall back to system fonts without them. The app loads them,
in these weights:

| Font           | For                      | Weights    |
| -------------- | ------------------------ | ---------- |
| Inter          | Body text and controls   | 400 to 700 |
| Space Grotesk  | Titles and display text  | 400 to 700 |
| JetBrains Mono | Labels, code and numbers | 400, 500   |

For example, from Google Fonts:

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
/>
```

Buttons, fields and `Text`'s body and label text take the page's font, so set Inter on the app's
`<body>` for them to match the rest. Why each font has the job it has is in
[The design system](design-system.md#typography).

## What cannot be overridden

Only the colours are custom properties. Spacing, font sizes, weights, line heights, letter
spacing, radii, durations and breakpoints are Sass values, compiled into `styles.css` as plain
numbers: they are the system's constants, and a
CSS variable cannot change them. To adjust one component, pass a `className`; its rules join the
component's own, and the app's stylesheet, loaded after the library's, wins at equal specificity.
