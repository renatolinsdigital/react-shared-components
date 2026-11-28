# The design system

React Shared Components is a small design system, not a loose set of components. The components
are the visible part of a smaller set of decisions: one colour palette in two modes, scales for
space, type, shape and motion, three typefaces with fixed jobs, and rules about who owns layout,
words and brand. Every component draws on the same decisions, so screens built from them match
without the app having to make those decisions again.

This page explains those decisions and the reasons for them. For the tokens themselves and how to
override them, see [Theming](theming.md).

## Contents

- [What the system is made of](#what-the-system-is-made-of)
- [Principles](#principles)
- [Interaction states](#interaction-states)
- [How a component's API is shaped](#how-a-components-api-is-shaped)
- [How consistency is kept](#how-consistency-is-kept)
- [What the system leaves to the app](#what-the-system-leaves-to-the-app)
- [Extending the system](#extending-the-system)

## What the system is made of

| Layer      | What it holds                                                                  | Where it lives                                 |
| ---------- | ------------------------------------------------------------------------------ | ---------------------------------------------- |
| Tokens     | Two colour palettes; scales for space, type, radii, motion and breakpoints     | [\_theme.scss](../src/styles/_theme.scss)      |
| Helpers    | `translucent()`, `palette()` and `respond-to()`, which apply the tokens        | [\_mixins.scss](../src/styles/_mixins.scss)    |
| Components | The components and hooks, each with its styles, a test and a README            | [src/components](../src/components)            |
| Reference  | The demo page: every component live, in both modes, with no CSS reset under it | [demo/](../demo), described in [Demo](demo.md) |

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

| Shape        | Means                                 | Used by                                                                         |
| ------------ | ------------------------------------- | ------------------------------------------------------------------------------- |
| Pill         | Something you press or pick           | `Button`, `Tag`                                                                 |
| 8px corners  | Something you type into, or a message | `TextInput`, `TextArea`, `Select`, `MarkdownEditor`, toasts, `Card`'s icon tile |
| 12px corners | A surface that holds content          | `Card`                                                                          |
| 4px corners  | A small item inside something larger  | `SideNav` links, `MarkdownEditor`'s toolbar buttons, inline code                |

Edges are 1px lines in `--color-border`. On hover they move toward `--color-border-hover` or the
accent, so an edge that changes colour says "this responds".

### 5. Type with roles

Three typefaces, each with one job:

- **Inter** carries body text and controls. Buttons and fields take the page's font, so an app
  that sets Inter on its `<body>` gets the same text in its fields as in its cards.
- **Space Grotesk** sets titles: a `Card`'s title, the `PageHero` heading, headings in the
  Markdown preview.
- **JetBrains Mono** sets small labels that classify, and code: a `Card`'s eyebrow, `SideNav`'s
  group titles, the `PageHero` eyebrow.

Labels share one voice: small, uppercase and spaced out. Field labels, buttons, tags, eyebrows and
group titles all speak it, which is a large part of why the components look like one family.
The mono labels take the widest letter spacing, 0.1em and up, since small capitals in a mono face
crowd together without it.

### 6. Space on a scale, and layout belongs to the page

A component sets its inner spacing, its padding and gaps, from the spacing scale. It sets no
outer margin: where a component sits and how much room surrounds it is the page's decision, not
the component's. That is what lets the same `Button` sit in a form, a toolbar and a card without
fighting any of them.

Layout is the job of the layout components. `Container` caps the width at a breakpoint and adds
the side padding. `Section` gives a band of the page its vertical rhythm: 4rem above and below,
5rem from the `md` breakpoint up. `SideNav` goes furthest: it has no position, width or spacing
at all, and fills whatever holds it.

There is one set of breakpoints. Media queries use it from the smallest screen up
(`respond-to(md)` applies from 768px), and `Container`'s sizes are named after it, so a
`Container size="lg"` stops growing exactly where the `lg` styles begin.

### 7. Motion that explains, and stops when asked

Motion uses three durations: 150ms for colour on small targets, 250ms for borders, colours and
fades, and 400ms for movement, on a curve that starts fast and settles gently. Movement is small
and has a reason: a link card lifts 3px to say it is a link, a button presses in to 97% to
confirm the press, a toast slides in a short way from the side to say it is new.

Everything that moves has a still version for visitors who prefer reduced motion: cards do not
lift, toasts only fade, the canvases draw one frame and stop. Motion that runs on its own, the
canvases and `useRotatingMessage`, has a `paused` switch for a pause control the app provides.
The details are in [Accessibility](accessibility.md#motion).

### 8. Self-contained components

A component brings everything it needs. It sets its own `box-sizing`, margins, borders and font,
so it looks the same in an app with no CSS reset as in one with a strict reset. Its styles are a
CSS module, so its class names are unique and cannot collide with the app's or another
component's. All of it ships in one stylesheet, imported once.

### 9. Words, names and brand come from the app

No component holds a word of interface text. Every label, placeholder and screen reader name
arrives as a prop, so the components work in any language, and where a control would otherwise
have no name for a screen reader, TypeScript requires the prop. See
[Accessibility](accessibility.md#words-come-from-the-app).

No component draws a logo or shows a name either. What an app installs is neutral, and the app
brings its own brand: its logo and name in its own markup, its own accent through the tokens.

## Interaction states

A state looks the same on every component that has it, so a visitor learns it once.

| State                      | Looks like                                                          | On                                                      |
| -------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------- |
| Hover                      | The edge or the text moves toward the accent                        | Secondary button, clickable `Tag`, link `Card`          |
| Hover, quiet               | A faint wash of the text colour behind it                           | Ghost button, `SideNav` link                            |
| Focus on a field           | An accent border, and a 3px ring in `--color-accent-dim`            | `TextInput`, `TextArea`, `Select`, `MarkdownEditor`     |
| Focus on a link card       | A 2px accent outline, plus the hover look                           | `Card` with `href`                                      |
| Focus on a button or tag   | The browser's own focus ring                                        | `Button`, `Tag`, `TagFilter` chips                      |
| Pressed, selected, current | An accent fill, or an accent-dim fill with accent text              | Primary button, pressed `Tag`, `SideNav`'s current link |
| Error                      | A danger border, and a message in the danger colour under the field | `TextInput`                                             |

## How a component's API is shaped

The props follow the same habits from one component to the next:

- **Defaults that look right.** Every optional prop has a default, and a component with only its
  required props renders well.
- **`variant` for a look, `size` for a scale.** `Button` has four variants and three sizes;
  `Section` has two variants. `Container`'s sizes are named after the breakpoints they cap at.
- **Native elements stay native.** `Button`, `TextInput`, `TextArea` and `Select` take every
  attribute of the element they render and pass it through.
- **`as` swaps what renders.** A router's link component in `Card` and `SideNav`, so they
  navigate without a page load; a semantic element in `Container` and the canvases.
- **`className` is added, never replacing.** It joins the component's own class, for the app's
  adjustments.
- **Names follow one pattern.** `label` is a control's visible name. A name for one part ends in
  `Label`: `removeLabel`, `dismissLabel`, `allLabel`, `groupLabel`. A component with many names
  takes them as one `labels` object (`MarkdownEditor`).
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
- loading the three fonts.

## Extending the system

A new component joins the system by using it:

- Use the tokens. If a new value is needed in more than one place, add a token rather than
  repeating a literal.
- Pick the shape by what the component is, from the table under
  [A few shapes](#4-a-few-shapes-each-with-a-meaning).
- Give labels the shared voice, and states the looks in [Interaction states](#interaction-states).
- Set the box model, margins and font it relies on, and no outer margin.
- Take every word as a prop, and require the names a screen reader would otherwise miss.
- Give every movement a still version for reduced motion.
- Check it in the demo, in both modes.

The steps for adding the files, the export, the test and the demo are in
[Development](development.md#adding-a-component).
