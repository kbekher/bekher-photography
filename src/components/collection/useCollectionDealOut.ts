"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import {
  COLLECTION_BUTTONS_AT,
  COLLECTION_DEAL,
  COVER_WAIT_CAP_MS,
} from "@/components/intro/introTimings";
import { prepareDeal } from "@/components/intro/useDealOut";

export interface UseCollectionDealOutOptions {
  /** False for a single-photo collection (nothing to deal). */
  enabled: boolean;
}

/** Resolves when the cover image has loaded (or errored), or after the cap. */
function coverLoaded(container: HTMLElement): Promise<void> {
  const img = container.querySelector<HTMLImageElement>('[data-index="0"] img');
  if (!img || (img.complete && img.naturalWidth > 0)) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const done = () => {
      window.clearTimeout(timer);
      img.removeEventListener("load", done);
      img.removeEventListener("error", done);
      resolve();
    };
    const timer = window.setTimeout(done, COVER_WAIT_CAP_MS);
    img.addEventListener("load", done);
    img.addEventListener("error", done);
  });
}

function skipDeal(): boolean {
  try {
    if (new URLSearchParams(window.location.search).has("photo")) return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches === true;
  } catch {
    return false;
  }
}

/**
 * Collection-page deal-out: the same card choreography as the home intro, on
 * its own one-shot timeline. Returns the grid wrapper's ref CALLBACK (the
 * wrapper can attach a commit after this component mounts, inside a Suspense
 * boundary) and `dealDone`, which flips once the buttons should appear.
 *
 * Tiles are individually hidden before the gate (GridReveal.module.css) is
 * opened, so only the cover can ever be seen before its own flight.
 */
export function useCollectionDealOut({ enabled }: UseCollectionDealOutOptions) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const [dealDone, setDealDone] = useState(false);
  const setGridRef = useCallback((node: HTMLElement | null) => setContainer(node), []);

  useLayoutEffect(() => {
    if (!container) return;

    if (!enabled || skipDeal()) {
      container.dataset.visible = "true";
      setDealDone(true);
      return;
    }

    const deal = prepareDeal(container);
    container.dataset.visible = "true";
    if (!deal) {
      setDealDone(true);
      return;
    }

    let cancelled = false;
    let tl: gsap.core.Timeline | null = null;

    coverLoaded(container).then(() => {
      if (cancelled) return;
      tl = gsap.timeline();
      deal.add(tl, COLLECTION_DEAL);
      tl.call(() => setDealDone(true), [], COLLECTION_BUTTONS_AT);
    });

    return () => {
      cancelled = true;
      tl?.kill();
      deal.clear();
    };
  }, [container, enabled]);

  return { setGridRef, dealDone };
}
