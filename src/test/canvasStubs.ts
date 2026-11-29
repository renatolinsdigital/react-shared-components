import { vi } from 'vitest';

// jsdom draws nothing: it has no 2D context, no ResizeObserver, no matchMedia and no layout. These
// stand-ins let a canvas component run its setup and report what it would have done.

/** Stubs what a canvas effect needs, as for a 320 by 200 box. Undone after each test. */
export function stubCanvas({ prefersReducedMotion = false } = {}) {
  const context = {
    clearRect: vi.fn(),
    fillText: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    setLineDash: vi.fn(),
  };
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as never);
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(320);
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(200);

  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  );

  // The frames are never run: a test reads whether the loop was asked for one
  const requestFrame = vi.fn(() => 1);
  const cancelFrame = vi.fn();
  vi.stubGlobal('requestAnimationFrame', requestFrame);
  vi.stubGlobal('cancelAnimationFrame', cancelFrame);

  const motionListeners = new Set<() => void>();
  const reducedMotionQuery = {
    matches: prefersReducedMotion,
    addEventListener: (_type: 'change', listener: () => void) => motionListeners.add(listener),
    removeEventListener: (_type: 'change', listener: () => void) =>
      motionListeners.delete(listener),
  };
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => reducedMotionQuery),
  );

  return {
    /** The 2D context: `font` and `fillStyle` keep what the last glyph was drawn with. */
    context: context as typeof context & { font?: string; fillStyle?: string },
    /** Each call draws a frame: every frame starts by clearing the canvas. */
    clearRect: context.clearRect,
    requestFrame,
    cancelFrame,
    /** Changes the reduced-motion preference, as the reader would in the system settings. */
    setPrefersReducedMotion(matches: boolean) {
      reducedMotionQuery.matches = matches;
      motionListeners.forEach((listener) => listener());
    },
  };
}
