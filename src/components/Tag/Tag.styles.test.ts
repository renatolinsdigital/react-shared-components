// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./Tag.module.scss', import.meta.url));

const ACTIVE_CLICKABLE = ['.tag', '.clickable', '.active'];
const HOVERED = [...ACTIVE_CLICKABLE, '.clickable:hover', '.active:hover'];

describe('Tag styles', () => {
  it('keeps the text of a pressed tag readable on hover', () => {
    const atRest = resolveStyle(stylesheet, ACTIVE_CLICKABLE);
    const hovered = resolveStyle(stylesheet, HOVERED);

    // A pressed tag is filled with the accent; its text stays the page colour, hovered or not
    expect(atRest.color).toBe('var(--color-bg)');
    expect(hovered.color).toBe(atRest.color);
    expect(hovered.background).toBe('var(--color-accent-hover)');
  });

  it('turns an unpressed clickable tag to the accent on hover', () => {
    const hovered = resolveStyle(stylesheet, ['.tag', '.clickable', '.clickable:hover']);

    expect(hovered.color).toBe('var(--color-accent)');
    expect(hovered.background).toBe('var(--color-accent-dim)');
  });
});
