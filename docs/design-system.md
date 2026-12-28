# The design system

React Shared Components is a small design system, not a loose set of components. The components
are the visible part of a smaller set of decisions: one colour palette in two modes, scales for
space, type, shape and motion, three suggested typefaces with fixed jobs, and rules about who owns
layout, words and brand. Every component draws on the same decisions, so screens built from them
match without the app having to make those decisions again.

This page explains those decisions and the reasons for them. For the tokens themselves and how to
override them, see [Theming](theming.md).

## Contents

- [What the system is made of](#what-the-system-is-made-of)
- [Principles](#principles)
- [Typography](#typography)
- [Iconography](#iconography)
- [Interaction states](#interaction-states)
- [Print](#print)
- [How a component's API is shaped](#how-a-components-api-is-shaped)
- [How consistency is kept](#how-consistency-is-kept)
- [What the system leaves to the app](#what-the-system-leaves-to-the-app)
- [Extending the system](#extending-the-system)

## What the system is made of

| Layer      | What it holds                                                                             | Where it lives                                 |
| ---------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Tokens     | Two colour palettes; font families; scales for space, type, radii, motion and breakpoints | [\_theme.scss](../src/styles/_theme.scss)      |
| Helpers    | `translucent()`, `palette()` and `respond-to()`, which apply the tokens                   | [\_mixins.scss](../src/styles/_mixins.scss)    |
| Components | The components and hooks, each with its styles, a test and a README                       | [src/components](../src/components)            |
| Reference  | The demo page: every component live, in both modes, with no CSS reset under it            | [demo/](../demo), described in [Demo](demo.md) |

The colour tokens reach the browser as CSS custom properties, so an app can change them. The
other scales are compiled into `styles.css` as plain values: they are the system's constants.

## Principles

### 1. Decide once, in tokens

A component reaches for a token before it writes a value. Colours, spacing, font sizes, radii,
durations and breakpoints all have names, and the components use the names. Changing a token
changes every component that uses it, in step.

Colour is held to this most strictly: every colour a component paints is a token, with one
exception. Shadows are black at low opacity in both modes, because a shadow darkens whatever is
under it rather than adding a colour of its own. A translucent colour is written
`translucent($color-accent, 0.1)`, which mixes in the browser, so it follows the mode like the
token it comes from.

The few literal sizes left in the styles are optical adjustments inside one component, such as
the 10.5px mono eyebrow on a `Card` or its 34px icon tile. A value that two components share
belongs in the tokens.

The scales:

| Scale       | Steps                                                                        |
| ----------- | ---------------------------------------------------------------------------- |
| Spacing     | 0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 6 and 8rem (`$space-xs` to `$space-6xl`)      |
| Type        | 0.75rem to 5rem (`$font-size-xs` to `$font-size-5xl`), and a fluid hero size |
| Weight      | 400, 500, 600 and 700 (`$font-weight-regular` to `$font-weight-bold`)        |
| Line height | 1.2, 1.4 and 1.6 (`$line-height-tight`, `-snug` and `-base`)                 |
| Tracking    | -0.01em, 0.05em and 0.1em (`$tracking-tight`, `-label` and `-eyebrow`)       |
| Radii       | 4, 8, 12 and 16px, and a full pill                                           |
| Motion      | 150ms, 250ms and 400ms                                                       |
| Breakpoints | 640, 768, 1024, 1280 and 1600px (`sm` to `xxl`)                              |

### 2. One theme, two modes

There is one theme, in a dark mode and a light mode. Both palettes use the same token names, so
no component ever asks which mode it is in: it paints `--color-text` on `--color-bg-elevated`,
and the palette decides what those are.

The mode belongs to a part of the page, not to the whole of it. `data-theme` on `<html>` sets it
for the page, and `data-theme` on any element sets it for that element and everything inside, so
a dark band can sit in a light page.

Light mode is not dark mode inverted. Each palette was chosen for its own background. The dark
accent, a bright lime (`#c8ff00`), would vanish on a pale surface, so light mode deepens it to an
olive green (`#527300`) that still reads as text. The status colours are deepened the same way.
The measured contrast of every text colour is in [Theming](theming.md#contrast).

### 3. One signal colour

The accent means "this one". It marks the primary action, the pressed tag, the current link, the
focused field and the card under the pointer. Nothing else is accent-coloured at rest, so where
the accent appears is where the eye goes. A screen with three primary buttons has no primary
action.

The status colours (danger, success, warning and info) mean status and nothing else: an error
under a field, the danger button, the variants of a toast. No component uses
`--color-accent-secondary`; it is there for the app's own accents, such as a gradient with the
main one.

### 4. A few shapes, each with a meaning

The radius of a thing says what kind of thing it is:

| Shape        | Means                                | Used by                                                                                                                 |
| ------------ | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Pill         | Something you press or pick          | `Button`, `Tag`, `SegmentedControl`'s options, `Switch`'s track, `Pagination`'s page numbers                            |
| 8px corners  | A form field, or a message           | `TextInput`, `TextArea`, `Select`, `Checkbox`, `MarkdownEditor`, `Pagination`'s go-to field, toasts, `Card`'s icon tile |
| 12px corners | A surface that holds content         | `Card`, `Accordion` items                                                                                               |
| 4px corners  | A small item inside something larger | `SideNav` links, `Checkbox`'s box, `IconButton`, `LevelChip`, `MarkdownEditor`'s toolbar buttons, inline code           |

Edges are 1px lines in `--color-border`. On hover they move toward `--color-border-hover` or the
accent, so an edge that changes colour says "this responds".

### 5. Type with roles

The theme suggests three typefaces, each with one job: Inter for reading and for controls, Space
Grotesk for titles, JetBrains Mono for labels that classify and for code. Labels share one voice:
small, uppercase and spaced out. Field labels, buttons, tags, eyebrows and group titles all speak
it, which is a large part of why the components look like one family. The whole of it is under
[Typography](#typography).

### 6. Icons that follow the text

Icons are drawn one way and take the colour and size of the words beside them. They decorate;
the words give the meaning. The rules are under [Iconography](#iconography).

### 7. Space on a scale, and layout belongs to the page

A component sets its inner spacing, its padding and gaps, from the spacing scale. It sets no
outer margin: where a component sits and how much room surrounds it is the page's decision, not
the component's. That is what lets the same `Button` sit in a form, a toolbar and a card without
fighting any of them.

Layout is the job of the layout components. `Container` caps the width at a breakpoint and adds
the side padding. `Section` gives a band of the page its vertical rhythm: 4rem above and below,
5rem from the `md` breakpoint up. `SideNav` goes furthest: it has no position, width or spacing
at all, and fills whatever holds it.

There is one set of breakpoints. Media queries use it from the smallest screen up
(`respond-to(md)` applies from 768px). A `Container` with no size takes the app's page width,
`--container-max-width`, and `Container`'s sizes are named after the breakpoints, so a
`Container size="lg"` stops growing exactly where the `lg` styles begin.

### 8. Motion that explains, and stops when asked

Motion uses three durations: 150ms for colour on small targets, 250ms for borders, colours and
fades, and 400ms for movement, on a curve that starts fast and settles gently. Movement is small
and has a reason: a link card lifts 3px to say it is a link, a button presses in to 97% to
confirm the press, a toast slides in a short way from the side to say it is new. `LevelChip` is
the exception: under the pointer it lifts 2px as an accent edge appears, though nothing happens
on a press.

Everything that moves has a still version for visitors who prefer reduced motion: cards do not
lift, toasts only fade, the canvases draw one frame and stop. Motion that runs on its own, the
canvases and `useRotatingMessage`, has a `paused` switch for a pause control the app provides.
The details are in [Accessibility](accessibility.md#motion).

### 9. Self-contained components

A component brings everything it needs. It sets its own `box-sizing`, margins, borders and font,
so it looks the same in an app with no CSS reset as in one with a strict reset. Its styles are a
CSS module, so its class names are unique and cannot collide with the app's or another
component's. All of it ships in one stylesheet, imported once.

### 10. Words, names and brand come from the app

No component holds a word of interface text. Every label, placeholder and screen reader name
arrives as a prop, so the components work in any language, and where a control would otherwise
have no name for a screen reader, TypeScript requires the prop. See
[Accessibility](accessibility.md#words-come-from-the-app).

No component draws a logo or shows a name either. What an app installs is neutral, and the app
brings its own brand: its logo and name in its own markup, its own accent through the tokens.

## Typography

Most of an interface is words, so most of its consistency is typographic. The system's type
rests on three suggested families with fixed jobs, one scale of sizes, four weights, three line
heights and two letter spacings for capitals. The components set their own text from these, and
[`Text`](../src/components/Text/README.md) applies them to the app's own markup, so a paragraph
the app writes matches a card's description.

### Three families, three jobs

The families are a suggestion. The library ships no font files and loads nothing, so the app
decides what to load. They are what the [demo page](https://react-shared-components.vercel.app)
uses, and taking them is the easy start: each family comes with its job, and the sizes and weights
for each level of text are [set out below](#setting-text-in-the-app).

| Family         | Theme token     | Job                                 | In the components                                                        | Weights to load |
| -------------- | --------------- | ----------------------------------- | ------------------------------------------------------------------------ | --------------- |
| Inter          | `$font-sans`    | Reading, and controls               | Buttons, fields, card descriptions, nav links                            | 400 to 700      |
| Space Grotesk  | `$font-display` | Titles and display text             | Card titles, the `PageHero` heading, `MarkdownEditor`'s preview headings | 400 to 700      |
| JetBrains Mono | `$font-mono`    | Labels that classify, code, numbers | Card eyebrows, `SideNav`'s group titles, the `PageHero` eyebrow          | 400 and 500     |

Inter is quiet and very legible at small sizes, which is what reading text and controls need.
Space Grotesk has more character, so it is kept for the few words a visitor should notice first.
JetBrains Mono gives every letter the same width, which marks text as data rather than prose: a
category, a version, a count. Keep mono text at 400 or 500: with no heavier weight loaded, the
browser would thicken the letters itself, and badly.

The definitions come from the theme, [\_theme.scss](../src/styles/_theme.scss), each family with
its fallbacks:

```scss
$font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
$font-display: 'Space Grotesk', sans-serif;
$font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

These lists are compiled into `styles.css`. Where a family is not loaded, the next in its list
shows, and the components work all the same.

### Using the same fonts

Two steps give an app the demo's fonts.

**1. Load them.** From Google Fonts, in the page's `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
/>
```

Or host them with the app, such as from the [Fontsource](https://fontsource.org) packages:

```bash
npm install @fontsource/inter @fontsource/space-grotesk @fontsource/jetbrains-mono
```

```ts
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
```

Each family has to arrive under the name the theme uses. A package or a font loader that renames
it does not reach the components: the variable `@fontsource-variable/inter`, for one, calls its
family `Inter Variable`.

**2. Set Inter on the page.** Space Grotesk and JetBrains Mono need nothing more, since the
components name them where they use them. Inter does: `Card` and `SideNav` name it, but buttons,
fields, tags and `Text`'s body and label text take the font of the page.

```css
body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.6;
}
```

The line height is the system's for reading text. The demo also sets
`-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`, which thin the
text on macOS and change nothing elsewhere.

### Using other fonts

An app does not have to take the suggestion: the components work with any fonts, or none.

- A font set on `<body>` reaches the buttons, fields, tags, `Text`'s body and label text, and any
  other text that names no family.
- `Card` and `SideNav` name Inter, so they do not follow the page's font. Where Inter is not
  loaded, they show a fallback: the system's font or a plain sans-serif.
- Titles, eyebrows, mono text and the `MarkdownEditor`'s source name Space Grotesk or JetBrains
  Mono, and show a fallback where those are not loaded.
- No CSS variable holds a font, so changing a family that a component names takes a rule of the
  app's own ([Theming](theming.md#what-cannot-be-overridden)).

### The scale

Ten steps, in rem, so text grows with the visitor's own browser font size:

| Step   | rem   | px  | Used for                                         |
| ------ | ----- | --- | ------------------------------------------------ |
| `xs`   | 0.75  | 12  | Tags, error messages, eyebrows                   |
| `sm`   | 0.875 | 14  | Labels, buttons, nav links, card descriptions    |
| `base` | 1     | 16  | Body text, and what a visitor types into a field |
| `md`   | 1.125 | 18  | Card titles, a lead paragraph                    |
| `lg`   | 1.25  | 20  | Small headings                                   |
| `xl`   | 1.5   | 24  | Section headings                                 |
| `2xl`  | 2     | 32  | Page headings                                    |
| `3xl`  | 2.5   | 40  | Large page headings                              |
| `4xl`  | 3.5   | 56  | Display lines                                    |
| `5xl`  | 5     | 80  | Display numbers and single words                 |

The steps are 2px apart at the bottom and 16 to 24px apart at the top. Small text needs fine
steps, and large text only reads as a new level when the jump is large. The components use `xs`
to `md`; the larger steps are for the app's headings. A fluid size, `clamp(3rem, 8vw, 8rem)`, is
there for a single hero line; `Text` does not offer it.

### Weight, line height and capitals

Size sets the level of a piece of text; weight sets its importance within that level.

| Weight        | For                                     |
| ------------- | --------------------------------------- |
| Regular, 400  | Reading text                            |
| Medium, 500   | Labels and tags                         |
| Semibold, 600 | Buttons, titles, display text           |
| Bold, 700     | Strong emphasis, the `PageHero` heading |

Two weights in one block of text is usually enough.

Line height falls as the type grows: 1.6 for reading text, which needs room between lines, 1.4
for labels and other short lines, and 1.2 for display text, where wide gaps would break a title
into pieces. Components with long passages set their own: `MarkdownEditor` reads at 1.7 and 1.8.

Capitals are for short labels only (field labels, buttons, tags, eyebrows, group titles), never
for a sentence. Capitals are all one height, so they need extra room between letters to stay
legible: 0.05em for labels, 0.1em for small mono eyebrows. Large display text goes the other
way, -0.01em, since big letters look loose at their natural spacing. Some components set nearby
values of their own: buttons 0.02em, tags 0.06em, and `SideNav`'s group titles 0.12em.

### Setting text in the app

`Text` is the simplest way to take the theme's fonts: its variants carry the families, so the app
writes no font name, and its body and label text follow the page's font. It also keeps the element
and the look apart: `as` says what the text is, and the props say how it looks.

```tsx
<Text variant="eyebrow" tone="accent">Case study</Text>
<Text as="h1" variant="display" size="2xl">Projects</Text>
<Text size="md" tone="secondary">Twelve case studies, newest first.</Text>
```

These props give each level of the hierarchy, in step with the components:

| Level                   | `Text` props                                 | In the library                                     |
| ----------------------- | -------------------------------------------- | -------------------------------------------------- |
| Page heading            | `as="h1" variant="display" size="2xl"`       | Sized as an `h1` in `MarkdownEditor`'s preview     |
| Section heading         | `as="h2" variant="display" size="xl"`        | Sized as an `h2` in the preview                    |
| Small heading           | `as="h3" variant="display" size="lg"`        | Sized as an `h3` in the preview                    |
| Card-sized title        | `as="h3" variant="display" size="md"`        | The size and weight of a `Card`'s title            |
| Lead paragraph          | `size="md" tone="secondary"`                 |                                                    |
| Body text               | none                                         |                                                    |
| Supporting text         | `size="sm" tone="secondary"`                 | The size and colour of a `Card`'s description      |
| Label                   | `as="span" variant="label" tone="secondary"` | The look of a field's label                        |
| Eyebrow, above a title  | `variant="eyebrow" tone="accent"`            | In the voice of `Card`'s and `PageHero`'s eyebrows |
| Code, versions, numbers | `as="code" variant="mono"`                   |                                                    |

`PageHero` draws its own heading, larger than any of these and in bold, for the top of a page.

- Pick a heading's level for the page outline and its size for the design. The two often differ.
- Keep one large display size per screen: it says where to start reading.
- Body text reads best at about 60 to 75 characters a line. Cap the width of the column rather
  than shrinking the text.
- `tone="muted"` falls below the AA contrast for body text in dark mode and on the light page
  background. Keep it for hints a visitor can do without ([Theming](theming.md#contrast) has the
  numbers).

### The same fonts in the app's own CSS

Markup that does not go through `Text` takes the fonts from the app's CSS. The package ships the
built stylesheet and not the theme's Sass, and no CSS variable holds a font, so the app repeats
the theme's lists, best once, in variables of its own:

```css
:root {
  /* The app's own names: the library declares no font variables */
  --app-font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --app-font-display: 'Space Grotesk', sans-serif;
  --app-font-mono: 'JetBrains Mono', 'Fira Code', monospace;
}

body {
  font-family: var(--app-font-sans);
  line-height: 1.6;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: var(--app-font-display);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

h1 {
  font-size: 2rem;
}

h2 {
  font-size: 1.5rem;
}

h3 {
  font-size: 1.25rem;
}

code,
pre,
kbd {
  font-family: var(--app-font-mono);
}
```

- The components' own titles keep their family, size and weight, since a class wins over an
  element selector.
- So does `Text`, whose look comes from its props whatever element it renders: a
  `<Text as="h2">` still needs `variant="display"` and a `size`.
- [`Markdown`](../src/components/Markdown/README.md) has no styles of its own, so rules like these
  are what give its headings and code the theme's families. `MarkdownEditor`'s preview styles its
  own.

## Iconography

The library ships a small set of line icons, [`Icon`](../src/components/Icon/README.md), for
common interface marks. No component picks an icon from it on its own: each takes its icon as a
React element, so an app can pass an `Icon`, an icon of its own, or one from another set. What the
system sets is how icons are drawn, sized, coloured and named, so that `Icon` and any other set
drawn the same way sit side by side.

### How an icon is drawn

- **Lines, not fills.** Outlines on a 24 by 24 grid, with no fill, sit lightly beside text. One
  set should not mix outlined and filled icons.
- **One stroke.** A stroke of 1.7 on the 24px grid, with round caps and round joins, which echo
  the rounded corners of every shape in the system. Most line icon sets are drawn on the same
  grid with a stroke of 1.5 to 2, and fit in.
- **The colour of the text.** The stroke is `currentColor`, so an icon takes the colour of the
  words around it and follows them through the mode and every state: the current `SideNav` link
  turns its icon to the accent, and a link `Card`'s icon tile swaps its colours on hover.

`Icon` draws every icon in its set this way. An icon of the app's own fits beside it when it
starts from the same attributes:

```tsx
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7}
  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
  <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4Z" />
  <path d="M10 21h4" />
</svg>
```

### How big

An icon is sized to the text beside it, a little taller than its letters:

| Size | Beside                                 |
| ---- | -------------------------------------- |
| 13px | `SideNav`'s group titles               |
| 15px | `SideNav`'s links                      |
| 16px | A button's label                       |
| 18px | Body text, and in a `Card`'s icon tile |
| 24px | Nothing: an icon on its own            |

Set an icon and its words in an inline flex row, centred on each other, with a small gap:
`SideNav` leaves 0.5rem, `Button` 6px.

### Where icons go

- The `icon` prop of `Card`, and of `SideNav`'s links and groups.
- A `Button`'s children, before or after its label.
- Anywhere in the app's own markup, beside `Text`.

### Icons decorate; words name

An icon never carries meaning alone. `Icon` is always hidden from screen readers
(`aria-hidden`). `Card` and `SideNav` hide whatever icons are passed to their `icon` props too,
and take the name from words: a card's title, a link's label. `Button` renders its children as
they are, so an icon of the app's own inside one carries `aria-hidden` itself, and an icon-only
`Button` needs a name of its own in `aria-label`. Colour alone says nothing either: a toast's
variant colour and icon do not reach a screen reader, so its message has to say what happened.

### What the library draws itself

Besides the `Icon` set, very little. `Card`'s link arrow, `Accordion`'s chevron, and
`Pagination`'s chevrons and arrow are SVGs drawn to the rules above. `Pagination`'s three dots are
an SVG too, with a heavier stroke to match the digits beside them. The other marks are text characters, which take the colour and size of their text: the `×` of
`Tag`'s remove button and of a toast's close button, the toast variants' `✓`, `✕`, `⚠` and `ℹ`,
the `✓` in a ticked `Checkbox`, and the letters on `MarkdownEditor`'s toolbar (`B`, `I`, `H1`). The editor's link and image
buttons are the exception: they use emoji (🔗 and 🖼), which keep their own colours whatever the
mode.

## Interaction states

A state looks the same on every component that has it, so a visitor learns it once.

| State                                   | Looks like                                                          | On                                                                                                           |
| --------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Hover                                   | The edge or the text moves toward the accent                        | Secondary button, clickable `Tag`, link `Card`                                                               |
| Hover, quiet                            | A faint wash of the text colour behind it                           | Ghost button, `SideNav` link, `Pagination`                                                                   |
| Hover on an icon button                 | The icon turns to the accent, or to danger, over a faint tint of it | `IconButton`                                                                                                 |
| Hover on an option                      | A stronger edge, and the text at full strength                      | Unticked `Checkbox`                                                                                          |
| Focus on a field                        | An accent border, and a 3px ring in `--color-accent-dim`            | `TextInput`, `TextArea`, `Select`, `MarkdownEditor`, `Pagination`'s go-to field                              |
| Focus on a link card                    | A 2px accent outline, plus the hover look                           | `Card` with `href`                                                                                           |
| Focus on a checkbox                     | A 2px accent outline around the tile                                | `Checkbox`                                                                                                   |
| Focus on an accordion title             | A 2px accent outline inside the item                                | `Accordion`                                                                                                  |
| Focus on a tab                          | A 2px accent outline inside the tab                                 | `Tabs`                                                                                                       |
| Focus on a switch, an option or a thumb | A 2px accent outline around the track, the option or the thumb      | `Switch`, `SegmentedControl`, `Slider`                                                                       |
| Focus on a button or tag                | The browser's own focus ring                                        | `Button`, `IconButton`, `Tag`, `TagFilter` chips, `Pagination`                                               |
| Pressed, selected, current              | An accent fill, or an accent-dim fill with accent text              | Primary button, pressed `Tag`, ticked `Checkbox`, `SideNav`'s current link, `Pagination`'s current page      |
| Error                                   | A danger border, and a message in the danger colour under the field | `TextInput`, `Pagination`'s go-to field                                                                      |
| Disabled                                | Dimmed (0.3 on `IconButton`, 0.5 elsewhere), with no hover look     | `Button`, `IconButton`, `Checkbox`, `Switch`, `SegmentedControl`, `Slider`, `Pagination`'s steps at the ends |

## Print

A browser prints text and borders and drops backgrounds, unless the visitor asks for them. The
library does not change the palette for paper: that is the app's choice, so each rule here has to
hold in the dark palette and in the light one.

- A fill that a label is read against, or that shows a state, stays: the primary `Button`, a
  pressed `Tag`, a `LevelChip`'s filled dots, an on `Switch`, the picked option of a
  `SegmentedControl`, a ticked `Checkbox`'s box, `Pagination`'s current page, and a `Slider`'s
  thumb, filled side and value all use the `keep-fill-in-print` mixin.
- Where two fills differ only in colour, shape tells them apart as well: an empty `LevelChip`
  dot prints as a ring, and the rest of a `Slider`'s track as an outline.

## How a component's API is shaped

The props follow the same habits from one component to the next:

- **Defaults that look right.** Every optional prop has a default, and a component with only its
  required props renders well.
- **`variant` for a look, `size` for a scale.** `Button` has four variants and three sizes;
  `Section` has two variants. `Container`'s sizes are named after the breakpoints they cap at,
  and `Text`'s after the steps of the type scale.
- **Native elements stay native.** `Button`, `TextInput`, `TextArea`, `Select`, `Checkbox`,
  `Switch` and `Slider` take the attributes of the element they render and pass them through.
  `Checkbox` fixes `type`, `Switch` fixes `type` and `role`, and `Slider` takes its numbers as
  numbers.
- **`as` swaps what renders.** A router's link component in `Button`, `Card` and `SideNav`, so
  they navigate without a page load; a semantic element in `Container`, `Text` and the canvases.
- **`className` is added, never replacing.** It joins the component's own class, for the app's
  adjustments.
- **Names follow one pattern.** `label` is a control's visible name. A name for one part ends in
  `Label`: `removeLabel`, `dismissLabel`, `allLabel`, `groupLabel`. A component with many names
  takes them as one `labels` object (`MarkdownEditor`, `Pagination`).
- **Colours a stylesheet cannot reach are props.** Canvases cannot read CSS custom properties, so
  `MatrixContainer` and `OrbitalDots` take their colour as `'r,g,b'` in their config.
- **Every props type is exported**, named after its component: `ButtonProps`, `CardProps`.

## How consistency is kept

Decisions drift unless something holds them in place. Here is what does:

- **Every style module imports the tokens** (`@use 'theme' as *;`), and a colour written as a hex
  value stands out in review.
- **`translucent()` instead of `rgba()`.** Sass cannot take a `var()` apart, so `rgba($token, n)`
  breaks; `translucent()` mixes in the browser and follows the mode.
- **The demo page is the reference.** It has no CSS reset and switches between the modes, so a
  component that leans on a reset, or a colour that works in only one mode, shows there first.
- **Tests find elements by role and label**, the way a screen reader does, so a control that
  loses its name fails a test.
- **Style tests read the compiled CSS.** A test can compile a component's styles and check what
  reaches an element in a given state, such as the rules for reduced motion
  ([src/test/compiledStyles.ts](../src/test/compiledStyles.ts)).
- **A test builds the demo** and fails if the colour tokens go missing from the production build.
- **Every component has a README** with its props and its accessibility, changed in the same
  commit as the code, and never claiming what the code does not do.

## What the system leaves to the app

Knowing where the system stops is part of using it well. The app decides:

- the page layout, and the space between components;
- every word, in its own language;
- its brand: logo, name, and its own accent if it wants one;
- the mode, the switch that changes it, and remembering the choice;
- routing, passed in through `as`;
- the pause control for long-running motion;
- which icons go where, and any beyond the `Icon` set, drawn to the rules under
  [Iconography](#iconography);
- the fonts: loading the three the theme suggests, or others
  ([Using the same fonts](#using-the-same-fonts)).

## Extending the system

A new component joins the system by using it:

- Use the tokens. If a new value is needed in more than one place, add a token rather than
  repeating a literal.
- Pick the shape by what the component is, from the table under
  [A few shapes](#4-a-few-shapes-each-with-a-meaning).
- Give labels the shared voice, and states the looks in [Interaction states](#interaction-states).
- Set its text from the type tokens: a family by its job, a step of the scale, the shared
  weights, line heights and letter spacing. See [Typography](#typography).
- Take icons as props and hide them from screen readers; draw any of its own to the rules under
  [Iconography](#iconography).
- Set the box model, margins and font it relies on, and no outer margin.
- Take every word as a prop, and require the names a screen reader would otherwise miss.
- Give every movement a still version for reduced motion.
- Check it in the demo, in both modes.

The steps for adding the files, the export, the test and the demo are in
[Development](development.md#adding-a-component).
