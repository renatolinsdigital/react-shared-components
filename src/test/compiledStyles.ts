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

interface Block {
  /** What comes before the brace, such as `@media (prefers-reduced-motion: reduce)`. */
  prelude: string;
  start: number;
  end: number;
  /** What sits between the braces. */
  body: string;
}

// The at-rule blocks (`@media`, `@keyframes`) of a stylesheet, found by counting braces
function atRuleBlocks(stylesheet: string, keyword: 'media' | 'keyframes'): Block[] {
  return [...stylesheet.matchAll(new RegExp(`@${keyword}[^{]*\\{`, 'g'))].map((opening) => {
    let depth = 1;
    let index = opening.index + opening[0].length;
    while (depth > 0 && index < stylesheet.length) {
      if (stylesheet[index] === '{') depth++;
      if (stylesheet[index] === '}') depth--;
      index++;
    }
    return {
      prelude: opening[0].slice(0, -1).trim(),
      start: opening.index,
      end: index,
      body: stylesheet.slice(opening.index + opening[0].length, index - 1),
    };
  });
}

/**
 * The rules inside `@media <condition>` blocks, as a stylesheet of their own for `resolveStyle`.
 * Pass the condition as the stylesheet writes it: `(prefers-reduced-motion: reduce)`.
 */
export function mediaRules(stylesheet: string, condition: string): string {
  return atRuleBlocks(stylesheet, 'media')
    .filter((block) => block.prelude === `@media ${condition}`)
    .map((block) => block.body)
    .join('\n');
}

/** The steps of `@keyframes <name>`, or `undefined` when the stylesheet has none by that name. */
export function keyframes(stylesheet: string, name: string): string | undefined {
  return atRuleBlocks(stylesheet, 'keyframes').find(
    (block) => block.prelude === `@keyframes ${name}`,
  )?.body;
}

/**
 * The declarations an element gets when exactly these selectors match it. Rules inside `@media`
 * blocks are left out, since their condition may not hold: read them through `mediaRules`.
 */
export function resolveStyle(
  stylesheet: string,
  matchingSelectors: string[],
): Record<string, string> {
  const unconditional = atRuleBlocks(stylesheet, 'media').reduceRight(
    (remaining, block) => remaining.slice(0, block.start) + remaining.slice(block.end),
    stylesheet,
  );
  const matches = [...unconditional.matchAll(/([^{}]+)\{([^{}]*)\}/g)].flatMap((rule, ruleIndex) =>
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
