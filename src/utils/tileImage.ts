import { getImageProps } from "next/image";
import imageLoader from "@/utils/image-loader";

/**
 * Per-orientation `sizes` for a grid tile (PhotoGrid's `--tile-v-w` / `--tile-h-w`).
 * Px, not vw, on purpose: the tracks are a fixed pixel width at each breakpoint.
 * See next.config's `imageSizes` for the candidate widths these resolve against.
 * Shared by PhotoTile and the preloaders so the two can't drift.
 */
export const TILE_SIZES = {
  vertical: "(max-width: 1023px) 141px, 166px",
  horizontal: "(max-width: 1023px) 180px, 215px",
} as const;

export type TileOrientation = keyof typeof TILE_SIZES;

/** The src/srcset/sizes a grid tile's <img> carries, computed the way <Image> does. */
export function getTileImageProps(src: string, orientation: TileOrientation) {
  const { props } = getImageProps({
    loader: imageLoader,
    src: `/${src}`,
    alt: "",
    fill: true,
    sizes: TILE_SIZES[orientation],
  });
  return { src: props.src, srcSet: props.srcSet, sizes: props.sizes };
}
