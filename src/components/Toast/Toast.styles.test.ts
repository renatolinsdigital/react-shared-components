// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, keyframes, mediaRules, resolveStyle } from '../../test/compiledStyles';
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

  it('runs the progress bar along the bottom edge, clipped to the rounded corners', () => {
    const toast = resolveStyle(stylesheet, ['.toast']);
    const progressBar = resolveStyle(stylesheet, ['.progress']);

    expect(toast.position).toBe('relative');
    expect(toast.overflow).toBe('hidden');
    expect(progressBar).toMatchObject({ position: 'absolute', bottom: '0', left: '0' });
    expect(keyframes(stylesheet, 'progress')).toMatch(/from\s*\{\s*width:\s*100%/);
  });
});

describe('Toast styles with reduced motion', () => {
  const reducedMotion = mediaRules(stylesheet, '(prefers-reduced-motion: reduce)');

  it('fades toasts in and out without sliding them', () => {
    const entering = resolveStyle(reducedMotion, ['.toast']);
    const leaving = resolveStyle(reducedMotion, ['.toast', '.toast.exiting']);

    expect(entering['animation-name']).toBe('fadeIn');
    expect(leaving['animation-name']).toBe('fadeOut');
    expect(keyframes(stylesheet, 'fadeIn')).not.toMatch(/transform/);
    expect(keyframes(stylesheet, 'fadeOut')).not.toMatch(/transform/);
  });

  it('slides them without the preference', () => {
    expect(keyframes(stylesheet, 'slideIn')).toMatch(/translateX/);
  });
});
