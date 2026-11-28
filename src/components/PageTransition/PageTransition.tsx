'use client';

import React, { useEffect, useState } from 'react';
import styles from './PageTransition.module.scss';

export interface PageTransitionProps {
  children: React.ReactNode;
  /**
   * A change fades the content out and back in. Pass the current route's pathname to fade on
   * every navigation; leave it out to fade in once, on mount.
   */
  transitionKey?: string;
  /**
   * Fade the content in when the component mounts. Default: true. Pass false on a
   * server-rendered page: the first content then shows at once, in the server HTML too, and
   * only a change of `transitionKey` fades.
   */
  appear?: boolean;
}

/** Fades its content in on mount, and again whenever `transitionKey` changes. */
export default function PageTransition({
  children,
  transitionKey,
  appear = true,
}: PageTransitionProps) {
  // Without `appear`, the first content starts visible and only a later key fades
  const [isVisible, setIsVisible] = useState(!appear);
  const [shownKey, setShownKey] = useState(transitionKey);

  // A new key hides the content in this same render, so the new content commits hidden and never
  // paints at full opacity before the fade. Hiding from an effect would come one commit too late.
  if (transitionKey !== shownKey) {
    setShownKey(transitionKey);
    setIsVisible(false);
  }

  useEffect(() => {
    if (isVisible) return;
    // Double rAF: let the browser paint the hidden frame first, then fade in
    let secondFrame: number;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => setIsVisible(true));
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [isVisible]);

  return <div className={`${styles.wrapper} ${isVisible ? styles.visible : ''}`}>{children}</div>;
}
