# React Shared Components

React 19 components and hooks for building a site and its admin screens: form fields, layout,
navigation, cards, tags, Markdown, toasts and canvas effects. They know nothing about the app around them,
have a dark and a light mode, take every visible word as a prop, and ship with TypeScript types.

![React 19](https://img.shields.io/badge/React-19-informational)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-informational)
![License: MIT](https://img.shields.io/badge/license-MIT-success)

![Demo Print](./print/repo-banner.png)

- **Themeable.** Colours are CSS custom properties: switch to light mode with one attribute, or
  override any token.
- **Any language.** No component holds interface text. Labels arrive as props.
- **Accessible.** Every control has a name for screen readers, and TypeScript requires the names
  that would otherwise be missing. Errors are tied to their fields, toasts are announced, and
  animation holds still for visitors who prefer reduced motion. See
  [Accessibility](#accessibility).
- **One stylesheet, no reset.** Each component sets the box model, margins and fonts it relies
  on, so it looks right in an app with no CSS reset.
- **Plain React.** One ES module with no framework behind it: React and React DOM 19 are the only
  peer dependencies.

## Contents

- [Install](#install)
- [Quick start](#quick-start)
- [Components](#components)
- [Theming](#theming)
- [Text and language](#text-and-language)
- [Accessibility](#accessibility)
- [The demo site](#the-demo-site)
- [How the project builds](#how-the-project-builds)
- [Deploying the demo](#deploying-the-demo)
- [Development](#development)
- [Versioning](#versioning)
- [License](#license)

## Install

The package is not on npm. Install a release from GitHub by its tag:

```bash
npm install github:renatolinsdigital/react-shared-components#v2.0.0
```

npm downloads the repo at that tag and builds it during the install, so the first install takes
a little longer. The app's lockfile then pins the tag's commit, and every later install gets the
same build. To upgrade, install a newer tag the same way: [CHANGELOG.md](CHANGELOG.md) lists the
releases.

### Requirements

| What                           | Version                  | Why                                                  |
| ------------------------------ | ------------------------ | ---------------------------------------------------- |
| `react`, `react-dom`           | 19                       | Peer dependencies.                                   |
| Node.js                        | 20.19, or 22.12 or later | npm builds the package with Vite during the install. |
| `react-markdown`, `remark-gfm` | 10, 4                    | Installed with the package, for `Markdown`.          |

## Quick start

Import the stylesheet once, at the root of the app, then use the components anywhere below it:

```tsx
import 'react-shared-components/styles.css';
import { Button, TextInput, ToastProvider, useToast } from 'react-shared-components';

function NewsletterForm() {
  const { addToast } = useToast();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        addToast('You are subscribed.');
      }}
    >
      <TextInput label="Email" type="email" required />
      <Button type="submit">Subscribe</Button>
    </form>
  );
}

export default function App() {
  return (
    <ToastProvider dismissLabel="Dismiss notification">
      <NewsletterForm />
    </ToastProvider>
  );
}
```

Every props type is exported as well: `import type { ButtonProps } from 'react-shared-components'`.

## Components

Each component has a README beside its code, with every prop and an example.

### Layout

| Component                                                 | What it does                                                         |
| --------------------------------------------------------- | -------------------------------------------------------------------- |
| [Container](src/components/Container/README.md)           | Centres content and caps its width at a breakpoint, 640px to 1600px. |
| [Section](src/components/Section/README.md)               | A full-width page band with vertical rhythm.                         |
| [PageHero](src/components/PageHero/README.md)             | The intro block of a listing page, with a counter badge.             |
| [PageTransition](src/components/PageTransition/README.md) | Fades content in whenever a key (the route) changes.                 |

### Navigation

| Component                                   | What it does                                                             |
| ------------------------------------------- | ------------------------------------------------------------------------ |
| [SideNav](src/components/SideNav/README.md) | A vertical menu of links in titled groups, with icons. Fills its column. |

### Forms

| Component                                       | What it does                                        |
| ----------------------------------------------- | --------------------------------------------------- |
| [Button](src/components/Button/README.md)       | A pill button in four variants and three sizes.     |
| [TextInput](src/components/TextInput/README.md) | A labelled input with an error message.             |
| [TextArea](src/components/TextArea/README.md)   | A labelled, vertically resizable text area.         |
| [Select](src/components/Select/README.md)       | A labelled native select with a placeholder option. |

### Tags

| Component                                       | What it does                                           |
| ----------------------------------------------- | ------------------------------------------------------ |
| [Tag](src/components/Tag/README.md)             | A pill label: plain, a toggle button, or removable.    |
| [TagFilter](src/components/TagFilter/README.md) | A row of tags that filters a list, with an "All" chip. |

### Content

| Component                                                 | What it does                                                   |
| --------------------------------------------------------- | -------------------------------------------------------------- |
| [Card](src/components/Card/README.md)                     | A titled surface; with `href`, a link that lifts and glows.    |
| [Markdown](src/components/Markdown/README.md)             | Renders Markdown safely, with GitHub tables and strikethrough. |
| [MarkdownEditor](src/components/MarkdownEditor/README.md) | A Markdown text area with a toolbar and a live preview.        |
| [ShimmerImage](src/components/ShimmerImage/README.md)     | An image that shimmers while loading, then fades in.           |

### Feedback

| Component                               | What it does                                                    |
| --------------------------------------- | --------------------------------------------------------------- |
| [Toast](src/components/Toast/README.md) | `ToastProvider` and `useToast()`: stacked, timed notifications. |

### Canvas effects

| Component                                                   | What it does                                     |
| ----------------------------------------------------------- | ------------------------------------------------ |
| [MatrixContainer](src/components/MatrixContainer/README.md) | Katakana rain behind its children, tunable live. |
| [OrbitalDots](src/components/OrbitalDots/README.md)         | A drifting particle network behind its children. |

### Hooks

Both are documented in [src/hooks/README.md](src/hooks/README.md).

| Hook                 | What it does                                               |
| -------------------- | ---------------------------------------------------------- |
| `useDragReorder`     | Drag-and-drop reordering for a list, on HTML5 drag events. |
| `useRotatingMessage` | Cycles through messages on a timer, with a fade.           |

## Theming

The library has one theme, in two colour modes: dark and light. `styles.css` declares the colour
tokens as CSS custom properties. Dark is the default; put `data-theme="light"` on `<html>` (or on
any element, for that subtree) to switch to light mode:

```ts
document.documentElement.dataset.theme = 'light';
```

To change a colour, override its token after the import:

```css
:root {
  --color-accent: #ff4466;
}
```

| Token                                                                                      | Used for       |
| ------------------------------------------------------------------------------------------ | -------------- |
| `--color-bg`, `--color-bg-elevated`, `--color-bg-card`, `--color-bg-input`                 | Surfaces       |
| `--color-border`, `--color-border-hover`                                                   | Borders        |
| `--color-text`, `--color-text-secondary`, `--color-text-muted`                             | Text           |
| `--color-accent`, `--color-accent-hover`, `--color-accent-dim`, `--color-accent-secondary` | Accent         |
| `--color-danger`, `--color-success`, `--color-warning`, `--color-info`                     | Status colours |

The palettes of both modes live in [src/styles/\_theme.scss](src/styles/_theme.scss).

Canvases cannot read CSS variables. `MatrixContainer` and `OrbitalDots` take their colour as a
config value: pass the accent of the active mode (the demo does, in
[demo/theme.ts](demo/theme.ts)).

### Fonts

The components name three fonts and fall back to system fonts without them. Load them in the app:

- **Inter** for body text,
- **Space Grotesk** for headings,
- **JetBrains Mono** for labels and code.

## Text and language

No component holds a word of interface text. Anything a visitor reads arrives as a prop:
`Select`'s `placeholder`, `TagFilter`'s `allLabel` and `groupLabel`, `Tag`'s `removeLabel`,
`ToastProvider`'s `dismissLabel`, `MarkdownEditor`'s `label` and `labels`, `SideNav`'s `label`
and every link and group title. Pass them in the
page's language. That includes the names only a screen reader hears: see
[Accessibility](#accessibility).

## Accessibility

The components bring the roles, states and wiring; the app brings the words. Every name a screen
reader reads arrives as a prop, in the page's language, and where a control would otherwise have
no name at all, TypeScript requires the prop.

### How each control gets its name

| Component                         | Named by                                                    | Required                                  |
| --------------------------------- | ----------------------------------------------------------- | ----------------------------------------- |
| `TextInput`, `TextArea`, `Select` | `label`, tied to the field with `htmlFor`                   | No: without a visible label, `aria-label` |
| `MarkdownEditor` text area        | `label`                                                     | Yes                                       |
| `MarkdownEditor` toolbar buttons  | `labels.actions`, one name per button                       | Yes, every one                            |
| `Tag` remove button (`×`)         | `removeLabel`                                               | Yes, whenever `onRemove` is set           |
| Toast close button (`×`)          | `ToastProvider`'s `dismissLabel`                            | Yes                                       |
| `Button`                          | Its text, or `aria-label` when it holds only an icon        | No: see below                             |
| `Card` with `href`                | Its `title`; the description becomes its description        | Yes                                       |
| `ShimmerImage`                    | `alt`, or `""` for a decorative picture                     | Yes                                       |
| `TagFilter` row                   | `groupLabel`, which makes the row a named group             | No                                        |
| `SideNav`                         | `label`, which names its navigation landmark                | Yes                                       |
| `Section`                         | `aria-labelledby` or `aria-label`, which make it a landmark | No                                        |

```tsx
// A visible label names the field; without one, aria-label does
<TextInput label="Email" type="email" />
<TextInput aria-label="Search posts" type="search" />

// A button's text is its name; an icon alone needs aria-label
<Button type="button">Save</Button>
<Button type="button" variant="ghost" aria-label="Close the menu">
  <CloseIcon aria-hidden="true" />
</Button>

// The library's own icon buttons take their names as props
<Tag label="SCSS" onRemove={removeScss} removeLabel="Remove SCSS" />
<ToastProvider dismissLabel="Dismiss notification">{children}</ToastProvider>
```

Two places work differently from the rest:

- **`Button` cannot enforce a name.** The library's own icon buttons draw their icons themselves,
  so they can demand a name. `Button` renders whatever `children` it is given, and TypeScript
  cannot tell text from an icon, so an icon-only `Button` without `aria-label` still compiles.
  Naming it is up to the caller.
- **The fields' `label` is optional, the editor's is not.** `TextInput`, `TextArea` and `Select`
  pass every other attribute through, so `aria-label` or `aria-labelledby` can name them instead.
  `MarkdownEditor` passes nothing through to its text area, so `label` is its only name and is
  required.

### States, errors and announcements

- Clickable `Tag`s and `TagFilter` chips report `aria-pressed`.
- `TextInput`'s `error` describes the input (`aria-describedby`) and sets `aria-invalid`, so a
  screen reader reads it with the field. It is not announced when it appears: on a failed submit,
  move focus to the first field with an error.
- Toasts are announced. The stack is a polite live region (`role="status"`), there before the
  first toast, so a screen reader reads each new message once it finishes what it is saying. The
  variant's colour and icon do not reach it, so write the message to say what happened ("Could
  not save the post").

### Keyboard

- Everything clickable is a `<button>` or a link, so it takes focus and answers to Enter (and
  Space, for buttons). The library's buttons say `type="button"`, so none of them submits a form.
- In `MarkdownEditor`, Tab indents. Shift+Tab moves focus back, and Escape, then Tab, moves it
  on. `labels.tabHint` tells screen reader users how.
- `useDragReorder`'s dragging needs a mouse. `moveItem` reorders from buttons, for the keyboard
  and touch:

  ```tsx
  const { getItemProps, moveItem } = useDragReorder(tasks, setTasks);

  <Button type="button" aria-label={`Move ${task} up`} onClick={() => moveItem(index, index - 1)}>
    ↑
  </Button>
  ```

- Fields and the editor show focus with an accent ring, link cards with an accent outline, and
  buttons and tags with the browser's own focus ring.

### Motion

- For visitors who prefer reduced motion (`prefers-reduced-motion: reduce`): toasts fade without
  sliding, cards do not lift, `ShimmerImage` has no sweep or blur, the line under the `PageHero`
  title is drawn at once, and the canvases hold still. `MatrixContainer` and `OrbitalDots` draw
  one frame and stop, and follow the setting if it changes while the page is open.
  `PageTransition` keeps its fade, since nothing moves.
- Motion that runs on its own for more than five seconds should come with a way to pause it
  (WCAG 2.2.2). The pause control is the app's; the switch is `paused` on `MatrixContainer` and
  `OrbitalDots`, and the third argument of `useRotatingMessage`:

  ```tsx
  const [paused, setPaused] = useState(false);

  <MatrixContainer paused={paused}>...</MatrixContainer>
  <Button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
    Pause animation
  </Button>
  ```

- The canvases are decorative and hidden from screen readers. The content over them is not.

Each component's README has the details under "Accessibility".

## The demo site

The `demo/` folder is a one-page site that shows every component and hook working, built from the
library itself:

- a hero made of live components: a sign-up form that raises a toast, toggle tags, and a
  `MatrixContainer` card, over an `OrbitalDots` background;
- an overview `Card` for each component and hook, filtered by group with `TagFilter`;
- a section per component with a live preview, its usage code (highlighted, with a copy button)
  and a link to its README;
- a `SideNav` sidebar that follows the reader, and a dark and light mode switch that remembers
  the choice and starts from the system preference.

Run it locally with hot reload:

```bash
git clone https://github.com/renatolinsdigital/react-shared-components.git
cd react-shared-components
npm install
npm run dev                    # http://localhost:5173
```

### Why the demo lives in this repo

The demo is a folder, not a second project: it shares the library's `package.json`, dependencies
and Vite config, and only the build mode differs (see
[How the project builds](#how-the-project-builds)). It stays out of `src/` so none of its page,
layout or text ships in `dist/`. It lives here, rather than in an app that installs the library,
because here:

- it imports the library by its package name, like any app, so a missing export or a style that
  fails to load shows up first;
- it shows the current source, so a change appears in `npm run dev` with no release needed;
- the page has no CSS reset, so a component that forgets its own `box-sizing` or margins looks
  wrong instead of hiding behind an app's reset;
- it runs on plain React with no framework, as the library does.

## How the project builds

One Vite config, [vite.config.ts](vite.config.ts), produces two separate things. The command and
the mode pick which:

|                      | Component library                               | Demo site                                |
| -------------------- | ----------------------------------------------- | ---------------------------------------- |
| Command              | `npm run build`                                 | `npm run build:demo`                     |
| Entry                | `src/bundleEntry.ts`                            | `demo/index.html`                        |
| Output               | `dist/`                                         | `demo-dist/`                             |
| What comes out       | `index.js`, `styles.css`, type declarations     | `index.html`, hashed JS and CSS, favicon |
| React and other deps | Left out: the app brings its own                | Bundled in: the site stands alone        |
| Who uses it          | Apps that install a release                     | Visitors, through a static host          |
| When it runs         | On `npm install` of a tag (`prepare`), and here | Here, and on the host that deploys it    |

Neither folder is committed: both are in `.gitignore`.

### The component library

`npm run build` runs two steps:

1. **`vite build`** bundles `src/bundleEntry.ts` in library mode into one ES module,
   `dist/index.js`, with `'use client'` at the top. Every component's styles and the colour
   tokens go into `dist/styles.css`. `react`, `react-dom`, `react-markdown` and `remark-gfm` stay
   external, so an app never gets a second copy of React.
2. **`tsc -p tsconfig.build.json`** writes the type declarations from `src/index.ts` into `dist/`.

Only `dist/` ships (the `files` field in `package.json`). An app that installs a tag gets this
build: npm runs the `prepare` script, which is `npm run build`, during the install.

### The demo site

`npm run build:demo` (Vite's `demo` mode) builds `demo/` into `demo-dist/`: static files, with no
server code. The demo imports the library by its package name, exactly as an app would, but the
Vite config and `tsconfig.json` point that name at `src/`, so the page always shows the current
source rather than a release. Asset paths are relative (`base: './'`), so the folder works at a
domain root or under a sub-path.

`npm run preview` serves the built folder at http://localhost:4173 for a last look.

`npm run dev` serves the same page unbundled, and the production build can differ: only the
production build drops code that `package.json` calls free of side effects. After changing the
build, `package.json` or how the library's styles load, check `npm run build:demo` and
`npm run preview` as well. A test, `src/test/demoBuild.test.ts`, builds the demo and fails if the
colour tokens go missing from it.

## Deploying the demo

### Vercel

The repo carries a [vercel.json](vercel.json), so Vercel needs nothing typed into its settings:

| Setting          | Value                       |
| ---------------- | --------------------------- |
| Framework preset | Vite                        |
| Root directory   | The repo root (the default) |
| Build command    | `npm run build:demo`        |
| Output directory | `demo-dist`                 |
| Install command  | The default, `npm install`  |

**From the dashboard:**

1. Push the repo to GitHub.
2. In Vercel, choose **Add New**, then **Project**, and import the repo.
3. Leave the build settings as they come: Vercel reads them from `vercel.json`.
4. Select **Deploy**.

After that, every push to `master` deploys to production and every pull request gets a preview
URL of its own.

**From the command line:**

```bash
npx vercel                     # link the folder to a Vercel project, deploy a preview
npx vercel --prod              # deploy to production
```

The CLI keeps the project link in a `.vercel/` folder, which `.gitignore` leaves out.

Good to know:

- The install runs `prepare`, so Vercel builds the library before the demo. It adds a few seconds,
  and it doubles as a check that the library still builds.
- Vercel picks its Node.js version with `engines.node` from `package.json` in mind: the build needs
  20.19, or 22.12 or later.
- `vercel.json` caches the hashed files in `/assets/` for a year. `index.html` is revalidated on
  every request, so a new deploy shows at once.
- The deployed demo follows `master`, not the latest tag, so it can show work that is not in a
  release yet. The version on the page comes from `package.json`.

### Other static hosts

Any host that serves a folder works with the same two settings: the build command
`npm run build:demo` and the publish folder `demo-dist`. That covers Netlify and Cloudflare Pages.
Since the asset paths are relative, a sub-path such as a GitHub Pages project site works too.

## Development

Bug reports and pull requests are welcome on GitHub.

### Scripts

| Command                | What it does                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | The demo at http://localhost:5173, with hot reload.           |
| `npm run build`        | The library into `dist/`: `index.js`, `styles.css` and types. |
| `npm run build:demo`   | The demo as a static site in `demo-dist/`.                    |
| `npm run preview`      | Serves the built demo at http://localhost:4173.               |
| `npm test`             | The Vitest suite (React Testing Library, jsdom).              |
| `npm run type-check`   | TypeScript, over the library and the demo.                    |
| `npm run lint`         | ESLint with Prettier, zero warnings allowed.                  |
| `npm run format`       | Formats everything with Prettier.                             |
| `npm run format:check` | Reports files Prettier would change, without changing them.   |

Before a pull request: `npm test`, `npm run type-check`, `npm run lint` and `npm run build`. For
anything visible, look at the demo in dark and light mode.

### Repository layout

```
src/
  components/<Name>/   Name.tsx, Name.module.scss, index.ts, README.md, Name.test.tsx
  hooks/               the two hooks, their tests and their README
  styles/              _theme.scss (tokens), _mixins.scss, tokens.scss (the CSS variables)
  test/                test setup, and the test of the demo build
  index.ts             the public API
  bundleEntry.ts       the build entry: the API plus the tokens
demo/
  index.html           the page shell: fonts, meta tags, the mode set before the first paint
  App.tsx              the page: top bar, hero, sidebar, overview, one section per demo, footer
  demos.ts             the list of demos, which drives the overview, the sidebar and the page
  sections/            one demo per component and hook
  components/          the page's own parts: Hero, Overview, DemoSection, CodeBlock and more
  public/              copied into the build as is (the favicon)
vite.config.ts         the library, demo and test builds
vercel.json            how Vercel builds and serves the demo
```

SCSS modules start with `@use 'theme' as *;` and `@use 'mixins' as *;`: Vite resolves the short
names from `src/styles`.

### Adding a component

1. A folder in `src/components/<Name>/` with `Name.tsx`, `Name.module.scss`, an `index.ts` that
   exports it and its props type, and a `README.md`.
2. Its exports in `src/index.ts`.
3. A test beside it, `Name.test.tsx`, finding elements by role and label.
4. A demo in `demo/sections/<Name>Demo.tsx`, listed in `demo/demos.ts` with a one-line summary
   for its overview card.
5. A row in the tables above, and a line in `CHANGELOG.md`.

### Trying a change in an app

Install a packed copy of your working folder rather than linking it. A linked folder brings its
own `node_modules/react`, and hooks then fail with "Invalid hook call".

```bash
# in this repo
npm pack                       # builds, then writes react-shared-components-<version>.tgz

# in the app
npm install ../react-shared-components/react-shared-components-<version>.tgz
```

## Versioning

Releases follow `MAJOR.MINOR.PATCH`: a breaking change to a component's props or exports is
major, a new component or prop is minor, a fix is a patch. Each release is a git tag (`v2.0.0`),
with its notes in [CHANGELOG.md](CHANGELOG.md). [RELEASING.md](RELEASING.md) explains how a
release is made and when to tag one.

## License

[MIT](LICENSE). The license file ships inside the installed package.
