import gsap from "gsap";
import { EASE_IN_OUT, LIGHTBOX } from "@/components/intro/introTimings";

/**
 * The grid-tile -> lightbox-hero open morph, plus the handful of DOM helpers
 * that go with it. Kept out of `Lightbox.tsx` so the measurement/tween logic
 * can be reasoned about on its own; it has no React in it at all.
 *
 * ## Transform, not box
 * The hero stays in its normal layout box the whole time and is moved with
 * `translate` + `scale` only (compositor-only, no layout or paint per
 * frame). An earlier version pinned it `position: fixed` and tweened
 * top/left/width/height so `object-fit` could re-crop each frame; that was a
 * layout pass and an image resample on every frame. Tile and hero share an
 * aspect ratio (the grid is built from the same 2:3 / 3:2 ratios), so a
 * uniform scale never visibly distorts the photo.
 *
 * Because the hero never leaves flow there is nothing to unpin, no stale
 * destination rect if the layout shifts mid-flight, and no containing-block
 * trap for fixed descendants.
 *
 * ## Why only ONE tile is ever hidden
 * The lightbox's own opaque backdrop already covers the grid, so the only tile
 * that must be hidden is the one the hero is standing in for.
 * `revealAllTiles()` below is the safety net for even that.
 */

export function getTile(index: number): HTMLElement | null {
  return document.querySelector<HTMLElement>(
    `[data-photo-grid] [data-index="${index}"]`
  );
}

/**
 * The exact image URL the grid tile is ALREADY showing — read off the live
 * `<img>`'s `currentSrc`, which is whatever the browser actually picked out
 * of the responsive `srcset` for this viewport and pixel ratio.
 *
 * Reading it rather than reconstructing it is the whole point: the lightbox
 * requests a much larger rendition than the grid does (see PhotoTile's
 * `sizes` and next.config's `imageSizes`), so at the instant the open morph
 * starts, the hero's own image is usually still in flight and the growing box
 * would be empty. Painting THIS url as the hero's background fills it with a
 * guaranteed-decoded, guaranteed-cached copy of the same photo — no network,
 * no flash — and the full-size image simply resolves on top of it.
 * Reconstructing the url by hand would defeat that: guess one srcset
 * candidate wrong and it's a cache miss, i.e. exactly the blank box again.
 */
export function getTileImageSrc(index: number): string | null {
  const img = getTile(index)?.querySelector("img");
  return img?.currentSrc || img?.src || null;
}

/**
 * Hide (or restore) the single grid tile the hero is standing in for.
 * Instant, never tweened: it is masked by the hero sitting exactly on top of
 * it, so any duration here would only create a window where the photo is
 * visible twice.
 */
export function setTileHidden(index: number, hidden: boolean): void {
  const tile = getTile(index);
  if (!tile) return;
  gsap.killTweensOf(tile);
  if (hidden) {
    gsap.set(tile, { opacity: 0 });
  } else {
    gsap.set(tile, { clearProps: "opacity" });
  }
}

/**
 * Unconditionally restore every tile in the grid. The safety net: whatever
 * happened — an interrupted close, an unmount mid-morph, a navigation — the
 * page must never be left with an invisible photo in it. Cheap enough to call
 * on every unmount without thinking about whether it's needed.
 */
export function revealAllTiles(): void {
  const tiles = Array.from(
    document.querySelectorAll<HTMLElement>("[data-photo-grid] [data-index]")
  );
  if (tiles.length === 0) return;
  gsap.killTweensOf(tiles);
  tiles.forEach((el) => gsap.set(el, { clearProps: "opacity" }));
}

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

function rectOf(el: HTMLElement): Rect {
  const r = el.getBoundingClientRect();
  return { left: r.left, top: r.top, width: r.width, height: r.height };
}

export interface MorphResult {
  /** Resolves when the morph has landed and the hero has no transform left. */
  finished: Promise<void>;
}

/**
 * Grow the hero from `index`'s grid tile into its own layout box. Returns
 * `null` when there is nothing to morph FROM (an off-screen or not-yet-
 * rendered tile; the home feed paginates) so the caller can fall back to a
 * plain fade.
 *
 * Both rects are read together, before anything is written, and the hero is
 * measured untransformed (it has none yet at open).
 */
export function morphOpen(hero: HTMLElement, index: number): MorphResult | null {
  const source = getTile(index);
  if (!source) return null;

  const from = rectOf(source);
  const to = rectOf(hero);
  if (to.width === 0 || to.height === 0) return null;

  const scale = from.width / to.width;
  const x = from.left + from.width / 2 - (to.left + to.width / 2);
  const y = from.top + from.height / 2 - (to.top + to.height / 2);

  setTileHidden(index, true);
  gsap.killTweensOf(hero);

  const finished = new Promise<void>((resolve) => {
    gsap.fromTo(
      hero,
      { x, y, scale, opacity: 1, willChange: "transform" },
      {
        x: 0,
        y: 0,
        scale: 1,
        duration: LIGHTBOX.heroDur,
        delay: LIGHTBOX.heroDelay,
        ease: EASE_IN_OUT,
        overwrite: true,
        onComplete: () => {
          gsap.set(hero, { clearProps: "transform,willChange" });
          resolve();
        },
      }
    );
  });

  return { finished };
}

/** Duration of the shrink-back into the tile (matches the live site). */
const CLOSE_S = 0.44;

/**
 * Shrink the hero back into `index`'s grid tile. Returns `null` when there is
 * no tile to land in, so the caller can fall back to a fade.
 *
 * If an open is still in flight the hero carries a transform; its current
 * values are captured, the base (untransformed) rect is measured, and the
 * tween continues from where it was, so an interrupted open never snaps.
 * On landing the tile reappears and the hero hides in the same frame; the
 * hero is left where it landed (it is about to unmount).
 */
export function morphClose(hero: HTMLElement, index: number): MorphResult | null {
  const target = getTile(index);
  if (!target) return null;

  gsap.killTweensOf(hero);
  const current = {
    x: Number(gsap.getProperty(hero, "x")) || 0,
    y: Number(gsap.getProperty(hero, "y")) || 0,
    scale: Number(gsap.getProperty(hero, "scale")) || 1,
  };
  gsap.set(hero, { clearProps: "transform" });

  const from = rectOf(hero);
  const to = rectOf(target);
  if (from.width === 0 || to.width === 0 || to.height === 0) {
    gsap.set(hero, current);
    return null;
  }

  const scale = to.width / from.width;
  const x = to.left + to.width / 2 - (from.left + from.width / 2);
  const y = to.top + to.height / 2 - (from.top + from.height / 2);

  const finished = new Promise<void>((resolve) => {
    gsap.fromTo(
      hero,
      { ...current, willChange: "transform" },
      {
        x,
        y,
        scale,
        duration: CLOSE_S,
        ease: "power2.out",
        overwrite: true,
        onComplete: () => {
          setTileHidden(index, false);
          gsap.set(hero, { opacity: 0, willChange: "auto" });
          resolve();
        },
        // Killed by something else: still finish the close, never hang.
        onInterrupt: () => {
          setTileHidden(index, false);
          gsap.set(hero, { opacity: 0, willChange: "auto" });
          resolve();
        },
      }
    );
  });

  return { finished };
}

/** Kill any in-flight hero tween and drop its transform. Used when a morph is
 *  abandoned (unmount mid-flight) rather than completed. */
export function killMorph(hero: HTMLElement | null): void {
  if (!hero) return;
  gsap.killTweensOf(hero);
  gsap.set(hero, { clearProps: "transform,willChange" });
}
