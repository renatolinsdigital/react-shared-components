// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compileModule, resolveStyle } from '../../test/compiledStyles';

const stylesheet = compileModule(new URL('./ShimmerImage.module.scss', import.meta.url));

// A new src drops the loaded state. While the shimmer and the picture also transitioned on the way
// back, a file that came in within a few hundred milliseconds reversed the fade before the
// shimmer showed: "Load them again" in the demo often showed no shimmer at all.
describe('ShimmerImage styles', () => {
  it('brings the shimmer back at once, with no transition', () => {
    const shimmer = resolveStyle(stylesheet, ['.shimmer']);
    const picture = resolveStyle(stylesheet, ['.reveal']);

    expect(shimmer.opacity).toBeUndefined();
    expect(shimmer.transition).toBeUndefined();
    expect(picture.opacity).toBe('0');
    expect(picture.transition).toBeUndefined();
  });

  it('fades the shimmer out and the picture in once loaded', () => {
    const shimmer = resolveStyle(stylesheet, ['.shimmer', '.loaded .shimmer']);
    const picture = resolveStyle(stylesheet, ['.reveal', '.loaded .reveal']);

    expect(shimmer.opacity).toBe('0');
    expect(shimmer.transition).toMatch(/^opacity /);
    expect(picture.opacity).toBe('1');
    expect(picture.transition).toMatch(/^opacity /);
  });
});
