// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./Button.module.scss', import.meta.url));

const VARIANTS = ['.primary', '.secondary', '.ghost', '.danger'];

/**
 * Every selector that gives a button a look under the pointer or while pressed. The rule that
 * only keeps a link from being underlined on hover holds for a disabled link too.
 */
const interactiveSelectors = [...stylesheet.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .filter((rule) => rule[2].trim() !== 'text-decoration: none;')
  .flatMap((rule) => rule[1].split(','))
  .map((selector) => selector.trim())
  .filter((selector) => /:(hover|active)/.test(selector));

describe('Button styles', () => {
  it.each(VARIANTS)('shows a disabled %s button as disabled', (variant) => {
    const disabled = resolveStyle(stylesheet, ['.button', variant, '.button:disabled']);

    expect(disabled.opacity).toBe('0.5');
    expect(disabled.cursor).toBe('not-allowed');
  });

  it('shows a disabled link the same way', () => {
    const disabled = resolveStyle(stylesheet, [
      '.button',
      '.primary',
      '.link',
      '.button[aria-disabled=true]',
    ]);

    expect(disabled.opacity).toBe('0.5');
    expect(disabled.cursor).toBe('not-allowed');
  });

  it('gives a disabled button no hover look and no press', () => {
    expect(interactiveSelectors.length).toBeGreaterThan(0);
    for (const selector of interactiveSelectors) {
      expect(selector).toContain(':where(:not(:disabled):not([aria-disabled=true]))');
    }
  });

  it("keeps the primary button's fill in print, which its label is read against", () => {
    const printed = resolveStyle(mediaRules(stylesheet, 'print'), ['.primary']);

    expect(printed['print-color-adjust']).toBe('exact');
    expect(printed['-webkit-print-color-adjust']).toBe('exact');
  });
});
