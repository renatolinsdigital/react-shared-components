// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./Checkbox.module.scss', import.meta.url));

describe('Checkbox styles', () => {
  it('hides the native input while leaving it over the whole tile', () => {
    const input = resolveStyle(stylesheet, ['.input']);

    // `display: none` or `visibility: hidden` would take it from the keyboard and screen readers
    expect(input.opacity).toBe('0');
    expect(input.inset).toBe('0');
    expect(input).not.toHaveProperty('display');
    expect(input).not.toHaveProperty('visibility');
  });

  it('shows the keyboard focus on the tile, since the focused input is unseen', () => {
    const focused = resolveStyle(stylesheet, ['.tile', '.input:focus-visible + .tile']);

    expect(focused.outline).toBe('2px solid var(--color-accent)');
  });

  it('turns a ticked tile and its box to the accent', () => {
    const tile = resolveStyle(stylesheet, ['.tile', '.input:checked + .tile']);
    const box = resolveStyle(stylesheet, ['.box', '.input:checked + .tile .box']);

    expect(tile.color).toBe('var(--color-accent)');
    expect(tile.background).toBe('var(--color-accent-dim)');
    expect(box.background).toBe('var(--color-accent)');
    expect(box.color).toBe('var(--color-bg)');
  });

  it("keeps a ticked box's fill in print, which its tick is read against", () => {
    const printed = resolveStyle(mediaRules(stylesheet, 'print'), ['.input:checked + .tile .box']);

    expect(printed['print-color-adjust']).toBe('exact');
    expect(printed['-webkit-print-color-adjust']).toBe('exact');
  });
});
