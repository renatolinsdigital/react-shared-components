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
flowchart LR
  subgraph lib["react-shared-components"]
    direction TB
    tag["Release tag on GitHub<br/>vX.Y.Z"]
    js["dist/index.js<br/>components and hooks"]
    css["dist/styles.css<br/>colour tokens and styles"]
    tag -->|"npm install builds dist/"| js
    tag --> css
  end

  subgraph app["Your React 19 app"]
    direction TB
    root["App root<br/>imports styles.css once<br/>wraps the tree in ToastProvider"]
    screens["Pages and screens<br/>render the components"]
    root --> screens
  end

  css -->|"imported once"| root
  js -->|"imported where used"| screens
  screens -.->|"props: every word,<br/>a router link through as,<br/>canvas colours"| js
  root -.->|"data-theme on html:<br/>dark or light"| css
```

Solid arrows are what the library gives the app; dotted arrows are what the app gives back. The
app also brings React and React DOM, so there is only ever one copy of each.
[Getting started](docs/getting-started.md) walks through the wiring, including routing and
server rendering.

## Install

The package is not on npm. Install a release from GitHub by its tag:

```bash
npm install github:renatolinsdigital/react-shared-components#v2.1.0
```

It needs React 19, and Node.js 20.19 or 22.12 or later for the build that runs during the
install. [Getting started](docs/getting-started.md) has the requirements and how to upgrade.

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

| Guide                                      | What it covers                                                                     |
| ------------------------------------------ | ---------------------------------------------------------------------------------- |
| [The design system](docs/design-system.md) | The ideas behind the components, and what keeps them consistent.                   |
| [Getting started](docs/getting-started.md) | Install, the stylesheet, the toast provider, routing, server rendering.            |
| [Components](docs/components.md)           | Every component and hook, and what it does.                                        |
| [Theming](docs/theming.md)                 | Dark and light modes, the colour tokens, contrast, canvases, fonts.                |
| [Accessibility](docs/accessibility.md)     | Names, states, keyboard and motion: what the components do, what the app supplies. |
| [The demo site](docs/demo.md)              | What the demo shows, running it, deploying it.                                     |
| [How the project builds](docs/build.md)    | The library build and the demo build, from one Vite config.                        |
| [Development](docs/development.md)         | Scripts, checks, the repo layout, adding a component.                              |

## Versioning

Releases follow `MAJOR.MINOR.PATCH`, each one a git tag with its notes in
[CHANGELOG.md](CHANGELOG.md). [RELEASING.md](RELEASING.md) explains how a release is made.

## License

[MIT](LICENSE). The license file ships inside the installed package.
