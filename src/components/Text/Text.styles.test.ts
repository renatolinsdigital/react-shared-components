// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./Text.module.scss', import.meta.url));

describe('Text styles', () => {
  it('takes back what browsers give headings, strong and em, so the element never sets the look', () => {
    const style = resolveStyle(stylesheet, ['.text']);

    expect(style.margin).toBe('0');
    expect(style['font-size']).toBe('inherit');
    expect(style['font-weight']).toBe('inherit');
    expect(style['font-style']).toBe('inherit');
    expect(style['font-family']).toBe('inherit');
  });

  it('gives a label the shared label voice: small, uppercase and spaced out', () => {
    const style = resolveStyle(stylesheet, ['.text', '.label']);

    expect(style['font-size']).toBe('0.875rem');
    expect(style['text-transform']).toBe('uppercase');
    expect(style['letter-spacing']).toBe('0.05em');
  });

  it('lets a size override the size of the variant', () => {
    expect(resolveStyle(stylesheet, ['.text', '.eyebrow', '.size-lg'])['font-size']).toBe(
      '1.25rem',
    );
  });

  it('lets a weight override the weight of the variant', () => {
    expect(resolveStyle(stylesheet, ['.text', '.display', '.weight-regular'])['font-weight']).toBe(
      '400',
    );
  });

  it('has a class for every step of the scale', () => {
    const sizes = ['xs', 'sm', 'base', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'];
    const values = sizes.map((size) => resolveStyle(stylesheet, [`.size-${size}`])['font-size']);

    expect(values).toEqual([
      '0.75rem',
      '0.875rem',
      '1rem',
      '1.125rem',
      '1.25rem',
      '1.5rem',
      '2rem',
      '2.5rem',
      '3.5rem',
      '5rem',
    ]);
  });

  it('colours each tone with its token, so it follows the mode', () => {
    expect(resolveStyle(stylesheet, ['.tone-muted']).color).toBe('var(--color-text-muted)');
    expect(resolveStyle(stylesheet, ['.tone-accent']).color).toBe('var(--color-accent)');
  });

  it('clamps to the line count the component sets', () => {
    expect(resolveStyle(stylesheet, ['.clamp'])['-webkit-line-clamp']).toBe('var(--text-lines)');
  });
});
