import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { stubCanvas } from '../../test/canvasStubs';
import MatrixContainer from './MatrixContainer';
import { MATRIX_CONFIG, MATRIX_PRESETS } from './matrixConfig';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('MatrixContainer', () => {
  it('hides its decorative canvas from screen readers, but not the content over it', () => {
    stubCanvas();
    const { container } = render(
      <MatrixContainer>
        <h2>Projects</h2>
      </MatrixContainer>,
    );

    expect(container.querySelector('canvas')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
  });

  it('animates by default', () => {
    const canvas = stubCanvas();
    render(<MatrixContainer />);

    expect(canvas.requestFrame).toHaveBeenCalled();
  });

  it('draws one still frame for a reader who prefers reduced motion', () => {
    const canvas = stubCanvas({ prefersReducedMotion: true });
    render(<MatrixContainer />);

    expect(canvas.requestFrame).not.toHaveBeenCalled();
    expect(canvas.clearRect).toHaveBeenCalled();
  });

  it('stops on its current frame when the reader turns reduced motion on', () => {
    const canvas = stubCanvas();
    render(<MatrixContainer />);

    canvas.setPrefersReducedMotion(true);

    expect(canvas.cancelFrame).toHaveBeenCalled();
  });

  it('holds still while paused, and moves again once unpaused', () => {
    const canvas = stubCanvas();
    const { rerender } = render(<MatrixContainer paused />);

    expect(canvas.requestFrame).not.toHaveBeenCalled();
    expect(canvas.clearRect).toHaveBeenCalled();

    rerender(<MatrixContainer paused={false} />);
    expect(canvas.requestFrame).toHaveBeenCalled();
  });

  it('stops the rain when paused', () => {
    const canvas = stubCanvas();
    const { rerender } = render(<MatrixContainer />);

    rerender(<MatrixContainer paused />);

    expect(canvas.cancelFrame).toHaveBeenCalled();
  });

  it('draws 20px glyphs by default', () => {
    const canvas = stubCanvas();
    render(<MatrixContainer paused />);

    expect(canvas.context.font).toBe('20px monospace');
  });

  it('falls back to the default for a key dropped from config', () => {
    const canvas = stubCanvas();
    const { rerender } = render(<MatrixContainer paused config={{ fontSize: 30 }} />);
    expect(canvas.context.font).toBe('30px monospace');

    rerender(<MatrixContainer paused config={{}} />);

    expect(canvas.context.font).toBe(`${MATRIX_CONFIG.fontSize}px monospace`);
  });

  it('repaints a still canvas in a new colour at once', () => {
    const canvas = stubCanvas();
    const { rerender } = render(
      <MatrixContainer paused config={{ ...MATRIX_PRESETS.downpour, color: '0, 220, 255' }} />,
    );
    expect(canvas.context.fillStyle).toMatch(/^rgba\(0, 220, 255,/);

    rerender(
      <MatrixContainer paused config={{ ...MATRIX_PRESETS.downpour, color: '255, 40, 40' }} />,
    );

    expect(canvas.context.fillStyle).toMatch(/^rgba\(255, 40, 40,/);
  });
});
