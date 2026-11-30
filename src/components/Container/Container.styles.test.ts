// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./Container.module.scss', import.meta.url));

describe('Container styles', () => {
  it.each([
    ['sm', '640px'],
    ['md', '768px'],
    ['lg', '1024px'],
    ['xl', '1280px'],
    ['xxl', '1600px'],
  ])('caps size "%s" at %s, side padding included', (size, width) => {
    const style = resolveStyle(stylesheet, ['.container', `.${size}`]);

    expect(style['max-width']).toBe(width);
    expect(style['box-sizing']).toBe('border-box');
    expect(style.margin).toBe('0 auto');
  });

  it("follows the app's --container-max-width without a size, and 1280px without one", () => {
    const style = resolveStyle(stylesheet, ['.container', '.pageWidth']);

    expect(style['max-width']).toBe('var(--container-max-width, 1280px)');
  });

  it("keeps a size at its breakpoint, whatever the app's page width", () => {
    for (const size of ['sm', 'md', 'lg', 'xl', 'xxl']) {
      expect(resolveStyle(stylesheet, [`.${size}`])['max-width']).not.toContain('var(');
    }
  });
});
