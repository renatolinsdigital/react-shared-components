// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./SideNav.module.scss', import.meta.url));

describe('SideNav styles', () => {
  it('fills the width it is given, with no position, height or spacing of its own', () => {
    const style = resolveStyle(stylesheet, ['.sideNav']);

    expect(style.width).toBe('100%');
    expect(style['box-sizing']).toBe('border-box');
    expect(style.margin).toBe('0');
    expect(style.padding).toBe('0');
    expect(style).not.toHaveProperty('position');
    expect(style).not.toHaveProperty('height');
  });

  it('grows the accent bar on the active link only', () => {
    expect(resolveStyle(stylesheet, ['.link::before']).transform).toBe('scaleY(0)');
    expect(resolveStyle(stylesheet, ['.link::before', '.active::before']).transform).toBe('none');
  });

  it('draws the accent bar at once for visitors who prefer reduced motion', () => {
    const reduced = mediaRules(stylesheet, '(prefers-reduced-motion: reduce)');

    expect(resolveStyle(reduced, ['.link::before']).transition).toBe('none');
  });
});
