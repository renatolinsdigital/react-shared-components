import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ShimmerImage from './ShimmerImage';
import styles from './ShimmerImage.module.scss';

/** The element that carries the loaded state: the frame around the reveal wrapper. */
function frameOf(image: HTMLElement) {
  return image.parentElement?.parentElement;
}

describe('ShimmerImage', () => {
  it('shimmers until the file loads, then reveals it', () => {
    render(<ShimmerImage src="/a.jpg" alt="A cover" />);
    const image = screen.getByRole('img', { name: 'A cover' });
    expect(frameOf(image)).not.toHaveClass(styles.loaded);

    fireEvent.load(image);
    expect(frameOf(image)).toHaveClass(styles.loaded);
  });

  it('shimmers again when given a new src', () => {
    const { rerender } = render(<ShimmerImage src="/a.jpg" alt="A cover" />);
    fireEvent.load(screen.getByRole('img', { name: 'A cover' }));

    rerender(<ShimmerImage src="/b.jpg" alt="A cover" />);
    const image = screen.getByRole('img', { name: 'A cover' });
    expect(frameOf(image)).not.toHaveClass(styles.loaded);

    fireEvent.load(image);
    expect(frameOf(image)).toHaveClass(styles.loaded);
  });
});
