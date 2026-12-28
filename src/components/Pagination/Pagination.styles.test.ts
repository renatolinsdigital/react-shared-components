// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./Pagination.module.scss', import.meta.url));

describe('Pagination styles', () => {
  it("keeps the current page's fill in print, which marks it", () => {
    const printed = resolveStyle(mediaRules(stylesheet, 'print'), ['.pageNumber[aria-current]']);

    expect(printed['print-color-adjust']).toBe('exact');
    expect(printed['-webkit-print-color-adjust']).toBe('exact');
  });

  it('keeps typed text at 16px, so iOS does not zoom in on focus', () => {
    expect(resolveStyle(stylesheet, ['.input'])['font-size']).toBe('1rem');
  });

  it('keeps the room of an empty gap, so the buttons after it do not move', () => {
    const gap = resolveStyle(stylesheet, ['.gap', '.emptyGap']);

    expect(gap.visibility).toBe('hidden');
    expect(gap.display).toBe('inline-flex');
    expect(gap.width).toBe('1.5rem');
  });
});
