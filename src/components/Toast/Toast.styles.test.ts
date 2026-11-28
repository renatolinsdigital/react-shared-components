// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, resolveStyle } from '../../test/compiledStyles';
import type { ToastVariant } from './ToastProvider';

const stylesheet = compileModule(new URL('./Toast.module.scss', import.meta.url));

const VARIANTS: ToastVariant[] = ['success', 'error', 'warning', 'info'];

describe('Toast styles', () => {
  it.each(VARIANTS)('paints a %s toast on the opaque elevated background', (variant) => {
    const toast = resolveStyle(stylesheet, ['.toast', `.${variant}`]);

    // The variant's colour is only a tint layered over that base: a translucent background of
    // its own let the page show through the toast
    expect(toast.background).toBe('var(--color-bg-elevated)');
    expect(toast['background-color']).toBeUndefined();
    expect(toast['background-image']).toMatch(/^linear-gradient\(/);
  });
});
