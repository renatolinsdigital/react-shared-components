// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./TextInput.module.scss', import.meta.url));

describe('TextInput styles', () => {
  it('takes padding from a compact field, but never shrinks the typed text', () => {
    const regular = resolveStyle(stylesheet, ['.input']);
    const compact = resolveStyle(stylesheet, ['.input', '.compact .input']);

    expect(compact.padding).toBe('0.5rem 1rem');
    expect(compact.padding).not.toBe(regular.padding);
    expect(compact['font-size']).toBe('1rem');
  });
});
