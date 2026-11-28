# React Shared Components

A small design system for React 19: components and hooks for building a site and its admin
screens, all drawn from one set of colour tokens, scales and rules. They know nothing about the
app around them, have a dark and a light mode, take every visible word as a prop, and ship with
TypeScript types.

![React 19](https://img.shields.io/badge/React-19-informational)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-informational)
![License: MIT](https://img.shields.io/badge/license-MIT-success)

![Demo Print](./print/repo-banner.png)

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

The package is not on npm. Install a release from GitHub by its tag:

```bash
npm install github:renatolinsdigital/react-shared-components#v2.2.0
```

Or download a release from the [releases page](https://github.com/renatolinsdigital/react-shared-components/releases),
build it, and install the packed file: see
[Getting started](docs/getting-started.md#installing-a-downloaded-release). Either way it needs
React 19, and Node.js 20.19 or 22.12 or later for the build.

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

## Components

- **Foundations:** [Text](src/components/Text/README.md)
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

## Versioning

Releases follow `MAJOR.MINOR.PATCH`, each one a git tag with its notes in
[CHANGELOG.md](CHANGELOG.md). [RELEASING.md](RELEASING.md) explains how a release is made.

## License

[MIT](LICENSE). The license file ships inside the installed package.
