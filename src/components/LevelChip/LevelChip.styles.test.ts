// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./LevelChip.module.scss', import.meta.url));
const paper = mediaRules(stylesheet, 'print');

describe('LevelChip styles', () => {
  it('keeps a filled dot in print, where backgrounds are dropped', () => {
    const filled = resolveStyle(paper, ['.filledDot']);

    expect(filled['print-color-adjust']).toBe('exact');
    expect(filled['-webkit-print-color-adjust']).toBe('exact');
  });

  it('prints an empty dot as a ring, so a level reads right in either palette', () => {
    // In the dark palette the empty dots' own colour is darker than the accent on white paper,
    // so as solid dots they would read as the filled ones
    const empty = resolveStyle(paper, ['.dot']);

    expect(empty.border).toBe('1px solid var(--color-accent)');
    expect(empty.background).toBe('none');
  });
});
