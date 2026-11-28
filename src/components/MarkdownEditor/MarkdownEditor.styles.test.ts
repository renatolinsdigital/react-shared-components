// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./MarkdownEditor.module.scss', import.meta.url));

describe('MarkdownEditor styles', () => {
  it('shows where focus is, since the text area drops the browser outline', () => {
    const textarea = resolveStyle(stylesheet, ['.textarea', '.textarea:focus']);
    const focusedBox = resolveStyle(stylesheet, ['.content', '.content:focus-within']);

    expect(textarea.outline).toBe('none');
    expect(focusedBox['border-color']).toBe('var(--color-accent)');
    expect(focusedBox['box-shadow']).toMatch(/var\(--color-accent-dim\)/);
  });
});
