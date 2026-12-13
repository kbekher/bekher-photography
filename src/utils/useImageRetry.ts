"use client";

import { useEffect, useRef, useState } from "react";

/**
 * How many times an image re-requests itself after a failed load.
 *
 * The resizer is capped at 10 concurrent invocations (a new-account Lambda
 * quota) and returns 429 past that, so ANY burst of simultaneous requests to
 * a cold URL loses everything past the tenth. The grid (a breakpoint resize
 * changes `sizes` for every tile at once) and the lightbox thumbnail strip
 * (a whole row commits at once) both produce such bursts.
 *
 * The burst is self-clearing, so a jittered exponential backoff rides it out.
 * One number here rather than a hunt through the components.
 */
export const MAX_RETRIES = 4;
export const RETRY_BASE_MS = 400;

export interface ImageRetry {
  /** Meant for `key={attempt}` on the `<Image>`: remounting re-issues the request. */
  attempt: number;
  /**
   * True once `MAX_RETRIES` have been spent. Callers keep their placeholder and
   * stop rendering the `<img>` so no broken-image glyph or alt text paints.
   */
  exhausted: boolean;
  /** True once the image has loaded (or was already cached on mount). */
  loaded: boolean;
  /** Hand straight to `<Image onError>`. */
  onError: () => void;
  /** Hand straight to `<Image onLoad>`. */
  onLoad: () => void;
  /**
   * Hand to `<Image ref>`. Catches images that finished (or failed) before
   * hydration attached handlers: a cached image is already `complete` on
   * mount and its load event has fired.
   */
  imgRef: (img: HTMLImageElement | null) => void;
}

/**
 * Retry/loaded state for a single `<Image>`. One hook instance per image: the
 * backoff is per-image and jittered so throttled images don't retry in lockstep.
 */
export function useImageRetry(): ImageRetry {
  const [attempt, setAttempt] = useState(0);
  const [exhausted, setExhausted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const retryTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (retryTimer.current !== null) window.clearTimeout(retryTimer.current);
    };
  }, []);

  const onError = () => {
    if (retryTimer.current !== null) return;
    if (attempt >= MAX_RETRIES) {
      setExhausted(true);
      return;
    }
    const backoff = RETRY_BASE_MS * 2 ** attempt + Math.random() * RETRY_BASE_MS;
    retryTimer.current = window.setTimeout(() => {
      retryTimer.current = null;
      setAttempt((n) => n + 1);
    }, backoff);
  };

  const onLoad = () => setLoaded(true);

  const imgRef = (img: HTMLImageElement | null) => {
    if (!img || !img.complete) return;
    if (img.naturalWidth > 0) setLoaded(true);
    else if (img.getAttribute("src")) onError();
  };

  return { attempt, exhausted, loaded, onError, onLoad, imgRef };
}
