# Changelog

What a user of the library would notice, newest first. The version follows `MAJOR.MINOR.PATCH`:
a breaking change to a component's props or exports is major, a new component or prop is minor,
a fix is a patch.

## [Unreleased]

## [3.2.0] - 2026-12-28

### Added

- `Pagination`: moves through the pages of a list, from the number of items and the page size. It
  shows three page numbers at once by default (`maxPageNumbers`), and from ten pages up
  (`goToMinPages`) a field that goes to a page by its number, with an error for one out of range.

## [3.1.0] - 2026-12-15

### Added

- Fifteen icons in `Icon`, for the actions and places most apps have: `plus`, `cross`, `pencil`,
  `trash`, `download`, `upload`, `envelope`, `arrowUp`, `arrowDown`, `chevronDown`, `sliders`,
  `list`, `columns`, `barChart` and `archive`.

## [3.0.2] - 2026-11-30

### Fixed

- In print, an on `Switch` keeps its track. Printing drops backgrounds, so its thumb vanished and
  the switch looked empty.
- In print, the picked option of a `SegmentedControl` keeps its fill. Without it, its label
  printed pale in the light palette.
- In print, a ticked `Checkbox` keeps its box's fill. Without it, the tick printed pale in the
  light palette.
- `Slider` prints its track and thumb, which were missing, and its value on its fill. The filled
  side is solid and the rest an outline, so it reads in either palette.

## [3.0.1] - 2026-11-30

### Fixed

- In print, the primary `Button` keeps its fill. Printing drops backgrounds, which left its label
  pale in the light palette, and the button looking like plain text in the dark one.
- In print, a pressed `Tag` keeps its fill, in `TagFilter` and `TagGroup` too. Without it the
  picked tag's label printed pale in the light palette.
- `LevelChip` prints its dots, which were missing. A filled dot is solid and an empty one is a
  ring, so the level reads right in either palette.
- `MatrixContainer` no longer prints its rain, which put stray characters behind the content. The
  content prints as before.
- `OrbitalDots` no longer prints its dots, lines and symbols behind the content.

## [3.0.0] - 2026-11-30

Code written for 2.x works as it is: nothing was removed or renamed, and no prop changed. The one
change in how existing screens look is that a disabled `Button` now looks disabled.

### Added

- `Tabs`, a row of tabs with the selected one's panel under it. Tab reaches the row once, and
  the arrows, Home and End move along it. The app can keep the selection with `activeId`.
- `Switch`, which turns one thing on or off at once: a native checkbox with the `switch` role,
  so its value goes with a form. `hideLabel` keeps its name for screen readers only.
- `SegmentedControl`, which picks exactly one of a few options, drawn as the parts of one
  control. It holds native radio buttons, and an option's `lang` has screen readers say it in
  its own language.
- `Slider`, which picks a number from a range and shows it, in the app's words with
  `formatValue`, with optional `marks` under the track and a `hint`.
- `LevelChip`, a small chip with a name and its level in dots, such as a skill and how well it
  is known. `levelLabel` is what screen readers read.

### Changed

- A disabled `Button`, a disabled link included, is dimmed, shows a not-allowed cursor, and
  has no hover or press look. Before, it looked like any other button.

## [2.9.0] - 2026-11-30

### Added

- `Accordion`, titles that open and close their content, on the browser's own `<details>`: it
  works from the keyboard and before the page's scripts load. Several items can be open, or with
  `singleOpen` one at a time; `defaultOpen` picks the ones open at first, and `headingLevel`
  puts the titles in the page outline. The height animates where the browser supports it, and
  not for visitors who ask for reduced motion.

## [2.8.0] - 2026-11-30

### Added

- `Select` no longer needs a `placeholder`. Without one it has no empty option, for a field that
  always has a value. With one it works as before.
- `compact` on `TextInput` and `Select`: less padding, for a field in a row of controls. The
  text keeps its size.
- `TagGroup`, a labelled row of toggle tags to pick several of a set, or with
  `selection="single"` one at most. It takes `{ value, label }` options, as `Select` does.
- `fallback` on `ShimmerImage`: shown in place of the image when `src` is empty or its file
  cannot be loaded, including one that broke before the page's scripts ran. Without it nothing
  changes.
- `IconButton`, a button that shows only an icon, such as edit, delete or close. Its `label` is
  required: it names the button for screen readers and is the tooltip. A `danger` variant turns
  red on hover, and it never submits a form unless given `type="submit"`.

### Fixed

- A `ShimmerImage` of an SVG with no size of its own stayed hidden under the shimmer when the
  file had arrived before the page's scripts ran.

## [2.7.0] - 2026-11-30

### Added

- `href`, `target`, `rel` and `as` on `Button`. With `href` it is one link that looks like a
  button, so an app no longer nests a button inside a link; `as` renders it through a router's
  link component. A disabled link cannot be followed, focused or clicked.
- `--container-max-width`, the app's page width. A `Container` with no `size`, the one inside
  `PageHero` included, is that wide, and 1280px as before where the variable is not set. A
  `Container` with a `size` keeps its breakpoint's width.
- `hint` on `TextInput`, `TextArea` and `Select`: a line under the field that screen readers
  read with it. A description of the caller's own is kept and read first.

## [2.6.0] - 2026-11-30

### Added

- `Checkbox`, a native checkbox drawn as a tile: a small box and its label in a bordered card
  that takes the accent when ticked. It takes a `label` and every `<input>` attribute but `type`,
  so it works controlled or on its own, and its value goes with the form. Keyboard focus shows as
  an outline around the tile.

## [2.5.1] - 2026-11-30

### Changed

- The docs present Inter, Space Grotesk and JetBrains Mono, defined in the theme, as the design
  system's suggested fonts. [The design system](docs/design-system.md#typography) says how to load
  them or use others, and how to give the app's own text the components' hierarchy. The npm
  README now says that the package ships no fonts, and how to get the demo's.

## [2.5.0] - 2026-11-29

Also the first npm release with the change in 2.4.2.

### Added

- `Icon`, a set of 17 line icons drawn to the system's rules: a 24px grid, a 1.7 stroke in
  `currentColor`, round ends, no fill. `<Icon name="bell" size={16} />` takes the colour of the
  text around it, and is hidden from screen readers, since the words beside it give the name.
  `ICON_NAMES` lists every name, and `IconName` is their type. They are the icons the demo page
  drew for itself until now.

## [2.4.2] - 2026-11-29

Tagged on GitHub but not published to npm: 2.5.0 holds the same change.

### Changed

- The package's homepage, the link on its npmjs.com page, is the live demo at
  https://react-shared-components.vercel.app instead of the GitHub README. The npm README links
  to the demo too.

## [2.4.1] - 2026-11-29

The first 2.4 release on npm, with everything in 2.4.0.

### Changed

- The repo's README, with the banner and the diagram, is back at the root, where GitHub shows it.
  The package ships `README.npm.md` as its README instead, so the page on npmjs.com stays the
  short guide for people using the library.

## [2.4.0] - 2026-11-28

Tagged on GitHub but not published to npm: 2.4.1 holds the same changes.

### Added

- `keepActiveInView` on `SideNav`. As `activeHref` changes, the menu scrolls the column that holds
  it just enough to keep the current link in view. The column is the nearest element around the
  menu that scrolls on its own: the menu finds it, and never scrolls the page. The demo page's
  sidebar uses it in place of code of its own.

### Changed

- The README in the package, which is its page on npmjs.com, is now a short guide for people
  using the library: install, usage, light mode, what is inside, and links. The map of the repo,
  with the release steps, moved to `.github/README.md`, which GitHub shows instead.

## [2.3.1] - 2026-11-28

Unpublished from npm, since its README carried the maintainers' release steps. 2.4.1 holds the
same changes. The `v2.3.1` tag stays on GitHub.

### Changed

- `MATRIX_PRESETS` are named for the rain they draw, with the same values: `subtle` is now
  `drizzle`, `dense` is `downpour` and `dramatic` is `storm`. `MatrixPresetName` follows. Where an
  app spreads a preset, rename the key.
- The demo's `MatrixContainer` section names every look it starts from: Classic (the defaults),
  Drizzle, Downpour, Storm, and Mist (`MATRIX_THEME_CONFIG` for the mode). The mode's own colour
  is Peridot, Rose quartz is now Spinel, and the colours fit on one line on a desktop-wide page,
  each with its dot inside the pill.

## [2.3.0] - 2026-11-28

### Added

- `MATRIX_PRESETS`, three ready-made looks for `MatrixContainer`: `subtle`, `dense` and
  `dramatic`. Spread one into `config` and change what you like. Its `MatrixPresetName` type is
  exported too.

### Changed

- The package is on npm, as `rl-react-components`: `npm install rl-react-components`. On npm the
  name `react-shared-components` belongs to another package, so imports and the stylesheet take
  the new name: `import 'rl-react-components/styles.css'`. A tag installed from GitHub arrives
  under the new name too. To keep the old imports, install it under an alias:
  `npm install react-shared-components@npm:rl-react-components`. "Upgrading" in
  `docs/getting-started.md` has the steps, and `docs/publishing.md` explains the publishing.
- `MatrixContainer` matches the standalone
  [matrix-container](https://github.com/renatolinsdigital/matrix-container) repo. Its defaults
  are now 20px glyphs in half the columns, 50 ms per row, bright green (`'0, 255, 0'`) at full
  strength (`headOpacity: 1`, `trailOpacityMax: 0.8`), and the glyphs include the digits 0 to 9.
  It keeps what the standalone one lacks: the canvas is hidden from screen readers, it holds
  still for reduced motion, `paused`, and a key dropped from `config` falls back to its default.
- `MATRIX_THEME_CONFIG` now holds the whole quiet backdrop for each mode (size, density, speed,
  colour and opacity), the look `MatrixContainer` used to have by default. Rain set up with it
  looks as before, apart from the digits. Rain with no `config` is now much brighter: pass
  `MATRIX_THEME_CONFIG.dark` to keep the old look.
- The demo's `MatrixContainer` section shows every option: the presets and each mode's backdrop,
  eight colours, six glyph sets, a slider for every number and for `canvasOpacity`, a box to
  resize that reports its size through the forwarded ref, and the code for what it shows.

### Fixed

- A toast's progress bar runs along its bottom edge, the full width of it. It sat above the edge,
  inset by the toast's padding.

## [2.2.0] - 2026-11-28

### Added

- `Text`, for the app's own paragraphs, headings, labels and inline emphasis in the system's type.
  `as` picks the element for its meaning and the props pick the look: `variant` (`body`,
  `display`, `label`, `eyebrow` or `mono`), `size` (a step of the type scale, `xs` to `5xl`),
  `weight`, `italic`, `tone` (a colour token), `align`, and `truncate` for one line or a number
  of lines. Its types `TextVariant`, `TextSize`, `TextWeight` and `TextTone` are exported.
- Typography and Iconography sections in `docs/design-system.md`: the three families and their
  jobs, the scale, weights, line heights and letter spacing; and how icons are drawn, sized,
  coloured and named. `docs/theming.md` lists the font weights to load.
- A Foundations group on the demo page, with a `Text` demo and an Iconography demo.

## [2.1.0] - 2026-11-28

### Added

- `SideNav`, a vertical menu of links, loose or in titled groups, with an optional icon on each
  link and group. It fills the width of whatever holds it and has no position or spacing of its
  own. `activeHref` highlights the current link and sets `aria-current`, and `as` renders the
  links through a router's link component. The demo page's sidebar is now one.
- A `docs/` folder with the full guides: getting started, components, theming, accessibility,
  the demo, the build and development. A new guide, `docs/design-system.md`, explains the ideas
  that keep the components consistent: the tokens, the two modes, the one signal colour, the
  shapes, the type roles, motion and the interaction states. `docs/theming.md` lists the measured
  contrast of every text colour.

### Changed

- The README is now a short map that links into `docs/`, with a diagram of how the library fits
  into a React app.

## [2.0.0] - 2026-11-28

Two props became required and one was replaced, so this release is a major one.

### Changed

- **Breaking:** `Container`'s widths follow the library's breakpoints. `size` picks one: `sm`
  640px, `md` 768px, `lg` 1024px, `xl` 1280px or `xxl` 1600px. It replaces `narrow`, which capped
  the width at 900px: use `size="md"` or `size="lg"` instead. The default cap is now `xl`, 1280px,
  where it was 1400px.
- **Breaking:** `Tag`'s `removeLabel` is required whenever `onRemove` is set. The remove button
  shows only `×`, and without a name a screen reader had nothing to call it.
- **Breaking:** `MarkdownEditor`'s `label` is required. Nothing else passes through to its text
  area, so it is the only name the text area can have.

### Added

- `paused` on `MatrixContainer` and `OrbitalDots`, and a third argument, `paused`, for
  `useRotatingMessage`: the switch for a pause control the app provides.
- `moveItem(fromIndex, toIndex)` from `useDragReorder`, to reorder from buttons, for the keyboard
  and touch.
- `groupLabel` on `TagFilter`, which names its row as a group for screen readers.
- `aria-labelledby` and `aria-label` on `Section`, which make it a named landmark.
- `labels.tabHint` on `MarkdownEditor`, read by screen readers with the text area.
- An Accessibility section in the README, and in each component's README.

### Fixed

- A keyboard user could not leave `MarkdownEditor`'s text area: Tab and Shift+Tab both indented.
  Shift+Tab now moves focus back, and Escape, then Tab, moves it on. Tab alone still indents.
- `MarkdownEditor`'s text area showed no focus: it dropped the browser outline with nothing in
  its place. Its box now shows the accent ring of the other fields.
- `TextInput`'s error was not tied to the input. It now describes the input
  (`aria-describedby`), and the input reports `aria-invalid`.
- Screen readers did not announce toasts. The stack is now a polite live region, there before the
  first toast. Each message is read before its close button, and the variant icon is hidden.
- `MatrixContainer` and `OrbitalDots` kept moving for visitors who prefer reduced motion. They now
  draw one still frame, and follow the setting when it changes. Their canvases are hidden from
  screen readers.
- Toasts slid, and `PageHero`'s line grew, for visitors who prefer reduced motion. Toasts now only
  fade, and the line is drawn at once.

## [1.2.0] - 2026-11-28

### Added

- `Card`, a bordered surface with a title and an optional icon tile, eyebrow and description.
  With `href` the whole card is a link: it lifts on hover and focus, a glow follows the pointer,
  and an arrow slides in. The link is named by the title alone. `as` renders it through a router's
  link component, and `headingLevel` puts the title in the page outline.

## [1.1.2] - 2026-11-28

### Fixed

- `PageTransition` showed no fade when `transitionKey` changed: the wrapper began fading out,
  and two frames later turned back before anything showed. It now hides at once and fades the
  new content in over 0.4s. The new content also commits hidden, where before it could paint at
  full opacity for a frame first. The fade on mount was not affected.
- `ShimmerImage` often skipped the shimmer when given a new `src`: if the file arrived within a
  few hundred milliseconds, the fade back to the shimmer turned around before it showed. The
  shimmer now comes back at once, and only the reveal animates.
- Toasts were see-through: each variant's tint replaced the opaque background instead of
  colouring it, so the page showed through. The tint now sits over `--color-bg-elevated`.

## [1.1.1] - 2026-11-27

### Fixed

- A pressed `Tag` that can be clicked (`active` with `onClick`, which includes the selected chip
  of `TagFilter`) lost its label on hover: the text turned the accent colour over the accent
  fill. It now keeps its dark text on the lighter hover fill, in both themes.

## [1.1.0] - 2026-10-26

### Added

- `appear` on `PageTransition`. Pass `appear={false}` on a server-rendered page, and the first
  page shows in the server HTML instead of staying blank until the scripts hydrate it; later
  changes of `transitionKey` still fade. The default, `true`, keeps the fade on mount.

## [1.0.3] - 2026-10-24

### Removed

- `useCountUp`, the last part of the library that ran on GSAP. An app that imported it breaks on
  upgrade: stay on 1.0.2, or keep a copy of the hook (it is about twenty lines). Released as a
  patch by choice, as 1.0.2 was, although removing an export would call for a major.
- GSAP as a peer dependency. Apps no longer need to install it for this library.

## [1.0.2] - 2026-10-24

### Removed

- `LogoMark`, with `LOGO_CONFIG` and the types `LogoConfig`, `LogoMarkProps` and `LogoPreset`. It
  drew the Renato Lins logo, which belongs to that site rather than to a shared library. An app
  that imported any of them breaks on upgrade: stay on 1.0.1, or keep a copy of the component.
  Released as a patch by choice, although removing exports would call for a major.
- `LOGO.md`. With the logo gone, everything in the repo is under the MIT license, and the demo
  page has a neutral favicon.

## [1.0.1] - 2026-10-24

### Added

- The MIT license (`LICENSE`), inside the installed package. The Renato Lins logo artwork that
  `LogoMark` draws is left out of it, as `LOGO.md` (also in the package) says. The repo is
  public, so installing from GitHub needs no access to it.
- The package states the Node versions its install-time build needs: 20.19, or 22.12 or later.

## [1.0.0] - 2026-10-24

The first stable release. The components, props and exports of 0.1.0 are now the public API: a
change that breaks them waits for 2.0.0.

### Added

- Installing a release straight from GitHub by its tag:
  `npm install github:renatolinsdigital/react-shared-components#v1.0.0`. A `prepare` script
  builds `dist/` during the install, so the app gets the built package.

## [0.1.0] - 2026-10-24

### Added

- The library, taken from the `src/shared` folder of the renato-lins site: `Button`, `Container`,
  `LogoMark`, `Markdown`, `MarkdownEditor`, `MatrixContainer`, `OrbitalDots`, `PageHero`,
  `PageTransition`, `Section`, `Select`, `ShimmerImage`, `Tag`, `TagFilter`, `TextArea`,
  `TextInput`, `ToastProvider` with `useToast`, and the hooks `useCountUp`, `useDragReorder` and
  `useRotatingMessage`.
- A build to `dist/` (`index.js`, `styles.css`, type declarations), with the colour tokens for
  the dark and light themes inside `styles.css`.
- Every props type, and the canvas configs (`LOGO_CONFIG`, `MATRIX_CONFIG`,
  `MATRIX_THEME_CONFIG`, `ORBITAL_DOTS_CONFIG`), exported from the package root.
- A demo page with every component and hook live, in both themes.
- A README for each component, one for the hooks, and one for the library.

### Changed (from the site's copy)

- `ShimmerImage` renders a plain `<img>` instead of the framework's image component, and reveals
  an image that finished loading before hydration.
- `PageTransition` takes a `transitionKey` prop instead of reading the router's pathname.
- Components set their own box model, margins and fonts, so they no longer need the site's CSS
  reset.

### Fixed (from the site's copy)

- The toast close button says `type="button"`, so a toast inside a form no longer submits it.
