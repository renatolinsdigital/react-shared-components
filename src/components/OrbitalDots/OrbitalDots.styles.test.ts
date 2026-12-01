// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./OrbitalDots.module.scss', import.meta.url));

describe('OrbitalDots styles', () => {
  it('leaves its canvas off paper', () => {
    const printed = resolveStyle(mediaRules(stylesheet, 'print'), ['.canvas']);

    // Hidden, not removed: a canvas that lost its box would be resized to nothing
    expect(printed.visibility).toBe('hidden');
  });
});
