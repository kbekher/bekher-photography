"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useIntroController, useIntroPhase } from "./IntroContext";
import { EASE_OUT, EASE_SOFT, INTRO } from "./introTimings";

const NAV_LABELS = ["Overview", "Index", "About"];

const WORDMARK = "Kristina Bekher";
const CHARS = [...WORDMARK];
const SPACE_INDEX = WORDMARK.indexOf(" ");
const K_INDEX = 0;
const B_INDEX = SPACE_INDEX + 1;
const WORD1 = CHARS.map((_, i) => i).filter((i) => i > K_INDEX && i < SPACE_INDEX);
const WORD2 = CHARS.map((_, i) => i).filter((i) => i > B_INDEX);

/** Gap between K, `+` and B in the monogram pose. */
const MONOGRAM_GAP_EM = 0.18;

/**
 * White sheet + wordmark that mirrors the real header. Every glyph is
 * server-rendered at opacity 0, so nothing can paint in the wrong pose; the
 * tweens are added to the intro's one master timeline (see IntroContext).
 */
export default function IntroOverlay() {
  const phase = useIntroPhase();
  const controller = useIntroController();

  const sheetRef = useRef<HTMLDivElement>(null);
  const travelRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLSpanElement>(null);
  const plusRef = useRef<HTMLSpanElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (!controller) return;

    const pick = (indices: number[]) =>
      indices.map((i) => charRefs.current[i]).filter((el): el is HTMLSpanElement => !!el);

    const hideAll = () => {
      const glyphs = charRefs.current.filter((el): el is HTMLSpanElement => !!el);
      const fade = [...glyphs, plusRef.current, navRef.current].filter(Boolean);
      const move = [...glyphs, travelRef.current, navRef.current].filter(Boolean);
      gsap.set(fade, { opacity: 0 });
      gsap.set(move, { clearProps: "transform" });
      if (sheetRef.current) {
        gsap.set(sheetRef.current, { opacity: 1, clearProps: "pointerEvents" });
      }
    };

    return controller.register("overlay", {
      prepare() {
        const container = containerRef.current;
        const travel = travelRef.current;
        const plus = plusRef.current;
        const kEl = charRefs.current[K_INDEX];
        const bEl = charRefs.current[B_INDEX];
        if (!container || !travel || !plus || !kEl || !bEl) return;

        hideAll();

        // Reads.
        const fontSize = parseFloat(getComputedStyle(container).fontSize) || 16;
        const gap = fontSize * MONOGRAM_GAP_EM;
        const W = container.offsetWidth;
        const kW = kEl.offsetWidth;
        const bW = bEl.offsetWidth;
        const plusW = plus.offsetWidth;
        const monoStart = (W - (kW + gap + plusW + gap + bW)) / 2;
        const rect = travel.getBoundingClientRect();
        const centreOffset = window.innerHeight / 2 - (rect.top + rect.height / 2);

        // Writes.
        plus.style.left = `${monoStart + kW + gap}px`;
        gsap.set(kEl, { x: monoStart - kEl.offsetLeft, force3D: true });
        gsap.set(bEl, {
          x: monoStart + kW + gap + plusW + gap - bEl.offsetLeft,
          force3D: true,
        });
        gsap.set(travel, { y: centreOffset, force3D: true });
        gsap.set(navRef.current, { y: INTRO.navOffsetPx, force3D: true });
      },

      add(tl) {
        const kEl = charRefs.current[K_INDEX];
        const bEl = charRefs.current[B_INDEX];
        if (!kEl || !bEl) return;

        tl.to(
          [kEl, bEl, plusRef.current],
          { opacity: 1, duration: INTRO.monogramInDur, ease: EASE_SOFT },
          INTRO.monogramIn
        );
        tl.to(
          plusRef.current,
          { opacity: 0, duration: INTRO.plusOutDur, ease: EASE_SOFT },
          INTRO.plusOut
        );
        tl.to(
          [kEl, bEl],
          { x: 0, duration: INTRO.spreadDur, ease: EASE_SOFT },
          INTRO.spread
        );

        const type = (els: HTMLElement[], start: number, step: number) =>
          els.forEach((el, i) =>
            tl.to(
              el,
              { opacity: 1, duration: INTRO.glyphFade, ease: EASE_SOFT },
              start + i * step
            )
          );
        type(pick(WORD1), INTRO.word1Start, INTRO.word1Step);
        type(pick(WORD2), INTRO.word2Start, INTRO.word2Step);

        tl.to(
          travelRef.current,
          { y: 0, duration: INTRO.travelDur, ease: EASE_SOFT, force3D: true },
          INTRO.travel
        );
        tl.to(
          navRef.current,
          { opacity: 1, y: 0, duration: INTRO.navDur, ease: EASE_OUT, force3D: true },
          INTRO.nav
        );

        // Cover fades in underneath while the sheet dissolves; never block input.
        tl.set(sheetRef.current, { pointerEvents: "none" }, INTRO.sheetOut);
        tl.to(
          sheetRef.current,
          { opacity: 0, duration: INTRO.sheetOutDur, ease: "none" },
          INTRO.sheetOut
        );
      },

      revert: hideAll,
    });
  }, [controller]);

  if (phase === "done") return null;

  return (
    <div
      ref={sheetRef}
      aria-hidden="true"
      className="intro-overlay fixed inset-0 z-[100] bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center px-[40px]">
        <div className="flex w-full flex-col items-center pt-24">
          <div ref={travelRef} className="relative">
            <span ref={containerRef} className="relative inline-block whitespace-nowrap">
              {CHARS.map((ch, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    charRefs.current[i] = el;
                  }}
                  className="inline-block"
                  style={{ opacity: 0 }}
                >
                  {ch === " " ? "\u00a0" : ch}
                </span>
              ))}
              <span
                ref={plusRef}
                className="absolute top-1/2 -translate-y-1/2"
                style={{ opacity: 0 }}
              >
                +
              </span>
            </span>
          </div>

          <div
            ref={navRef}
            className="mt-24 flex items-center justify-center gap-8"
            style={{ opacity: 0 }}
          >
            {NAV_LABELS.map((label) => (
              <span
                key={label}
                className="inline-flex h-[31px] items-center justify-center rounded-pill px-8 py-[6px] text-center"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
