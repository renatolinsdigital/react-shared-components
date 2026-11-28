// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./PageTransition.module.scss', import.meta.url));

// A key change hides the wrapper, and two frames later shows it again. While the transition also
// ran on the way out, the wrapper only began fading out before it turned back: no fade showed.
describe('PageTransition styles', () => {
  it('hides at once, with no transition on the way out', () => {
    const hidden = resolveStyle(stylesheet, ['.wrapper']);

    expect(hidden.opacity).toBe('0');
    expect(hidden.transition).toBeUndefined();
  });

  it('fades in on the way back', () => {
    const visible = resolveStyle(stylesheet, ['.wrapper', '.visible']);

    expect(visible.opacity).toBe('1');
    expect(visible.transition).toMatch(/^opacity /);
  });
});
