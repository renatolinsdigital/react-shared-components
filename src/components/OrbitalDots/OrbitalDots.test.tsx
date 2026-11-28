import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { stubCanvas } from '../../test/canvasStubs';
import OrbitalDots from './OrbitalDots';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('OrbitalDots', () => {
  it('hides its decorative canvas from screen readers, but not the content over it', () => {
    stubCanvas();
    const { container } = render(
      <OrbitalDots>
        <h2>Projects</h2>
      </OrbitalDots>,
    );

    expect(container.querySelector('canvas')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
  });

  it('animates by default', () => {
    const canvas = stubCanvas();
    render(<OrbitalDots />);

    expect(canvas.requestFrame).toHaveBeenCalled();
  });

  it('draws one still frame for a reader who prefers reduced motion', () => {
    const canvas = stubCanvas({ prefersReducedMotion: true });
    render(<OrbitalDots />);

    expect(canvas.requestFrame).not.toHaveBeenCalled();
    expect(canvas.clearRect).toHaveBeenCalled();
  });

  it('stops on its current frame when the reader turns reduced motion on', () => {
    const canvas = stubCanvas();
    render(<OrbitalDots />);

    canvas.setPrefersReducedMotion(true);

    expect(canvas.cancelFrame).toHaveBeenCalled();
  });

  it('holds still while paused, and moves again once unpaused', () => {
    const canvas = stubCanvas();
    const { rerender } = render(<OrbitalDots paused />);

    expect(canvas.requestFrame).not.toHaveBeenCalled();
    expect(canvas.clearRect).toHaveBeenCalled();

    rerender(<OrbitalDots paused={false} />);
    expect(canvas.requestFrame).toHaveBeenCalled();
  });

  it('stops the dots when paused', () => {
    const canvas = stubCanvas();
    const { rerender } = render(<OrbitalDots />);

    rerender(<OrbitalDots paused />);

    expect(canvas.cancelFrame).toHaveBeenCalled();
  });
});
