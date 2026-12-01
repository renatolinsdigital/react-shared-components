// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./SegmentedControl.module.scss', import.meta.url));

describe('SegmentedControl styles', () => {
  it("keeps the picked option's fill in print, which its label is read against", () => {
    const printed = resolveStyle(mediaRules(stylesheet, 'print'), ['.input:checked + .option']);

    expect(printed['print-color-adjust']).toBe('exact');
    expect(printed['-webkit-print-color-adjust']).toBe('exact');
  });
});
