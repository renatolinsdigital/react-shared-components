# The demo site

The `demo/` folder is a one-page site that shows every component and hook working, built from the
library itself. It is the system's living reference: what a component looks like in both modes,
and how to use it. It is deployed at
[react-shared-components.vercel.app](https://react-shared-components.vercel.app), which is also
the package's homepage on npm (`homepage` in `package.json`).

## Contents

- [What it shows](#what-it-shows)
- [Running it](#running-it)
- [Why the demo lives in this repo](#why-the-demo-lives-in-this-repo)
- [Deploying it](#deploying-it)

## What it shows

- a hero made of live components: a sign-up form that raises a toast, toggle tags, and a
  `MatrixContainer` card, over an `OrbitalDots` background;
- an overview `Card` for each component and hook, filtered by group with `TagFilter`;
- a section per component with a live preview, its usage code (highlighted, with a copy button)
  and a link to its README;
- a `SideNav` sidebar that follows the reader, and a dark and light mode switch that remembers
  the choice and starts from the system preference.

## Running it

Run it locally with hot reload:

```bash
git clone https://github.com/renatolinsdigital/react-shared-components.git
cd react-shared-components
npm install
npm run dev                    # http://localhost:5173
```

## Why the demo lives in this repo

The demo is a folder, not a second project: it shares the library's `package.json`, dependencies
and Vite config, and only the build mode differs (see [How the project builds](build.md)). It
stays out of `src/` so none of its page, layout or text ships in `dist/`. It lives here, rather
than in an app that installs the library, because here:

- it imports the library by its package name, like any app, so a missing export or a style that
  fails to load shows up first;
- it shows the current source, so a change appears in `npm run dev` with no release needed;
- the page has no CSS reset, so a component that forgets its own `box-sizing` or margins looks
  wrong instead of hiding behind an app's reset;
- it runs on plain React with no framework, as the library does.

## Deploying it

### Vercel

The repo carries a [vercel.json](../vercel.json), so Vercel needs nothing typed into its
settings:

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
