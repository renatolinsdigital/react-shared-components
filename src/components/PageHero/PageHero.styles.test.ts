// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./PageHero.module.scss', import.meta.url));

describe('PageHero styles', () => {
  it('grows the line under the title in', () => {
    expect(resolveStyle(stylesheet, ['.heroLine']).animation).toMatch(/^lineGrow /);
  });

  it('draws the line at once for a reader who prefers reduced motion', () => {
    const reducedMotion = mediaRules(stylesheet, '(prefers-reduced-motion: reduce)');

    expect(resolveStyle(reducedMotion, ['.heroLine']).animation).toBe('none');
  });
});
