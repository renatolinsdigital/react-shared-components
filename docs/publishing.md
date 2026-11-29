# Publishing to npm

How a release reaches npm, where apps install it as `rl-react-components`. Publishing is one step
of a release: [RELEASING.md](../RELEASING.md) covers the rest (the version, the changelog, the
tag), and sends you here once the tag is pushed.

## Contents

- [The name](#the-name)
- [What gets published](#what-gets-published)
  - [The .tgz file](#the-tgz-file)
- [Setting up, once](#setting-up-once)
- [Publishing a release](#publishing-a-release)
- [Checking it](#checking-it)
- [Pre-releases](#pre-releases)
- [When something goes wrong](#when-something-goes-wrong)

## The name

The repo is `react-shared-components`, but that name on npm belongs to an unrelated package, so
this one is published as `rl-react-components`. Apps install and import that name:

```bash
npm install rl-react-components
```

```tsx
import 'rl-react-components/styles.css';
import { Button } from 'rl-react-components';
```

The name lives in `name` in `package.json`. The demo imports by it too, through the alias in
`vite.config.ts` and `paths` in `tsconfig.json`, so a rename changes all three.

## What gets published

npm packs what `files` in `package.json` lists, `dist/`, plus the files it always includes:
`package.json`, `README.md` and `LICENSE`. That README is the package's page on npmjs.com, so it
is written for the public: how to install and use the library, with nothing about developing or
releasing it. It is not the repo's `README.md`, the map with the banner, the diagram and the
release steps, which GitHub shows. It is `README.npm.md`, swapped in while npm packs:

1. `prepack` runs `scripts/npm-readme.mjs in`: `README.md` is set aside as `.readme-github.md`,
   and `README.npm.md` becomes `README.md`.
2. npm builds `dist/` and packs the tarball, with the npm README in it.
3. `postpack` runs `scripts/npm-readme.mjs out`, which puts both files back.

The files are moved rather than copied because npm packs every root file whose name starts with
README: with both in place, the tarball would hold both. A tag installed from GitHub runs only
`prepare`, so it arrives with the repo's README instead, which is harmless.

These settings in `package.json` run on every publish:

| Setting               | What it does                                                                                                            |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `prepublishOnly`      | Runs `lint`, `type-check` and `test` first. A failure stops the publish.                                                |
| `prepack`, `postpack` | Swap the npm README in for packing, and back, as above.                                                                 |
| `prepare`             | Runs `npm run build`, so `dist/` is built fresh from the commit being published, never left over from an earlier build. |
| `publishConfig`       | Sends the package to the public registry (`registry.npmjs.org`) as public, whatever registry the machine defaults to.   |

`dist/` is not in git. The package on npm is the only place an app gets it already built.

### The .tgz file

A `.tgz` is a tarball: a folder packed into one file with `tar` and compressed with gzip, much like
a `.zip`. It is the form an npm package travels in. `npm pack` makes one from this repo,
`rl-react-components-<version>.tgz`, with every file inside a top folder named `package/`.

npm does three things with it:

- **`npm publish`** builds the same tarball and uploads it to the registry, with the details in
  `package.json` (name, version, dependencies) as its listing. That file is the release on npm,
  and it never changes afterwards.
- **`npm install rl-react-components`** downloads the tarball, checks it against the hash the
  registry gives (the lockfile records it as `integrity`), and unpacks its `package/` folder into
  `node_modules/rl-react-components/`.
- **`npm install ./rl-react-components-<version>.tgz`** does the same from a file on disk, with no
  registry involved. That is how an app installs a packed copy kept in its own repo (see
  [Getting started](getting-started.md#installing-a-packed-file)).

So the tarball is exactly what an app gets. To look at it before publishing:

```bash
npm pack                                     # builds, then writes rl-react-components-<version>.tgz
tar -tzf rl-react-components-<version>.tgz   # lists the files inside
```

`npm publish` packs its own tarball from the folder, so it needs no `.tgz` lying around. A tarball
can be published directly (`npm publish rl-react-components-<version>.tgz`), but npm then runs
none of the scripts, so the checks in `prepublishOnly` are skipped: publish from the folder. Git
ignores `.tgz` files.

## Setting up, once

1. **An npm account.** Sign up at [npmjs.com](https://www.npmjs.com/signup) and confirm the email
   address.
2. **Two-factor authentication.** Turn it on under Account, Two-Factor Authentication, for
   "Authorization and writes". npm asks for a code (or a browser confirmation) on every publish,
   so a stolen password alone cannot publish a version.
3. **Log in from the terminal.**

   ```bash
   npm login        # opens the browser to sign in
   npm whoami       # prints your npm username
   ```

4. **The name is free, or yours.** Before the first publish, `npm view rl-react-components`
   should answer `404 Not Found`. After it, the package belongs to your account:
   `npm owner ls rl-react-components` lists who may publish. To let someone else publish too,
   run `npm owner add <their username> rl-react-components`.

On Windows, run the commands on this page from PowerShell or the Command Prompt. Under Git Bash,
Vitest can fail every test with "failed to find the current suite", and `prepublishOnly` then
stops the publish.

## Publishing a release

Publish from the release commit, after its tag is on GitHub (step 6 of
[RELEASING.md](../RELEASING.md#steps)):

```bash
git switch master
git pull
git status                       # nothing uncommitted
git describe --exact-match --tags   # prints the tag, such as v2.3.0
npm ci                           # the lockfile's dependencies, exactly
npm publish --dry-run            # the checks, the build and the file list; publishes nothing
npm publish
```

- `git describe --exact-match --tags` fails unless the current commit is a tagged one. Published
  code must be the tagged code, so stop and check out the tag if it fails.
- `npm ci` reinstalls `node_modules` exactly as the lockfile says, since the publish builds
  `dist/` with whatever is installed. It can be skipped when `npm ls` prints no errors: then
  `node_modules` already matches. Stop `npm run dev` first, or on Windows it can fail with `EPERM`.
- The dry run prints the name, the version and every file. Check the version is the new one and
  the list holds `dist/index.js`, `dist/index.d.ts`, `dist/styles.css`, the `.d.ts` files under
  `dist/components/` and `dist/hooks/`, `LICENSE`, `README.md` and `package.json`, and nothing
  else: no `src/`, no `demo/`, no tests. `README.md` should be about 3 kB, the npm one: the
  repo's README is more than twice that.
- `npm publish` asks for the two-factor code, or opens the browser to confirm. Pass the code
  directly with `npm publish --otp 123456` if you prefer.

Once published, a version is permanent: npm never accepts the same version number twice, even
after an unpublish. That is why the publish comes after the checks, the tag and the dry run.

## Checking it

```bash
npm view rl-react-components version     # the new version
npm view rl-react-components dist-tags   # latest points at it
```

Then install it once, as an app would, in an empty folder outside the repo:

```bash
npm init -y
npm install rl-react-components react react-dom
node -p "require('rl-react-components/package.json').version"
```

It should print the new version, with `node_modules/rl-react-components/dist/` in place. The
package's page is [npmjs.com/package/rl-react-components](https://www.npmjs.com/package/rl-react-components).

## Pre-releases

A pre-release (`2.4.0-beta.1`, see [RELEASING.md](../RELEASING.md#pre-releases)) is published
under its own dist-tag, so that `npm install rl-react-components` keeps installing the latest
final release:

```bash
npm publish --tag next
```

Apps try it with `npm install rl-react-components@next`, or by its exact version.

## When something goes wrong

| Situation                                                          | What to do                                                                                                                                                                                                                      |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ENEEDAUTH` or `E401`                                              | You are not logged in on this machine: run `npm login`.                                                                                                                                                                         |
| `EOTP`                                                             | npm needs the two-factor code: run `npm publish --otp <code>`.                                                                                                                                                                  |
| `E403` and "You do not have permission to publish"                 | The account you are logged in with does not own the package. Check `npm whoami` against `npm owner ls rl-react-components`.                                                                                                     |
| `E403` and "cannot publish over the previously published versions" | That version is already on npm. Check `npm view rl-react-components versions`: if it is yours, the publish already happened. Otherwise release the next patch.                                                                  |
| A check in `prepublishOnly` fails                                  | Nothing was published. If the tag is not pushed yet, fix the commit and tag again. If it is, leave the tag alone, fix the problem on `master` and release the next patch.                                                       |
| A published version is broken                                      | Do not unpublish it: apps may already have it in their lockfiles. Release the next patch, then mark the broken one: `npm deprecate rl-react-components@2.3.0 "Broken, use 2.3.1"`. Every install of it then shows that message. |
| A version was published from the wrong commit                      | The same: release the next patch from the right commit, deprecate the wrong one, and say which version to skip in the changelog.                                                                                                |
| A version holds something that should not be public                | Such as notes meant for the repo in its README. Within 72 hours, publish the next version first, then `npm unpublish rl-react-components@<version>`. Note it in the changelog. After 72 hours, deprecate it instead.            |
| After a failed pack, `README.md` holds the npm text                | The pack stopped after `prepack`, so `postpack` never ran: `README.npm.md` is missing and `.readme-github.md` is there. Run `node scripts/npm-readme.mjs out` to put both back. The next pack also does that first.             |

npm allows an unpublish only within 72 hours, and only while no other package depends on the
version. Even then its number can never be used again, so deprecating and moving on is the usual
fix. Unpublish only what should not be out at all, and publish its replacement first: when the
version `latest` points at is unpublished, `latest` falls back to whatever is left, which can be
an older release or a placeholder. Its git tag stays, since a pushed tag never moves.
