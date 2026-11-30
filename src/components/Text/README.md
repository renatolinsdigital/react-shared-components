# Text

Text in one of the system's type roles, at a step of its type scale, in one of its colours. Use it
for the app's own paragraphs, headings, labels and inline emphasis, so they match the components.

The element and the look are separate. `as` picks the element, for its meaning: a paragraph, a
heading in the page outline, a span inside other text. The other props pick the look. A `<h2>`
can be small, and a `<p>` can be large; neither gets anything from the browser's defaults.

## Usage

```tsx
import { Text } from 'rl-react-components';

<Text as="h2" variant="display" size="2xl">Projects</Text>

<Text tone="secondary">
  Twelve case studies, <Text as="span" weight="semibold">newest first</Text>.
</Text>

<Text variant="eyebrow" tone="accent">Case study</Text>
<Text variant="label" tone="secondary">Published</Text>
<Text as="code" variant="mono" size="sm">npm run build</Text>

// One line with an ellipsis, or a number of lines
<Text truncate>A title too long for its column</Text>
<Text truncate={2}>A description that may run on…</Text>
```

## Props

| Prop        | Type                                                                                              | Default         | Description                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------- | --------------- | --------------------------------------------------------------------------- |
| `children`  | `ReactNode`                                                                                       | required        | The text.                                                                   |
| `as`        | `ElementType`                                                                                     | `'p'`           | The element or component to render. Sets the meaning, not the look.         |
| `variant`   | `'body' \| 'display' \| 'label' \| 'eyebrow' \| 'mono'`                                           | `'body'`        | The type role. See below.                                                   |
| `size`      | `'xs' \| 'sm' \| 'base' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| '3xl' \| '4xl' \| '5xl'`              | the variant's   | A step of the type scale.                                                   |
| `weight`    | `'regular' \| 'medium' \| 'semibold' \| 'bold'`                                                   | the variant's   | 400, 500, 600 or 700.                                                       |
| `italic`    | `boolean`                                                                                         | `false`         | Sets the text in italics.                                                   |
| `tone`      | `'default' \| 'secondary' \| 'muted' \| 'accent' \| 'danger' \| 'success' \| 'warning' \| 'info'` | none: inherited | A colour token.                                                             |
| `align`     | `'start' \| 'center' \| 'end'`                                                                    | none: inherited | The text alignment. `start` and `end` follow the writing direction.         |
| `truncate`  | `boolean \| number`                                                                               | none            | `true` keeps one line, ending in an ellipsis. A number clamps to that many. |
| `className` | `string`                                                                                          | none            | Added after the internal classes.                                           |

Every other attribute of an HTML element passes through, such as `id`, `lang`, `title` or an
`aria-*` attribute. The types `TextVariant`, `TextSize`, `TextWeight` and `TextTone` are exported.

## Variants

Each variant is a type role from the design system. Without `size` or `weight`, the variant
decides them; with them, the props win.

| Variant   | Font               | Size without `size` | Weight without `weight` | Case and spacing     | For                                     |
| --------- | ------------------ | ------------------- | ----------------------- | -------------------- | --------------------------------------- |
| `body`    | The font around it | The size around it  | The weight around it    | As written           | Paragraphs, and spans inside other text |
| `display` | Space Grotesk      | The size around it  | Semibold, 600           | Letters drawn closer | Titles and headings: give them a `size` |
| `label`   | The font around it | `sm`, 0.875rem      | Medium, 500             | Uppercase, 0.05em    | Short labels, like the fields' labels   |
| `eyebrow` | JetBrains Mono     | `xs`, 0.75rem       | Regular, 400            | Uppercase, 0.1em     | A category or kicker above a title      |
| `mono`    | JetBrains Mono     | The size around it  | The weight around it    | As written           | Code, versions, numbers that line up    |

Body text has a line height of 1.6, display text 1.2, labels and eyebrows 1.4. Mono text keeps
the line height around it, so it can sit inside a paragraph.

`body` and `label` take the font around them, as the buttons and fields do: set Inter on the app's
`<body>`. The fonts the theme suggests, and how to load them, are in
[Using the same fonts](../../../docs/design-system.md#using-the-same-fonts).

## Sizes

| `size` | rem      | px  |
| ------ | -------- | --- |
| `xs`   | 0.75rem  | 12  |
| `sm`   | 0.875rem | 14  |
| `base` | 1rem     | 16  |
| `md`   | 1.125rem | 18  |
| `lg`   | 1.25rem  | 20  |
| `xl`   | 1.5rem   | 24  |
| `2xl`  | 2rem     | 32  |
| `3xl`  | 2.5rem   | 40  |
| `4xl`  | 3.5rem   | 56  |
| `5xl`  | 5rem     | 80  |

The sizes are in rem, so they follow the visitor's browser font size. What each step is for is in
[The design system](../../../docs/design-system.md#the-scale).

## Truncating

`truncate` keeps the text to one line and ends it with an ellipsis; `truncate={3}` clamps it to
three lines. Either needs a box with a width to clip against: a block element such as the default
`<p>`, or a flex or grid item. A `span` in the middle of a line cannot be cut.

The full text stays in the page, so a screen reader reads all of it. A visitor who sees only part
of it may need another way to read the rest, such as a `title` or a link to the full page.

## Accessibility

- Pick `as` for meaning and `size` for looks. A heading that should look small is still a heading:
  `<Text as="h3" variant="label">`. Large text that is not a heading stays a `<p>`.
- `as="strong"` and `as="em"` say the text matters, but they no longer look bold or italic on
  their own: add `weight="bold"` or `italic`.
- `tone="muted"` is below the 4.5:1 contrast of WCAG AA in dark mode and on the light page
  background. Keep it for hints a visitor can do without. The measured contrast of every tone is
  in [Theming](../../../docs/theming.md#contrast).
- A colour alone does not tell a screen reader anything: a `danger` line should say what went
  wrong in its words.
