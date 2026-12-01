// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./Switch.module.scss', import.meta.url));

describe('Switch styles', () => {
  it('fills the track with the accent and slides the thumb when on', () => {
    const track = resolveStyle(stylesheet, ['.track', '.input:checked + .track']);
    const thumb = resolveStyle(stylesheet, ['.track::after', '.input:checked + .track::after']);

    expect(track.background).toBe('var(--color-accent)');
    expect(thumb.transform).toBe('translateX(20px)');
  });

  it('draws the thumb with its border, which forced colours keep', () => {
    const thumb = resolveStyle(stylesheet, ['.track::after']);

    expect(thumb.border).toBe('calc(16px / 2) solid var(--color-text-secondary)');
    expect(thumb.background).toBeUndefined();
  });

  it('shows the keyboard focus around the track, since the input is unseen', () => {
    const focused = resolveStyle(stylesheet, ['.track', '.input:focus-visible + .track']);

    expect(focused.outline).toBe('2px solid var(--color-accent)');
  });

  it('moves the thumb at once for visitors who ask for less motion', () => {
    const reduced = mediaRules(stylesheet, '(prefers-reduced-motion: reduce)');

    expect(resolveStyle(reduced, ['.track::after']).transition).toBe('none');
  });

  it('keeps an on switch filled in print, where its thumb shows only against the track', () => {
    const printed = resolveStyle(mediaRules(stylesheet, 'print'), ['.input:checked + .track']);

    expect(printed['print-color-adjust']).toBe('exact');
    expect(printed['-webkit-print-color-adjust']).toBe('exact');
  });
});
