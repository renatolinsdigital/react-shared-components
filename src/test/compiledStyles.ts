import { fileURLToPath } from 'node:url';
import { compile } from 'sass';

// jsdom applies no :hover, no transitions and no painting, so a style test reads the stylesheet
// itself: it compiles a module and resolves the declarations that reach an element in a given
// state, by specificity, then source order. Run such a test with `@vitest-environment node`.

/**
 * A component's compiled `.module.scss`, without comments. Pass
 * `new URL('./Name.module.scss', import.meta.url)`.
 */
export function compileModule(moduleUrl: URL): string {
  return compile(fileURLToPath(moduleUrl), {
    loadPaths: [fileURLToPath(new URL('../styles', import.meta.url))],
  }).css.replace(/\/\*[\s\S]*?\*\//g, '');
}

/** The declarations an element gets when exactly these selectors match it. */
export function resolveStyle(
  stylesheet: string,
  matchingSelectors: string[],
): Record<string, string> {
  const matches = [...stylesheet.matchAll(/([^{}]+)\{([^{}]*)\}/g)].flatMap((rule, ruleIndex) =>
    rule[1]
      .split(',')
      .map((selector) => selector.trim())
      .filter((selector) => matchingSelectors.includes(selector))
      // Classes and pseudo-classes weigh the same, and these selectors use nothing else
      .map((selector) => ({ weight: selector.split(/[.:]/).length - 1, ruleIndex, body: rule[2] })),
  );
  matches.sort((a, b) => a.weight - b.weight || a.ruleIndex - b.ruleIndex);

  const style: Record<string, string> = {};
  for (const { body } of matches) {
    for (const declaration of body.split(';')) {
      const separator = declaration.indexOf(':');
      if (separator > 0) {
        style[declaration.slice(0, separator).trim()] = declaration.slice(separator + 1).trim();
      }
    }
  }
  return style;
}
