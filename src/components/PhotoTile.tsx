"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import imageLoader from "@/utils/image-loader";
import { useImageRetry } from "@/utils/useImageRetry";
import { blurStyle } from "@/utils/blur";
import { TILE_SIZES } from "@/utils/tileImage";
import { horizontal } from "@/data";
import { useLightbox } from "./lightbox/LightboxProvider";

export interface PhotoTileProps {
  /** S3 key path relative to the lambda base, e.g. "noir-et-blanc/road-in-mist-bw.jpg" */
  src: string;
  /** "3/2" = horizontal, "2/3" = vertical (see data.ts `horizontal`/`vertical` constants) */
  aspectRatio: string;
  alt: string;
  /** Only the first grid row should be priority-loaded. */
  priority?: boolean;
  /**
   * Seam for the lightbox: when provided, the tile renders as a real
   * <button> and calls onClick on activation. Left unwired on Overview/
   * collection grids until the lightbox is built — no lightbox behaviour
   * lives here.
   */
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  /**
   * Index within the feed/collection. Must match this photo's position in the
   * `photos` array given to `<LightboxProvider>` — `?photo=<n>` indexes into
   * that same array.
   */
  index?: number;
  /**
   * When true (and `index` is given), the tile becomes a button that opens
   * the lightbox at `index`. Requires a `<LightboxProvider>` ancestor; the
   * provider's default context is inert, so this is safe without one.
   */
  interactive?: boolean;
  /**
   * Box sizing/placement, entirely the caller's job (grid engine or
   * lightbox), e.g. "aspect-[25/36] w-full". Deliberately NOT derived from
   * `aspectRatio` here: the grid tile's box shape (166.67x240 / 215x144) is
   * a layout constant from §3, not the same ratio as the source photo's
   * true aspect ratio (2:3 / 3:2) — object-fit: cover reconciles the two.
   */
  className?: string;
}

/**
 * Renders a single photo. Sizing/placement is entirely the caller's job
 * (PhotoGrid's grid engine, or later the lightbox) via `className` — this
 * component just fills whatever box it is given with a cover-fit image,
 * plus a shimmer placeholder on load.
 *
 * Lightbox open/close morph is handled imperatively by `lightboxMorph.ts`
 * (GSAP FLIP from this tile's screen rect) — no framer-motion layoutIds here,
 * so intro deal-out transforms on the same node never fight the morph.
 */
export default function PhotoTile({
  src,
  aspectRatio,
  alt,
  priority = false,
  onClick,
  index,
  interactive = false,
  className = "",
}: PhotoTileProps) {
  // Priority tiles (first row, the LCP element) are never held at opacity 0:
  // the browser paints a webp atomically, and gating on `onLoad` would put LCP
  // behind hydration. The blurred placeholder sits underneath either way.
  const { attempt, exhausted, loaded, onError, onLoad, imgRef } = useImageRetry();
  const lightbox = useLightbox();
  const orientation = aspectRatio === horizontal ? "horizontal" : "vertical";
  const blur = blurStyle(src);

  // Out of retries: keep the placeholder and drop the <img> entirely so no
  // broken-image glyph or alt text paints.
  const image = exhausted ? null : (
    <Image
      // Remounts on retry, which is what re-issues the request. 429s are not
      // cached by CloudFront, so the retry reaches the origin.
      key={attempt}
      ref={imgRef}
      loader={imageLoader}
      src={`/${src}`}
      alt={alt}
      fill
      draggable={false}
      /* `priority` is deprecated in Next 16; loading/fetchPriority do the work. */
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      sizes={TILE_SIZES[orientation]}
      onLoad={onLoad}
      onError={onError}
      className={`object-cover ${
        priority || loaded ? "opacity-100" : "opacity-0"
      } ${priority ? "" : "transition-opacity duration-[250ms]"}`}
    />
  );

  const boxClassName = `relative block overflow-hidden ${
    blur || loaded ? "" : "image-placeholder"
  } ${className}`.trim();

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (onClick) return onClick(e);
    if (index !== undefined) lightbox.open(index);
  };

  if (onClick || (interactive && index !== undefined)) {
    return (
      <button
        type="button"
        onClick={handleClick}
        style={blur}
        data-index={index}
        data-orientation={orientation}
        className={`${boxClassName} cursor-zoom-in appearance-none border-0 bg-transparent p-0 text-left`}
        aria-label={`Open photo: ${alt}`}
      >
        <div className="absolute inset-0">{image}</div>
      </button>
    );
  }

  return (
    <div className={boxClassName} style={blur} data-index={index} data-orientation={orientation}>
      <div className="absolute inset-0">{image}</div>
    </div>
  );
}
