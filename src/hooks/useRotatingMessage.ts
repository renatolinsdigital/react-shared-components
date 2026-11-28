import { useEffect, useState } from 'react';

const FADE_DURATION_MS = 300;

/**
 * Cycles through `messages`, one every `intervalMs`.
 * `isFading` is true for a short moment before each swap so the caller can fade the text out.
 * `paused` holds the current message, for a pause control or while the reader hovers or focuses
 * it; the timer starts over when it clears.
 */
export function useRotatingMessage(messages: string[], intervalMs = 10_000, paused = false) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (messages.length <= 1 || paused) return;

    let swapTimer: ReturnType<typeof setTimeout> | undefined;
    const rotationTimer = setInterval(() => {
      setIsFading(true);
      swapTimer = setTimeout(() => {
        swapTimer = undefined;
        setMessageIndex((index) => (index + 1) % messages.length);
        setIsFading(false);
      }, FADE_DURATION_MS);
    }, intervalMs);

    return () => {
      clearInterval(rotationTimer);
      // Stopped mid-fade, as by a pause: the message being read comes back rather than staying
      // faded out
      if (swapTimer !== undefined) {
        clearTimeout(swapTimer);
        setIsFading(false);
      }
    };
  }, [messages.length, intervalMs, paused]);

  return { message: messages[messageIndex % messages.length] ?? '', isFading };
}
