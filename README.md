# React Shared Components

A small design system for React 19: components and hooks for building a site and its admin
screens, all drawn from one set of colour tokens, scales and rules. They know nothing about the
app around them, have a dark and a light mode, take every visible word as a prop, and ship with
TypeScript types. See every one working, in both modes, on the
[demo page](https://react-shared-components.vercel.app).

[![npm](https://img.shields.io/npm/v/rl-react-components)](https://www.npmjs.com/package/rl-react-components)
![React 19](https://img.shields.io/badge/React-19-informational)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-informational)
![License: MIT](https://img.shields.io/badge/license-MIT-success)

![Repository Banner](./banner/banner.png)

- **One design system.** Shared tokens, shapes, type roles and interaction states, so screens
  built from the components match. [The design system](docs/design-system.md)
- **Themeable.** Colours are CSS custom properties: switch to light mode with one attribute, or
  override any token. [Theming](docs/theming.md)
- **Accessible, in any language.** No component holds interface text, every control has a name
  for screen readers, and motion holds still on request. [Accessibility](docs/accessibility.md)
- **No reset needed.** Each component sets the box model, margins and fonts it relies on, and
  all of it ships in one stylesheet.
- **Plain React.** One ES module with no framework behind it: React and React DOM 19 are the
  only peer dependencies.

## How it fits into an app

```mermaid
---
config:
  htmlLabels: false
  flowchart:
    htmlLabels: false
    padding: 24
---
flowchart LR
  install["npm install"] --> shared
  download["Download"] --> shared

  subgraph app["Your React app"]
    shared["Shared components<br/>(e.g. Button, Card)"]
    domain["Domain components<br/>(e.g. SiteHeader)"]
    pages["Pages"]
    shared --> domain
    shared --> pages
    domain --> pages
  end
```

The library's components hold no app state and know nothing about the app, so any React app can
share them. The app keeps its own domain components, such as a site header, and builds them from
the shared ones where that helps. [Getting started](docs/getting-started.md) walks through the
wiring.

## Install

The package is on npm as `rl-react-components` (the repo keeps its own name):

```bash
npm install rl-react-components
```

It needs React 19. A release can also be installed from GitHub by its tag, or from a packed file
kept in the app: see [Getting started](docs/getting-started.md#install).

## Quick start

Import the stylesheet once, at the root of the app, then use the components anywhere below it:

```tsx
import 'rl-react-components/styles.css';
import { Button, TextInput, ToastProvider, useToast } from 'rl-react-components';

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

## Components

- **Foundations:** [Text](src/components/Text/README.md), [Icon](src/components/Icon/README.md)
- **Layout:** [Container](src/components/Container/README.md),
  [Section](src/components/Section/README.md), [PageHero](src/components/PageHero/README.md),
  [PageTransition](src/components/PageTransition/README.md)
- **Navigation:** [SideNav](src/components/SideNav/README.md)
- **Forms:** [Button](src/components/Button/README.md),
  [TextInput](src/components/TextInput/README.md), [TextArea](src/components/TextArea/README.md),
  [Select](src/components/Select/README.md)
- **Tags:** [Tag](src/components/Tag/README.md), [TagFilter](src/components/TagFilter/README.md)
- **Content:** [Card](src/components/Card/README.md), [Markdown](src/components/Markdown/README.md),
  [MarkdownEditor](src/components/MarkdownEditor/README.md),
  [ShimmerImage](src/components/ShimmerImage/README.md)
- **Feedback:** [Toast](src/components/Toast/README.md) (`ToastProvider` and `useToast`)
- **Canvas effects:** [MatrixContainer](src/components/MatrixContainer/README.md),
  [OrbitalDots](src/components/OrbitalDots/README.md)
- **Hooks:** [useDragReorder and useRotatingMessage](src/hooks/README.md)

Each name links to the component's README, with every prop and an example.
[Components](docs/components.md) says what each one does.

## Documentation

| Guide                                      | What it covers                                                                         |
| ------------------------------------------ | -------------------------------------------------------------------------------------- |
| [The design system](docs/design-system.md) | The ideas behind the components, typography and icons, and what keeps them consistent. |
| [Getting started](docs/getting-started.md) | Install, the stylesheet, the toast provider, routing, server rendering.                |
| [Components](docs/components.md)           | Every component and hook, and what it does.                                            |
| [Theming](docs/theming.md)                 | Dark and light modes, the colour tokens, contrast, canvases, fonts.                    |
| [Accessibility](docs/accessibility.md)     | Names, states, keyboard and motion: what the components do, what the app supplies.     |
| [The demo site](docs/demo.md)              | What the demo shows, running it, deploying it.                                         |
| [How the project builds](docs/build.md)    | The library build and the demo build, from one Vite config.                            |
| [Development](docs/development.md)         | Scripts, checks, the repo layout, adding a component.                                  |
| [Git practices](docs/git.md)               | Commit messages, branches, pushes and tags.                                            |
| [Publishing to npm](docs/publishing.md)    | The npm account, the checks, the publish command, and what to do when it goes wrong.   |

## Versioning

Releases follow `MAJOR.MINOR.PATCH`, each one a git tag and a version on npm, with its notes in
[CHANGELOG.md](CHANGELOG.md). [RELEASING.md](RELEASING.md) explains how a release is made.

### Publishing a new version

For maintainers. Ideally the version is already bumped, committed and tagged by now (steps 1 to 6
of [RELEASING.md](RELEASING.md)). If it is, skip to the second block. `X.Y.Z` is the new version.

```bash
# 1. Bump and tag, if not done yet
npm version X.Y.Z --no-git-tag-version   # sets the version in package.json and the lockfile
# move the CHANGELOG.md entries under "## [X.Y.Z] - <date>", then:
git add package.json package-lock.json CHANGELOG.md docs/getting-started.md
git commit -m "chore(release): X.Y.Z"
git tag -a vX.Y.Z -m "X.Y.Z"
git push origin master
git push origin vX.Y.Z

# 2. Build and publish, from the tagged commit
npm login                           # once per machine
git describe --exact-match --tags   # must print vX.Y.Z
npm ci                              # clean install from the lockfile
npm pack                            # builds dist/ and writes rl-react-components-X.Y.Z.tgz to inspect
npm publish --dry-run               # runs the checks and the build, lists the files, publishes nothing
npm publish                         # asks for your two-factor code
```

`npm publish` takes the name and version from `package.json` in the folder it runs in, packs that
folder again, and uploads the result. It never reads the `.tgz` that `npm pack` wrote, or its
filename: that file is only there to inspect, and npm named it from `package.json` in the first
place. npm knows nothing of git either, which is why `git describe` checks the folder holds the
tagged commit before the publish.

On Windows, run them from PowerShell. [docs/publishing.md](docs/publishing.md) explains each step,
the `.tgz` file, and what to do when something fails.

## License

[MIT](LICENSE). The license file ships inside the installed package.
