"use client";

import PhotoGrid from "@/components/PhotoGrid";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import LightboxProvider from "@/components/lightbox/LightboxProvider";
import { useCollectionDealOut } from "@/components/collection/useCollectionDealOut";
import {
  ARRIVE_MS,
  COLLECTION_TEXT,
  CSS_EASE_OUT,
  RISE_PX,
} from "@/components/intro/introTimings";
import type { Gallery } from "@/data";
import styles from "@/components/collection/GridReveal.module.css";

export interface CollectionContentProps {
  gallery: Gallery;
  /** Index link shown between prev/next on mobile (`/collections`). */
  backHref: string;
  /** `/collections/<prevSlug>` — the previous collection in `keptCollectionSlugs`. */
  prevHref: string;
  /** `/collections/<nextSlug>` — the next collection in `keptCollectionSlugs`. */
  nextHref: string;
}

const NAME_Y = COLLECTION_TEXT.rise;
const BUTTONS_DURATION = ARRIVE_MS / 1000;
const BUTTONS_Y = RISE_PX;

/**
 * Collection detail: name, description, photo grid, prev/next pair. Text and
 * the grid deal-out follow the Figma timing (see introTimings COLLECTION_*);
 * the grid is dealt imperatively by useCollectionDealOut, which owns the tiles'
 * inline styles until it clears them. The gated wrapper contains only
 * <PhotoGrid>, never the lightbox overlay `LightboxProvider` renders beside it.
 */
export default function CollectionContent({
  gallery,
  backHref,
  prevHref,
  nextHref,
}: CollectionContentProps) {
  const photos = gallery.photos;

  const { setGridRef, dealDone } = useCollectionDealOut({ enabled: photos.length > 1 });

  return (
    <div className="flex w-full flex-col items-center flex-1">
      <div className="mt-24 flex flex-col items-center gap-8 text-center">
        <Reveal as="h1" className="font-normal" duration={COLLECTION_TEXT.dur} y={NAME_Y} ease={CSS_EASE_OUT}>
          {gallery.name}
        </Reveal>
        <Reveal
          as="p"
          className="max-w-[506px]"
          delay={COLLECTION_TEXT.descDelay}
          duration={COLLECTION_TEXT.dur}
          y={NAME_Y}
          ease={CSS_EASE_OUT}
        >
          {gallery.description}
        </Reveal>
      </div>

      {/*
        <noscript> fallback for GridReveal.module.css's opacity gate: if JS
        never runs, useCollectionDealOut never sets `data-visible`, and
        without this the grid would stay at `opacity: 0` forever. This block
        only ever reaches the DOM when scripting is disabled, so it can never
        fight the JS-driven reveal when JS *is* available.
      */}
      <noscript>
        <style>{`.${styles.gate} { opacity: 1 !important; }`}</style>
      </noscript>

      <LightboxProvider photos={photos}>
        <div ref={setGridRef} className={`mt-48 w-full flex-1 ${styles.gate}`}>
          {/* Two desktop rows / four phone rows — the first screen. See
              OverviewFeed's note on why this is 8 and not 4. */}
          <PhotoGrid photos={photos} priorityCount={8} />
        </div>
      </LightboxProvider>

      <Reveal
        // Full-width with the buttons pushed to the edges on phone — three
        // pills centred with a gap leaves them clustered in the middle of a
        // narrow screen. From `lg` there is room, so it goes back to centred.
        className="mt-auto pt-24 mb-24 flex w-full flex-wrap items-center justify-between gap-8 lg:justify-center lg:gap-[40px]"
        startWhen={dealDone}
        duration={BUTTONS_DURATION}
        y={BUTTONS_Y}
      >
        <PillButton href={prevHref}>View previous</PillButton>
        <PillButton href={backHref} className="lg:hidden">
          Back
        </PillButton>
        <PillButton href={nextHref}>View next</PillButton>
      </Reveal>
    </div>
  );
}
