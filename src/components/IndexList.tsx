"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import PillButton from "@/components/ui/PillButton";
import imageLoader from "@/utils/image-loader";
import { preloadCollectionTiles } from "@/utils/imagePreload";
import { prefersReducedMotion, useReducedMotion } from "@/utils/useReducedMotion";
import { EASE_IN_OUT, EASE_OUT, GSAP_EASE, INDEX } from "@/components/intro/introTimings";
import { galleriesData, keptCollectionSlugs, vertical, type CollectionSlug, type Photo } from "@/data";

// Index_Small_Vertical / Index_Small_Horizontal, per spec §3.
const REST_VERTICAL = { w: 22, h: 32 };
const REST_HORIZONTAL = { w: 36, h: 24 };
const THUMB_GAP = 12;

function restDims(aspectRatio: string) {
  return aspectRatio === vertical ? REST_VERTICAL : REST_HORIZONTAL;
}

const collections = keptCollectionSlugs.map((slug) => {
  const gallery = galleriesData[slug];
  const cover = gallery.photos[0] as Photo;
  return {
    slug,
    name: gallery.name,
    cover,
    isVertical: cover.aspectRatio === vertical,
  };
});

const COUNT = collections.length;

const restTotalHeight =
  collections.reduce((sum, c) => sum + restDims(c.cover.aspectRatio).h, 0) +
  THUMB_GAP * (COUNT - 1);

/** Back to the CSS-defined state: visible, no inline transform. */
function settleName(el: HTMLElement) {
  gsap.set(el, { opacity: 1, clearProps: "transform,willChange" });
}

const HOVER_PRELOAD = 8;
const IDLE_PRELOAD = 4;

export default function IndexList() {
  const router = useRouter();
  const prefetched = useRef(new Set<string>());

  // Warm a collection before the visitor lands on it: its route (once) and
  // its first grid tiles, through the shared throttled queue.
  const warm = (slug: CollectionSlug) => {
    preloadCollectionTiles(slug, HOVER_PRELOAD);
    const href = `/collections/${slug}`;
    if (!prefetched.current.has(href)) {
      prefetched.current.add(href);
      router.prefetch(href);
    }
  };

  // Idle: the first few tiles of every collection. Queued after any hover
  // preloads, and deduped against them.
  useEffect(() => {
    const run = () => collections.forEach((c) => preloadCollectionTiles(c.slug, IDLE_PRELOAD));
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(run, { timeout: 3000 });
      return () => cancelIdleCallback(id);
    }
    const id = window.setTimeout(run, 1200);
    return () => window.clearTimeout(id);
  }, []);

  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Entrance. Transform + opacity only, on one timeline, killed on unmount.
  //   name0   fades in, then rises from `firstRiseY` into the top slot
  //   name k  unfolds downward from `k * unfoldPerRow` above its slot
  //   thumb k fades up to its resting opacity
  // No layout is read: every offset is a constant from the motion reference.
  useLayoutEffect(() => {
    const items = itemRefs.current.filter((el): el is HTMLLIElement => el != null);
    const images = imageRefs.current.filter((el): el is HTMLDivElement => el != null);
    if (items.length === 0) return;

    if (prefersReducedMotion()) {
      items.forEach(settleName);
      gsap.set(images, { opacity: INDEX.thumbRestOpacity });
      return;
    }

    const [first, ...rest] = items;
    gsap.set(first, { opacity: 0, y: INDEX.firstRiseY });
    rest.forEach((el, k) => gsap.set(el, { opacity: 0, y: -INDEX.unfoldPerRow * (k + 1) }));
    gsap.set(images, { opacity: 0 });

    const tl = gsap.timeline({
      onStart: () => items.forEach((el) => (el.style.willChange = "transform, opacity")),
      onComplete: () => items.forEach(settleName),
    });

    tl.to(first, { opacity: 1, duration: INDEX.nameFadeDur, ease: EASE_OUT }, 0).to(
      first,
      { y: 0, duration: INDEX.firstRiseDur, ease: EASE_IN_OUT },
      INDEX.firstRiseDelay
    );

    rest.forEach((el, k) => {
      const at = INDEX.othersStart + k * INDEX.othersStagger;
      tl.to(el, { opacity: 1, duration: INDEX.nameFadeDur, ease: EASE_OUT }, at).to(
        el,
        { y: 0, duration: INDEX.othersDur, ease: EASE_OUT },
        at
      );
    });

    images.forEach((el, k) => {
      tl.to(
        el,
        { opacity: INDEX.thumbRestOpacity, duration: INDEX.thumbDur, ease: EASE_OUT },
        INDEX.thumbDelay + k * INDEX.thumbStep
      );
    });

    return () => {
      tl.kill();
      items.forEach((el) => {
        el.style.willChange = "";
      });
    };
  }, []);

  // Hover. The hovered row's thumb scales up and goes to full opacity; the
  // others shift (transform only, never layout) to make room. Leaving scales
  // back, then dims. One timeline per change: the previous one is killed and
  // the new tweens pick up from whatever value it had reached.
  const lastActive = useRef<number | null>(null);
  useEffect(() => {
    // Nothing hovered yet (the mount run, or a strict-mode re-run): the
    // entrance owns the thumbs and a rest-state tween must not fight it.
    if (activeIndex === lastActive.current) return;
    lastActive.current = activeIndex;
    const boxes = boxRefs.current;
    const images = imageRefs.current;
    const t = shouldReduceMotion ? 0 : 1;
    const active = activeIndex !== null ? collections[activeIndex] : null;
    const shiftY = active?.isVertical ? INDEX.shiftYVertical : INDEX.shiftYHorizontal;
    const shiftX = active?.isVertical ? INDEX.shiftXVertical : INDEX.shiftXHorizontal;

    const setWillChange = (value: string) =>
      boxes.forEach((el) => {
        if (el) el.style.willChange = value;
      });
    const tl = gsap.timeline({
      onStart: () => setWillChange("transform"),
      onComplete: () => setWillChange(""),
    });

    collections.forEach((c, i) => {
      const box = boxes[i];
      const image = images[i];
      if (!box || !image) return;

      const isActive = activeIndex === i;
      const scale = isActive
        ? c.isVertical
          ? INDEX.hoverScaleVertical
          : INDEX.hoverScaleHorizontal
        : 1;
      const y = activeIndex === null || isActive ? 0 : i < activeIndex ? -shiftY : shiftY;
      const x = activeIndex === null ? 0 : shiftX;

      tl.to(
        box,
        { scale, x, y, duration: INDEX.hoverDur * t, ease: EASE_OUT, overwrite: "auto" },
        0
      );
      tl.to(
        image,
        isActive
          ? { opacity: 1, duration: INDEX.hoverFadeDur * t, ease: "none", overwrite: "auto" }
          : {
              opacity: INDEX.thumbRestOpacity,
              duration: INDEX.leaveFadeDur * t,
              delay: INDEX.leaveFadeDelay * t,
              ease: GSAP_EASE,
              overwrite: "auto",
            },
        0
      );
    });

    return () => {
      tl.kill();
      setWillChange("");
    };
  }, [activeIndex, shouldReduceMotion]);

  return (
    <div className="flex w-full flex-1 items-center justify-center">
      <div className="relative">
        <ul className="flex w-[172px] flex-col items-center gap-8" role="list">
          {collections.map((c, i) => (
            <li
              key={c.slug}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="reveal flex justify-center"
            >
              <PillButton
                href={`/collections/${c.slug}`}
                className={`!duration-[120ms] !ease-[cubic-bezier(0.5,0,0.5,1)] ${
                  activeIndex === i ? "!bg-surface" : ""
                }`}
                onMouseEnter={() => {
                  setActiveIndex(i);
                  warm(c.slug);
                }}
                onTouchStart={() => warm(c.slug)}
                onClick={() => warm(c.slug)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => {
                  setActiveIndex(i);
                  warm(c.slug);
                }}
                onBlur={() => setActiveIndex(null)}
              >
                {c.name}
              </PillButton>
            </li>
          ))}
        </ul>

        {/*
          Previews sit to the right of the name list; the list above is what
          gets horizontally centred on the page. Each thumb's `reveal` class
          keeps it hidden until its fade-in (and is forced open for no-JS and
          reduced motion, like every other reveal on the site).
        */}
        <div className="absolute left-full top-1/2 ml-[50px] hidden -translate-y-1/2 md:block">
          <div
            aria-hidden="true"
            className="flex flex-col items-center"
            style={{
              width: 36,
              height: restTotalHeight,
              justifyContent: "center",
              gap: THUMB_GAP,
            }}
          >
            {collections.map((c, i) => {
              const dims = restDims(c.cover.aspectRatio);
              return (
                <div
                  key={c.slug}
                  ref={(el) => {
                    boxRefs.current[i] = el;
                  }}
                  style={{ width: dims.w, height: dims.h, flexShrink: 0 }}
                >
                  <div
                    ref={(el) => {
                      imageRefs.current[i] = el;
                    }}
                    className="reveal relative h-full w-full"
                  >
                    <Image
                      loader={imageLoader}
                      src={`/${c.cover.src}`}
                      alt=""
                      fill
                      // Sized for the hovered scale (up to ~92px wide), so the
                      // grown thumb is a real rendition rather than an upscale.
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
