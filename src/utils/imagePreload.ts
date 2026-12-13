import { galleriesData, horizontal, type CollectionSlug } from "@/data";
import { getTileImageProps } from "@/utils/tileImage";

// One shared queue for every programmatic preload: at most MAX_CONCURRENT in
// flight so we never burst the resizer (10-concurrent cap, 429 beyond).
const MAX_CONCURRENT = 4;
const requested = new Set<string>();
const pending: Array<() => void> = [];
let active = 0;

function pump() {
  while (active < MAX_CONCURRENT && pending.length > 0) {
    pending.shift()!();
  }
}

/** Queue one <img> preload. `sizes` is set before `srcset` so the browser picks the grid's candidate. */
export function preloadImage(props: { src?: string; srcSet?: string; sizes?: string }) {
  if (typeof window === "undefined") return;
  const key = `${props.srcSet ?? props.src}|${props.sizes ?? ""}`;
  if (requested.has(key)) return;
  requested.add(key);

  pending.push(() => {
    active++;
    const img = new Image();
    const done = (ok: boolean) => {
      if (!ok) requested.delete(key); // allow a later attempt
      active--;
      pump();
    };
    img.onload = () => done(true);
    img.onerror = () => done(false);
    if (props.sizes) img.sizes = props.sizes;
    if (props.srcSet) img.srcset = props.srcSet;
    if (props.src) img.src = props.src;
  });
  pump();
}

/** Preload the first `count` grid tiles of a collection at the URLs its grid will pick. */
export function preloadCollectionTiles(slug: CollectionSlug, count: number) {
  for (const photo of galleriesData[slug].photos.slice(0, count)) {
    preloadImage(
      getTileImageProps(photo.src, photo.aspectRatio === horizontal ? "horizontal" : "vertical")
    );
  }
}
