// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { compile } from 'sass';
import { describe, expect, it } from 'vitest';

// jsdom applies no :hover, so this reads the stylesheet itself: it compiles Tag.module.scss and
// resolves the declarations that reach a tag in a given state, by specificity, then source order.

const stylesheet = compile(fileURLToPath(new URL('./Tag.module.scss', import.meta.url)), {
  loadPaths: [fileURLToPath(new URL('../../styles', import.meta.url))],
}).css.replace(/\/\*[\s\S]*?\*\//g, '');

/** The declarations an element gets when exactly these selectors match it. */
function resolveStyle(matchingSelectors: string[]): Record<string, string> {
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

const ACTIVE_CLICKABLE = ['.tag', '.clickable', '.active'];
const HOVERED = [...ACTIVE_CLICKABLE, '.clickable:hover', '.active:hover'];

describe('Tag styles', () => {
  it('keeps the text of a pressed tag readable on hover', () => {
    const atRest = resolveStyle(ACTIVE_CLICKABLE);
    const hovered = resolveStyle(HOVERED);

    // A pressed tag is filled with the accent; its text stays the page colour, hovered or not
    expect(atRest.color).toBe('var(--color-bg)');
    expect(hovered.color).toBe(atRest.color);
    expect(hovered.background).toBe('var(--color-accent-hover)');
  });

  it('turns an unpressed clickable tag to the accent on hover', () => {
    const hovered = resolveStyle(['.tag', '.clickable', '.clickable:hover']);

    expect(hovered.color).toBe('var(--color-accent)');
    expect(hovered.background).toBe('var(--color-accent-dim)');
  });
});
