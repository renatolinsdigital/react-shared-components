// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./Slider.module.scss', import.meta.url));
const paper = mediaRules(stylesheet, 'print');

describe('Slider styles', () => {
  it.each(['.input', '.value'])('keeps the fills of %s in print', (selector) => {
    // The thumb, the filled side of the track and the value badge are all backgrounds. What sits
    // inside the input, its track and thumb included, inherits the setting
    const printed = resolveStyle(paper, [selector]);

    expect(printed['print-color-adjust']).toBe('exact');
    expect(printed['-webkit-print-color-adjust']).toBe('exact');
  });

  it('prints the rest of the track as an outline, so the filled side reads in either palette', () => {
    // In the dark palette the empty colour is darker than the accent on white paper, so two
    // solid sides would read the wrong way round
    const webkit = resolveStyle(paper, ['.input::-webkit-slider-runnable-track']);
    const firefox = resolveStyle(paper, ['.input::-moz-range-track']);

    expect(webkit.border).toBe('1px solid var(--color-accent)');
    expect(webkit.background).toContain('transparent calc(var(--slider-share, 0) * 100%)');
    expect(firefox.border).toBe('1px solid var(--color-accent)');
    expect(firefox.background).toBe('transparent');
  });
});
