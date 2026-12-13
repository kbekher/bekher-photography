"use client";

import { useCallback, useRef } from "react";
import gsap from "gsap";
import { useIntroController } from "./IntroContext";
import {
  COVER_FROM_SCALE,
  DEAL_FROM_SCALE,
  EASE_IN_OUT,
  EASE_OUT,
  HOME_DEAL,
  MAX_DEAL_TILES,
  MIN_DEAL_TILES,
  type DealTimes,
} from "./introTimings";

const CLEAR = "transform,opacity,visibility,willChange,pointerEvents,zIndex,position";

export interface Deal {
  /** Add the cover reveal + card flights to `tl`, then clear all inline state. */
  add(tl: gsap.core.Timeline, times: DealTimes): void;
  /** Kill nothing; just drop every inline style the deal set. */
  clear(): void;
}

/**
 * Pose every on-screen tile for the deal: all stacked at viewport centre and
 * fully hidden (visibility hidden, so nothing can show before its own flight).
 * Tiles below the fold are left at rest, except the first MIN_DEAL_TILES. Reads are batched before writes.
 * Returns null if there is no cover tile.
 */
export function prepareDeal(container: HTMLElement): Deal | null {
  if (window.scrollY !== 0) window.scrollTo({ top: 0, left: 0, behavior: "instant" });

  const tiles = Array.from(container.querySelectorAll<HTMLElement>("[data-index]"));
  const cover = tiles.find((el) => el.dataset.index === "0");
  if (!cover) return null;

  // Reads.
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const rects = tiles.map((el) => el.getBoundingClientRect());

  const dealt: Array<{ el: HTMLElement; dx: number; dy: number }> = [];
  tiles.forEach((el, i) => {
    const r = rects[i];
    if (r.width === 0) return;
    const onScreen = r.bottom > 0 && r.top < vh;
    if (!onScreen && Number(el.dataset.index) >= MIN_DEAL_TILES) return;
    dealt.push({
      el,
      dx: vw / 2 - (r.left + r.width / 2),
      dy: vh / 2 - (r.top + r.height / 2),
    });
  });
  dealt.sort((a, b) => Number(a.el.dataset.index) - Number(b.el.dataset.index));
  const limited = dealt.slice(0, MAX_DEAL_TILES);
  const coverEntry = dealt.find((d) => d.el === cover);
  if (!coverEntry) return null;
  if (!limited.includes(coverEntry)) limited.unshift(coverEntry);
  const others = limited.filter((d) => d.el !== cover);

  // Writes.
  const base = { autoAlpha: 0, force3D: true, transformOrigin: "50% 50%", pointerEvents: "none" };
  gsap.set(cover, {
    ...base,
    x: coverEntry.dx,
    y: coverEntry.dy,
    scale: COVER_FROM_SCALE,
    position: "relative",
    zIndex: 2,
  });
  others.forEach(({ el, dx, dy }) => {
    gsap.set(el, { ...base, x: dx, y: dy, scale: DEAL_FROM_SCALE });
  });

  const els = limited.map((d) => d.el);
  const clear = () => {
    gsap.set(els, { clearProps: CLEAR });
  };

  return {
    clear,
    add(tl, t) {
      tl.call(() => gsap.set(els, { willChange: "transform, opacity" }), [], t.coverIn);

      tl.to(
        cover,
        { autoAlpha: 1, scale: 1, duration: t.coverInDur, ease: EASE_OUT, force3D: true },
        t.coverIn
      );
      tl.to(
        cover,
        { x: 0, y: 0, duration: t.coverFlyDur, ease: EASE_IN_OUT, force3D: true },
        t.coverFly
      );

      let end = t.coverFly + t.coverFlyDur;
      others.forEach(({ el }, i) => {
        const at = t.start + i * t.stagger;
        tl.to(
          el,
          { x: 0, y: 0, scale: 1, duration: t.dur, ease: EASE_OUT, force3D: true },
          at
        );
        tl.to(el, { autoAlpha: 1, duration: t.fadeDur, ease: EASE_OUT }, at);
        end = Math.max(end, at + t.dur);
      });

      tl.call(clear, [], end);
    },
  };
}

/**
 * Home grid: returns a ref callback for the grid wrapper. When the wrapper
 * attaches it registers a part with the intro controller, which poses the
 * tiles and adds their tweens to the one master timeline.
 */
export function useDealOut() {
  const controller = useIntroController();
  const unregisterRef = useRef<(() => void) | null>(null);
  const dealRef = useRef<Deal | null>(null);

  return useCallback(
    (node: HTMLElement | null) => {
      unregisterRef.current?.();
      unregisterRef.current = null;
      if (!node || !controller) return;
      unregisterRef.current = controller.register("grid", {
        prepare() {
          dealRef.current?.clear();
          dealRef.current = prepareDeal(node);
        },
        add(tl) {
          dealRef.current?.add(tl, HOME_DEAL);
        },
        revert() {
          dealRef.current?.clear();
          dealRef.current = null;
        },
      });
    },
    [controller]
  );
}
