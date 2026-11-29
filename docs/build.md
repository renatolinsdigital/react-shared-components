# How the project builds

One Vite config, [vite.config.ts](../vite.config.ts), produces two separate things. The command
and the mode pick which:

|                      | Component library                              | Demo site                                |
| -------------------- | ---------------------------------------------- | ---------------------------------------- |
| Command              | `npm run build`                                | `npm run build:demo`                     |
| Entry                | `src/bundleEntry.ts`                           | `demo/index.html`                        |
| Output               | `dist/`                                        | `demo-dist/`                             |
| What comes out       | `index.js`, `styles.css`, type declarations    | `index.html`, hashed JS and CSS, favicon |
| React and other deps | Left out: the app brings its own               | Bundled in: the site stands alone        |
| Who uses it          | Apps that install a release                    | Visitors, through a static host          |
| When it runs         | On `npm publish` and on `npm install` of a tag | Here, and on the host that deploys it    |

Neither folder is committed: both are in `.gitignore`.

## The component library

`npm run build` runs two steps:

1. **`vite build`** bundles `src/bundleEntry.ts` in library mode into one ES module,
   `dist/index.js`, with `'use client'` at the top. Every component's styles and the colour
   tokens go into `dist/styles.css`. `react`, `react-dom`, `react-markdown` and `remark-gfm` stay
   external, so an app never gets a second copy of React.
2. **`tsc -p tsconfig.build.json`** writes the type declarations from `src/index.ts` into `dist/`.

Only `dist/` ships (the `files` field in `package.json`), with the files npm always includes:
`package.json`, `README.md` and `LICENSE`. That `README.md` is `README.npm.md`, swapped in while
npm packs (see [Publishing to npm](publishing.md#what-gets-published)). The `docs/` folder stays
in the repo. npm runs the `prepare` script, which is `npm run build`, at two moments: on `npm publish`, so
the package on npm holds a fresh build (see [Publishing to npm](publishing.md)), and on the app's
machine when an app installs a tag from GitHub.

## The demo site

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
