# Development

Working on the library itself. Bug reports and pull requests are welcome on GitHub.

## Contents

- [Scripts](#scripts)
- [Before a pull request](#before-a-pull-request)
- [Repository layout](#repository-layout)
- [Adding a component](#adding-a-component)
- [Writing the docs](#writing-the-docs)
- [Trying a change in an app](#trying-a-change-in-an-app)
- [Versioning and releases](#versioning-and-releases)
- [Git practices](git.md), on a page of its own

## Scripts

| Command                | What it does                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | The demo at http://localhost:5173, with hot reload.           |
| `npm run build`        | The library into `dist/`: `index.js`, `styles.css` and types. |
| `npm run build:demo`   | The demo as a static site in `demo-dist/`.                    |
| `npm run preview`      | Serves the built demo at http://localhost:4173.               |
| `npm test`             | The Vitest suite (React Testing Library, jsdom).              |
| `npm run type-check`   | TypeScript, over the library and the demo.                    |
| `npm run lint`         | ESLint with Prettier, zero warnings allowed.                  |
| `npm run format`       | Formats everything with Prettier, the docs included.          |
| `npm run format:check` | Reports files Prettier would change, without changing them.   |

## Before a pull request

Run `npm test`, `npm run type-check`, `npm run lint` and `npm run build`. For anything visible,
look at the demo in dark and light mode. After a change to the build, `package.json` or how the
styles load, also run `npm run build:demo` and `npm run preview`: see
[How the project builds](build.md#the-demo-site).

Commit messages follow Conventional Commits (`feat(text): add the Text component`), one change
per commit. Branches, pushes, tags and undoing mistakes are in [Git practices](git.md).

## Repository layout

```
src/
  components/<Name>/   Name.tsx, Name.module.scss, index.ts, README.md, Name.test.tsx
  hooks/               the two hooks, their tests and their README
  styles/              _theme.scss (tokens), _mixins.scss, tokens.scss (the CSS variables)
  test/                test setup, style test helpers, and the test of the demo build
  index.ts             the public API
  bundleEntry.ts       the build entry: the API plus the tokens
demo/
  index.html           the page shell: fonts, meta tags, the mode set before the first paint
  App.tsx              the page: top bar, hero, sidebar, overview, one section per demo, footer
  demos.ts             the list of demos, which drives the overview, the sidebar and the page
  sections/            one demo per component and hook
  components/          the page's own parts: Hero, Overview, DemoSection, CodeBlock and more
  public/              copied into the build as is (the favicon)
docs/                  the guides the README links to
print/                 the banner at the top of the README
scripts/npm-readme.mjs swaps README.npm.md in for README.md while npm packs
README.md              the README GitHub shows: the map of the repo
README.npm.md          the README the package ships with: its page on npmjs.com
vite.config.ts         the library, demo and test builds
vercel.json            how Vercel builds and serves the demo
```

SCSS modules start with `@use 'theme' as *;` and `@use 'mixins' as *;`: Vite resolves the short
names from `src/styles`. Library code imports with relative paths, since the type build does not
rewrite aliases.

## Adding a component

1. A folder in `src/components/<Name>/` with `Name.tsx`, `Name.module.scss`, an `index.ts` that
   exports it and its props type, and a `README.md`.
2. Its exports in `src/index.ts`.
3. A test beside it, `Name.test.tsx`, finding elements by role and label.
4. A demo in `demo/sections/<Name>Demo.tsx`, listed in `demo/demos.ts` with a one-line summary
   for its overview card.
5. A row in [components.md](components.md), its name in the lists of both READMEs (`README.md`
   and the npm one, `README.npm.md`), and a line in `CHANGELOG.md`.

Before writing its styles, read [Extending the system](design-system.md#extending-the-system):
the tokens to use, the shape to pick, the states to give it.

## Writing the docs

- The README is the short map, shown on GitHub. The full explanations live in `docs/`, and each
  component's details in its own README.
- `README.npm.md` is the package's page on npmjs.com, written for people installing the library:
  install, usage, light mode, what is inside, and links. No diagrams, images or badges, nothing
  about versions or releasing, and links in full (`https://github.com/...`), since `docs/` does
  not ship in the package. `npm pack` and `npm publish` ship it as the package's `README.md`
  (see [Publishing to npm](publishing.md#what-gets-published)).
- A change to a component's props or behaviour updates its README in the same commit. A README
  never claims what the code does not do.
- Nothing a person reads uses em dashes or en dashes: use a colon, a comma, brackets, or two
  sentences. Ranges take a word: `0 to 1`.

## Trying a change in an app

Install a packed copy of your working folder rather than linking it. A linked folder brings its
own `node_modules/react`, and hooks then fail with "Invalid hook call".

```bash
# in this repo
npm pack                       # builds, then writes rl-react-components-<version>.tgz

# in the app
npm install ../react-shared-components/rl-react-components-<version>.tgz
```

## Versioning and releases

Releases follow `MAJOR.MINOR.PATCH`: a breaking change to a component's props or exports is
major, a new component or prop is minor, a fix is a patch. Each release is a git tag
(`vMAJOR.MINOR.PATCH`) and the same version on npm, as `rl-react-components`, with its notes in
[CHANGELOG.md](../CHANGELOG.md). [RELEASING.md](../RELEASING.md) explains how a release is made
and when to tag one; [Publishing to npm](publishing.md) covers the npm side.
