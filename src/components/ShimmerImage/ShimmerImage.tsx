'use client';

import React, { useState } from 'react';
import styles from './ShimmerImage.module.scss';

export interface ShimmerImageProps extends Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'alt' | 'onLoad'
> {
  src: string;
  /** Describes the picture. Pass an empty string for a decorative one. */
  alt: string;
  /**
   * Shown in place of the image when `src` is empty or its file cannot be loaded, such as a
   * placeholder tile. Without it a broken image keeps shimmering.
   */
  fallback?: React.ReactNode;
}

/**
 * An `<img>` that fills its positioned parent, shows a shimmer while the file loads and fades the
 * picture in once it has decoded. `className` lands on the `<img>`.
 */
export default function ShimmerImage({
  src,
  alt,
  fallback,
  className,
  onError,
  ...imageProps
}: ShimmerImageProps) {
  // Tracks which src loaded, not just whether one did, so a new src on a mounted component
  // shimmers again instead of popping in.
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const isLoaded = loadedSrc === src;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  // A failure belongs to the src that failed: any other one, even one seen before, is tried
  if (failedSrc !== null && failedSrc !== src) setFailedSrc(null);

  // An image can finish, loaded or broken, before hydration attaches onLoad and onError, and
  // would then shimmer forever. The ref sees it already complete.
  const settleIfAlreadyComplete = (image: HTMLImageElement | null) => {
    if (!image?.complete) return;
    if (image.naturalWidth > 0) {
      setLoadedSrc(src);
      return;
    }
    // No width is a broken file or an SVG without a size of its own: decode() says which
    image.decode?.().then(
      () => setLoadedSrc(src),
      () => {
        if (fallback !== undefined) setFailedSrc(src);
      },
    );
  };

  if (fallback !== undefined && (!src || failedSrc === src)) return <>{fallback}</>;

  return (
    <div className={`${styles.frame} ${isLoaded ? styles.loaded : ''}`}>
      <div className={styles.shimmer} />
      <div className={styles.reveal}>
        <img
          {...imageProps}
          ref={settleIfAlreadyComplete}
          src={src}
          alt={alt}
          className={[styles.image, className].filter(Boolean).join(' ')}
          onLoad={() => setLoadedSrc(src)}
          onError={(event) => {
            setFailedSrc(src);
            onError?.(event);
          }}
        />
      </div>
    </div>
  );
}
