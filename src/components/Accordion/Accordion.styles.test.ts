// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, mediaRules, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./Accordion.module.scss', import.meta.url));

describe('Accordion styles', () => {
  it("hides the browser's triangle, which the chevron replaces", () => {
    expect(resolveStyle(stylesheet, ['.summary'])['list-style']).toBe('none');
    expect(resolveStyle(stylesheet, ['.summary::-webkit-details-marker']).display).toBe('none');
  });

  it('shows the keyboard focus inside the item, where nothing clips it', () => {
    const focused = resolveStyle(stylesheet, ['.summary', '.summary:focus-visible']);

    expect(focused.outline).toBe('2px solid var(--color-accent)');
    expect(focused['outline-offset']).toBe('-2px');
  });

  it('leaves room above the content for the focus ring of a control that starts it', () => {
    // The opening animation clips the content's box, and a ring reaches 4px past its control
    const [paddingTop] = resolveStyle(stylesheet, ['.content']).padding.split(' ');

    expect(paddingTop).toBe('0.25rem');
  });

  it('opens and turns the chevron without moving for visitors who ask for less motion', () => {
    const reduced = mediaRules(stylesheet, '(prefers-reduced-motion: reduce)');

    expect(resolveStyle(reduced, ['.item::details-content']).transition).toBe('none');
    expect(resolveStyle(reduced, ['.chevron']).transition).toBe('none');
  });
});
