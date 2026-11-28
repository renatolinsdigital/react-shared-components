import { author, version } from '../package.json';

/** Facts about the library that the demo page prints. They come from package.json, so a release
 * updates the page with no edit here. */
export const VERSION = version;

export const AUTHOR = author;

export const AUTHOR_URL = 'https://www.linkedin.com/in/renatolinsdigital/';

export const REPO_URL = 'https://github.com/renatolinsdigital/react-shared-components';

/** What `npm install` takes: the repo at this release's tag. */
export const INSTALL_SPEC = `github:renatolinsdigital/react-shared-components#v${VERSION}`;

export const INSTALL_COMMAND = `npm install ${INSTALL_SPEC}`;

/** A file in the repo, on GitHub, at the default branch. */
export function repoFileUrl(path: string): string {
  return `${REPO_URL}/blob/master/${path}`;
}
