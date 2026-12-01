# Getting started

How to install a release in a React app and wire it in: the stylesheet, the toast provider,
routing and server rendering.

## Contents

- [Install](#install)
  - [Installing from GitHub](#installing-from-github)
  - [Installing a packed file](#installing-a-packed-file)
- [Requirements](#requirements)
- [The stylesheet](#the-stylesheet)
- [Fonts](#fonts)
- [Quick start](#quick-start)
- [Routing](#routing)
- [Server rendering](#server-rendering)
- [Upgrading](#upgrading)
- [Next steps](#next-steps)

## Install

From npm:

```bash
npm install rl-react-components
```

The package arrives built: `dist/` holds the bundle, its stylesheet and the type declarations.
[CHANGELOG.md](../CHANGELOG.md) lists the releases.

On npm the package is `rl-react-components`, because `react-shared-components` there belongs to
someone else. The repo on GitHub keeps its name. Import from `rl-react-components`.

### Installing from GitHub

A release can also come straight from its git tag:

```bash
npm install github:renatolinsdigital/react-shared-components#v3.0.1
```

npm downloads the repo at that tag and builds it during the install, so the first install takes
a little longer and needs the Node.js version under [Requirements](#requirements). The app's
lockfile then pins the tag's commit, and every later install gets the same build.

### Installing a packed file

An app that should not reach a registry when it installs can keep the packed release in its own
repo. Download it from npm:

```bash
npm pack rl-react-components@3.0.1   # writes rl-react-components-3.0.1.tgz
```

Copy the `.tgz` into the app, in a folder such as `vendor/`, commit it, and install it from there:

```bash
npm install ./vendor/rl-react-components-3.0.1.tgz
```

Install the packed file, not the source archive from the
[releases page](https://github.com/renatolinsdigital/react-shared-components/releases) and not an
unpacked folder. The source archive has no `dist/`, so there is nothing to import. A folder is
linked rather than copied, and brings its own copy of React, which makes hooks fail with "Invalid
hook call".

## Requirements

| What                           | Version                  | Why                                             |
| ------------------------------ | ------------------------ | ----------------------------------------------- |
| `react`, `react-dom`           | 19                       | Peer dependencies: the app brings its own.      |
| Node.js                        | 20.19, or 22.12 or later | Only from GitHub: npm then builds it with Vite. |
| `react-markdown`, `remark-gfm` | 10, 4                    | Installed with the package, for `Markdown`.     |

## The stylesheet

Every component's styles and the colour tokens are in one file. Import it once, at the root of
the app:

```tsx
import 'rl-react-components/styles.css';
```

Nothing renders right without it. The app's own CSS goes after it, so the app can override a
colour token or adjust a component through `className`: see [Theming](theming.md).

The components need no CSS reset, and work alongside one.

## Fonts

The stylesheet names fonts but ships none. The theme suggests Inter, Space Grotesk and JetBrains
Mono, the fonts of the demo page: the easy start for a page whose type matches the components. An
app takes them in two steps, loading them and setting Inter on `<body>`, both shown in
[Using the same fonts](design-system.md#using-the-same-fonts). The same section of the design
system covers [other fonts](design-system.md#using-other-fonts) and the
[type hierarchy](design-system.md#setting-text-in-the-app) for the app's own text.

## Quick start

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

`ToastProvider` is the only provider. Wrap the part of the tree that raises toasts, usually the
whole app. `addToast(message, variant, durationMs)` takes a variant (`'success'`, the default,
`'error'`, `'warning'` or `'info'`) and a duration in milliseconds (4000 by default).

Every props type is exported as well:

```ts
import type { ButtonProps } from 'rl-react-components';
```

## Routing

The library has no router. The components that render links, `Button`, `Card` and `SideNav`,
take an `as` prop: pass the router's link component, and they navigate without a page load.

```tsx
<Button href="/contact" as={RouterLink}>Start a project</Button>
<Card title="Projects" href="/projects" as={RouterLink} />
<SideNav label="Documentation" items={items} activeHref={pathname} as={RouterLink} />
```

The link component receives `href`. A router whose link takes another prop for the address needs
a small wrapper:

```tsx
function AppLink({ href, ...props }: React.ComponentProps<'a'>) {
  return <RouterLink to={href} {...props} />;
}
```

`PageTransition` fades the page whenever its `transitionKey` changes: pass the current path.

## Server rendering

The bundle starts with `'use client'`. Plain React apps ignore it; a framework that renders on the
server treats every component as a client component, so they can be used from server-rendered
pages.

Two components have something to say about it:

- `PageTransition` fades in on mount by default, which keeps a server-rendered page blank until
  the scripts load. Pass `appear={false}` and the first page shows in the server HTML; later
  changes of `transitionKey` still fade.
- `ShimmerImage` reveals an image that finished loading before the page hydrated, instead of
  shimmering over it forever.

## Upgrading

From npm, `npm install rl-react-components@latest` moves to the newest release, and
`npm outdated` shows what is newer. [CHANGELOG.md](../CHANGELOG.md) says what changed, and marks
what breaks: a major version may need changes in the app, and its entry says which, or that
none are needed. A minor or a patch needs none. A range such as `^2.9.0` stops before the next
major, so moving to it takes `npm install rl-react-components@3`.

### From a GitHub tag before 2.3.0

Up to 2.2.0 the package was named `react-shared-components` and installed only from GitHub. To
move to npm, swap the package and change the imports, the stylesheet's included:

```bash
npm uninstall react-shared-components
npm install rl-react-components
```

```tsx
import 'rl-react-components/styles.css';
import { Button } from 'rl-react-components';
```

To keep the old imports instead, install the npm package under the old name with an alias:

```bash
npm install react-shared-components@npm:rl-react-components
```

### Following a range of tags

An app that installs from GitHub can follow a range instead of one tag, with `#semver:`:

```bash
npm install "github:renatolinsdigital/react-shared-components#semver:^3.0.0"
```

That installs the newest `3.x` release at install time, and the lockfile pins it as usual.

## Next steps

- [Components](components.md): what each component does, with a link to its README.
- [Theming](theming.md): the dark and light modes and the colour tokens.
- [Accessibility](accessibility.md): the names, states and keyboard behaviour the app supplies.
- [The design system](design-system.md): the ideas that keep the components consistent, typography
  and icons included.
