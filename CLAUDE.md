# react-shared-components

A React 19 component library and design system (TypeScript, SCSS modules) with a Vite demo page.
It is published to npm as `rl-react-components` (the name `react-shared-components` there belongs
to someone else), and that is the name apps and the demo import.
There are two READMEs. `README.md` is the one on GitHub: the short map of the repo, with the
banner and the diagram, each topic in a few lines, linking to its full explanation in `docs/`
(design system, getting started, components, theming, accessibility, demo, build, development,
git). `README.npm.md` is the package's page on npmjs.com: for the public, short and direct
(install, usage, fonts, light mode, what is inside, links), with no diagrams, images, badges,
versioning or release steps, and absolute links, since `docs/` does not ship. While npm packs,
`scripts/npm-readme.mjs` (the `prepack` and `postpack` scripts) puts it in place of `README.md`.
A change to how something works updates the page in `docs/` that explains it, and a README only
when its summary or links change.

## Rules

- `src/` knows nothing about any app: no router, no framework imports, no interface text. Text a
  visitor reads arrives as a prop.
- No GSAP. A component or hook that needs it belongs in the renato-lins site, not here: the
  library dropped `LogoMark` (1.0.2) and `useCountUp` (1.0.3) for that reason, and GSAP is no
  longer a dependency of any kind. Canvas effects run on `requestAnimationFrame`.
- Every component has a folder with `Name.tsx`, `Name.module.scss`, `index.ts` (component and
  props type) and `README.md`. A change to props or behaviour updates the README in the same
  change, and a README never claims what the code does not do.
- A new component is exported from `src/index.ts`, gets a test, and gets a demo in
  `demo/sections/`, listed in `demo/demos.ts`. Steps: "Adding a component" in
  `docs/development.md`. Its styles follow `docs/design-system.md`: tokens, shapes, states.
- Library code imports with relative paths: the type build does not rewrite aliases. The demo
  imports by the package name, which Vite and `tsconfig.json` point at the source.
- Components cannot count on a CSS reset: each sets the `box-sizing`, margins, borders and fonts
  it relies on. The demo page has no reset, so a missing one shows there.
- Colours come from the tokens in `src/styles/_theme.scss`; write `translucent($token, n)`,
  never `rgba($token, n)`, which breaks on `var()`. Canvases and SVG fills cannot read the
  tokens, so they take colours as props.
- No em dashes or en dashes in anything a person reads (docs, comments, demo text). Use a colon,
  a comma, brackets or two sentences. Ranges take a word: `0 to 1`.
- Tests use Vitest and React Testing Library, finding elements by role and label. A bug fix
  comes with a test that failed before it.
- The components carry no brand: none draws a logo or shows a name, so what an app installs is
  neutral. That is why the Renato Lins logo (`LogoMark`) left for the site in 1.0.2. The README
  and the demo are the project's own pages and may be branded: the banner in `print/`, a logo or
  the author's name on the demo page.
- The repo is public under MIT. `LICENSE` stays the plain MIT text: one added line and GitHub
  stops recognising it, showing "Other" instead of MIT.

## Checks

`npm test`, `npm run type-check`, `npm run lint` (zero warnings) and `npm run build`. For
anything visible, run `npm run dev` and look at the demo in dark and light mode. After a change to the
build, `package.json` or how styles load, also `npm run build:demo` and `npm run preview`: the dev
server does not tree-shake, so it can look right while the deployed demo (Vercel, from
`vercel.json`) is broken.

## Origin

The code came from `src/shared` in the renato-lins site (`D:/projects/nextjs/renato-lins`), which
installs this library from GitHub by a release tag (it can move to the npm package). The site keeps what depends on its
framework (its own `ShimmerImage` on the framework's image component, and a wrapper that feeds
the pathname to `PageTransition`) and everything that runs on GSAP, which this library once
carried: `LogoMark` and `useCountUp`. A fix to `ShimmerImage` probably belongs in both.

The library is plain React, and its docs and demo name no framework. The `'use client'` banner
the build puts on the bundle stays: plain React apps ignore it, and the site needs it.

## Git

`docs/git.md` holds the practices in full. When committing here:

- Messages follow Conventional Commits: `type(scope): summary`, such as
  `feat(text): add the Text component` or `fix(toast): keep the stack opaque`. The summary is
  imperative ("add", not "adds"), lower case, no full stop, at most 72 characters. A body, after a
  blank line, says why. The types, the scopes (a component in kebab case, or `demo`, `styles`,
  `docs`, `design-system`, `deps`, `release`) and how they map to versions are in `docs/git.md`.
- One change per commit, whole: the code with its test, its README and its `CHANGELOG.md` line.
  Unrelated changes in the working tree become separate commits; formatting goes apart in a
  `style` commit. The checks pass on every commit.
- Stage by path and read `git diff --staged` before committing. Never commit `dist/`,
  `demo-dist/`, a `.tgz` or a `.env`.
- Commit and push only when asked, and push only when the request says to push: "commit" alone
  means commit. Approval to push covers that push, not later ones.
- The repo commits to `master` directly, since releases are cut from it. Use a branch
  (`<type>/<short-description>`) when asked, or for work that spans sessions or wants review.
- Never force-push `master`, never rewrite pushed history (fix it with `git revert` or a new
  commit), never move or delete a pushed tag.

## Releasing

A release is a tagged commit on `master`, published from that commit to npm; apps install it
from npm or by its git tag. `RELEASING.md` holds the whole process: choosing the version, when to
release and tag, the steps, and what to do when a push or a tag goes wrong. `docs/publishing.md`
holds the npm side. Follow them, and change them when the process changes. `npm publish` needs
the owner's npm login and two-factor code, so it is theirs to run: prepare everything up to it
and hand over. The release commit is `chore(release): X.Y.Z`. A pushed tag is never moved: a broken
release is fixed by the next patch.
