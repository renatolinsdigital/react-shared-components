import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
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

describe('ShimmerImage fallback', () => {
  const placeholder = <p>No picture</p>;

  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(HTMLImageElement.prototype, 'decode');
  });

  it('takes the place of an image that fails to load, which still reports the error', () => {
    const handleError = vi.fn();
    render(
      <ShimmerImage src="/a.jpg" alt="A cover" fallback={placeholder} onError={handleError} />,
    );

    fireEvent.error(screen.getByRole('img', { name: 'A cover' }));

    expect(screen.getByText('No picture')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(handleError).toHaveBeenCalledOnce();
  });

  it('shows at once without a src', () => {
    render(<ShimmerImage src="" alt="A cover" fallback={placeholder} />);

    expect(screen.getByText('No picture')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('gives way to a new src, and to one that failed before', () => {
    const { rerender } = render(<ShimmerImage src="/a.jpg" alt="A cover" fallback={placeholder} />);
    fireEvent.error(screen.getByRole('img', { name: 'A cover' }));

    rerender(<ShimmerImage src="/b.jpg" alt="A cover" fallback={placeholder} />);
    expect(screen.getByRole('img', { name: 'A cover' })).toHaveAttribute('src', '/b.jpg');

    rerender(<ShimmerImage src="/a.jpg" alt="A cover" fallback={placeholder} />);
    expect(screen.getByRole('img', { name: 'A cover' })).toHaveAttribute('src', '/a.jpg');
  });

  it('takes the place of an image that broke before its handlers were attached', async () => {
    vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
    HTMLImageElement.prototype.decode = () => Promise.reject(new Error('broken'));

    render(<ShimmerImage src="/a.jpg" alt="A cover" fallback={placeholder} />);

    expect(await screen.findByText('No picture')).toBeInTheDocument();
  });

  it.each([
    ['with a fallback', placeholder],
    ['without one', undefined],
  ])(
    'reveals a complete picture without a size of its own, such as an SVG, %s',
    async (_, fallback) => {
      vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
      HTMLImageElement.prototype.decode = () => Promise.resolve();

      render(<ShimmerImage src="/a.svg" alt="A logo" fallback={fallback} />);

      const picture = screen.getByRole('img', { name: 'A logo' });
      await waitFor(() => expect(frameOf(picture)).toHaveClass(styles.loaded));
      expect(screen.queryByText('No picture')).not.toBeInTheDocument();
    },
  );

  it('is not used without the prop: a broken image stays where it is', () => {
    render(<ShimmerImage src="/a.jpg" alt="A cover" />);

    fireEvent.error(screen.getByRole('img', { name: 'A cover' }));

    expect(screen.getByRole('img', { name: 'A cover' })).toBeInTheDocument();
  });
});
