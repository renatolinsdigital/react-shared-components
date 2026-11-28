# Git practices

How changes are recorded in this repo: commit messages, what goes in a commit, branches, pushes,
tags and undoing mistakes. How a release is made is in [RELEASING.md](../RELEASING.md).

## Contents

- [Commit messages](#commit-messages)
- [What goes in a commit](#what-goes-in-a-commit)
- [Branches](#branches)
- [Pushing](#pushing)
- [Tags and releases](#tags-and-releases)
- [Undoing a mistake](#undoing-a-mistake)

## Commit messages

Messages follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <summary>

<body: what changed and why, wrapped at 72 characters>

<footers: BREAKING CHANGE, Co-Authored-By>
```

```bash
git commit -m "feat(text): add the Text component"
git commit -m "fix(toast): keep the stack opaque over the page"
git commit -m "docs(design-system): add typography and iconography"
```

### Type

The type says what kind of change it is, and so whether it needs a release:

| Type       | For                                                                                  | Release              |
| ---------- | ------------------------------------------------------------------------------------ | -------------------- |
| `feat`     | Something new an app can use: a component, prop, export or token                     | Minor                |
| `fix`      | A bug fix, including a style that looked wrong                                       | Patch                |
| `docs`     | The README, `docs/`, a component's README, the demo page, `CLAUDE.md`                | None needed          |
| `test`     | Tests only                                                                           | None                 |
| `refactor` | Code that changes how something works inside, not what it does                       | None, or patch       |
| `perf`     | Faster or lighter, with the same behaviour                                           | Patch                |
| `style`    | Formatting only (Prettier). A CSS change that alters the look is a `fix` or a `feat` | None                 |
| `build`    | The build, `package.json`, dependencies                                              | Patch if apps notice |
| `ci`       | Automation that checks or deploys                                                    | None                 |
| `chore`    | Upkeep that fits nowhere else, such as `.gitignore`, and release commits             | None                 |
| `revert`   | Undoing an earlier commit                                                            | As the original      |

A change that breaks an app's code takes a `!` after the scope, and a `BREAKING CHANGE:` footer
that says what to do instead. It calls for a major release:

```
feat(container)!: size the container by breakpoint

BREAKING CHANGE: `narrow` is gone. Use size="md" or size="lg" instead.
```

The [CHANGELOG](../CHANGELOG.md) is still written by hand, for the people who read it: the commit
types only tell the release which number to bump.

### Scope

The scope names what the change touches: a component in kebab case, as its demo anchor is
(`text`, `side-nav`, `markdown-editor`), a hook (`use-drag-reorder`), or an area: `demo`,
`styles`, `docs`, `design-system`, `deps`, `release`. Leave it out when a change touches
everything alike.

### Summary and body

- The summary says what the commit does, in the imperative: "add", not "adds" or "added". It
  reads as the end of "This commit will...".
- Lower case after the colon, no full stop, at most 72 characters; 50 is better.
- The body, after a blank line, says why: the problem, the reason for this fix over another, what
  a reader of the diff would not guess. The diff already shows how.
- Wrap the body at 72 characters, so `git log` reads well in a terminal.

The history before 2.2.0 uses plain sentences ("adds the nav menu"). It stays as it is: pushed
history is never rewritten.

## What goes in a commit

- **One change.** A commit does one thing that can be described in one summary. Two unrelated
  fixes are two commits, so either can be reverted alone.
- **Whole.** The code, its test, its README and its line in `CHANGELOG.md` go in together, so no
  commit has a component its docs do not describe.
- **Working.** The checks pass on every commit, not only on the last one: `npm test`,
  `npm run type-check`, `npm run lint` and `npm run build`. Then `git bisect` can find the commit
  that broke something.
- **Formatting apart.** Reformatting files goes in a `style` commit of its own, so the change
  that matters is not lost in it.
- **Read before you commit.** Stage by path, and read `git diff --staged` before committing.
  `git add -A` is safe only after `git status` shows nothing unexpected.
- **Nothing built or secret.** `dist/`, `demo-dist/`, the `.tgz` from `npm pack` and `.env` files
  stay out; `.gitignore` covers them.

## Branches

- **`master` is always releasable.** Every commit on it passes the checks, since a release is a
  tag on `master` and an app builds whatever that tag points at.
- **Small changes can go straight to `master`** when working alone: one commit, checks passing.
- **Anything bigger goes on a branch**: work that takes several commits, that should be reviewed,
  or that may be dropped. Name it `<type>/<short-description>`: `feat/text-component`,
  `fix/toast-contrast`, `docs/git-practices`.
- **Merge through a pull request.** Squash when the branch's commits are noise ("wip", "fix
  typo"), and keep them when each is a clean step. A squashed commit takes a proper conventional
  message.
- **Keep a branch current by rebasing** on `master` (`git pull --rebase origin master`), not by
  merging `master` into it, so the history stays a line.

## Pushing

- **Pull before pushing:** `git pull --rebase`, then run the checks again if anything came in.
- **Never force-push `master`.** Others, and the deployed demo, have its commits. On a branch of
  your own, use `git push --force-with-lease`, which refuses if someone else pushed meanwhile.
- **Push `master` before a tag.** If the push of `master` is rejected, the tag is still local and
  can be moved safely.
- **Pushing is publishing.** Vercel deploys every push to `master`, and the commit is public.
  Commit freely; push when the work is ready to be seen.

## Tags and releases

- A release is an annotated tag, `vX.Y.Z`, on the release commit, which is
  `chore(release): X.Y.Z`.
- **A pushed tag never moves and is never deleted.** Apps' lockfiles pin the commit it pointed at.
  A broken release is fixed by the next patch.
- The whole process, with what to do when a push or a tag goes wrong, is in
  [RELEASING.md](../RELEASING.md).

## Undoing a mistake

| Situation                                | What to do                                                                             |
| ---------------------------------------- | -------------------------------------------------------------------------------------- |
| The last commit is not pushed, and wrong | Fix the files, then `git commit --amend`. To take it apart: `git reset --soft HEAD~1`. |
| Something was staged by mistake          | `git restore --staged <path>`                                                          |
| A pushed commit is wrong                 | `git revert <commit>`: a new commit that undoes it. Never rewrite pushed history.      |
| A tag is wrong and not pushed            | `git tag -d vX.Y.Z`, then tag again.                                                   |
| A tag is wrong and pushed                | Leave it. Release the next patch, and say in the changelog which version to skip.      |
