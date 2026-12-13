"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { whenFontsReady } from "./fontsReady";
import { markIntroPlayed } from "./introSession";
import { ASSET_WAIT_CAP_MS, INTRO } from "./introTimings";

/** idle (SSR / pre-decision) -> playing -> done. */
export type IntroPhase = "idle" | "playing" | "done";

/** A piece of the intro that contributes to the one master timeline. */
export interface IntroPart {
  /** Measure, then pose the start state. Called once, right before t=0. */
  prepare(): void;
  /** Add this part's tweens to the master timeline. */
  add(tl: gsap.core.Timeline): void;
  /** Undo everything prepare() did. */
  revert(): void;
}

export type IntroPartKind = "overlay" | "grid";

export interface IntroController {
  register(kind: IntroPartKind, part: IntroPart): () => void;
  parts(): IntroPart[];
  /** Resolves when the grid part has registered (or after capMs). */
  whenGrid(capMs: number): Promise<void>;
}

function createController(): IntroController {
  const parts = new Map<IntroPartKind, IntroPart>();
  let wake: (() => void) | null = null;
  return {
    register(kind, part) {
      parts.set(kind, part);
      if (kind === "grid") wake?.();
      return () => {
        if (parts.get(kind) === part) parts.delete(kind);
      };
    },
    parts: () => Array.from(parts.values()),
    whenGrid(capMs) {
      if (parts.has("grid")) return Promise.resolve();
      return new Promise<void>((resolve) => {
        const t = window.setTimeout(resolve, capMs);
        wake = () => {
          window.clearTimeout(t);
          resolve();
        };
      });
    },
  };
}

interface IntroContextValue {
  phase: IntroPhase;
  controller: IntroController;
}

const IntroContext = createContext<IntroContextValue | null>(null);

export function useIntroController(): IntroController | null {
  return useContext(IntroContext)?.controller ?? null;
}

export function useIntroPhase(): IntroPhase {
  return useContext(IntroContext)?.phase ?? "idle";
}

// Module scope on purpose: survives IntroProvider remounts within one JS
// realm, exactly as long as the head script's stale `data-intro` can.
let burnedThisPageLoad = false;

/** Resolves once the first-row images have settled; never rejects. */
function firstRowLoaded(): Promise<void> {
  const images = Array.from(
    document.querySelectorAll<HTMLImageElement>("[data-index] img")
  ).slice(0, 4);
  const pending = images.filter((img) => !img.complete);
  if (pending.length === 0) return Promise.resolve();
  return new Promise<void>((resolve) => {
    let left = pending.length;
    const one = () => {
      if (--left <= 0) resolve();
    };
    for (const img of pending) {
      img.addEventListener("load", one, { once: true });
      img.addEventListener("error", one, { once: true });
    }
  });
}

/**
 * Runs the first-load intro as ONE fixed-tempo GSAP timeline. The only thing
 * that can stretch it is a hold at INTRO.travel (finished centred wordmark)
 * while the first row of photos loads, capped at ASSET_WAIT_CAP_MS from t=0.
 * Fonts are awaited before t=0, while only the white sheet is visible.
 *
 * `phase` is "idle" on server and first client render so hydration matches;
 * the play/skip decision is the head script's `data-intro` attribute.
 */
export default function IntroProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<IntroPhase>("idle");
  const controllerRef = useRef<IntroController | null>(null);
  if (!controllerRef.current) controllerRef.current = createController();
  const controller = controllerRef.current;

  useEffect(() => {
    const root = document.documentElement;

    if (burnedThisPageLoad) {
      root.removeAttribute("data-intro");
      setPhase("done");
      return;
    }

    if (root.dataset.intro !== "play") {
      // A `?photo=` deep link must not burn the session's one intro.
      if (!new URLSearchParams(window.location.search).has("photo")) {
        markIntroPlayed();
        burnedThisPageLoad = true;
      }
      setPhase("done");
      return;
    }

    let cancelled = false;
    let master: gsap.core.Timeline | null = null;

    (async () => {
      await whenFontsReady();
      await controller.whenGrid(800);
      if (cancelled) return;

      markIntroPlayed();
      burnedThisPageLoad = true;
      setPhase("playing");

      const startedAt = performance.now();
      let assetsDone = false;
      const assets = Promise.race([
        firstRowLoaded(),
        new Promise<void>((r) => window.setTimeout(r, ASSET_WAIT_CAP_MS)),
      ]).then(() => {
        assetsDone = true;
      });

      const tl = gsap.timeline({ paused: true });
      master = tl;
      const parts = controller.parts();
      parts.forEach((p) => p.prepare());
      parts.forEach((p) => p.add(tl));

      // The single hold point: tempo never changes, playback just pauses here.
      tl.call(
        () => {
          if (assetsDone) return;
          tl.pause();
          const remaining = Math.max(0, ASSET_WAIT_CAP_MS - (performance.now() - startedAt));
          Promise.race([
            assets,
            new Promise<void>((r) => window.setTimeout(r, remaining)),
          ]).then(() => {
            if (!cancelled) tl.play();
          });
        },
        [],
        INTRO.travel
      );

      // Sheet is gone: drop the gate and unmount the overlay.
      tl.call(
        () => {
          root.removeAttribute("data-intro");
          setPhase("done");
        },
        [],
        INTRO.sheetOut + INTRO.sheetOutDur
      );

      tl.play(0);
    })();

    return () => {
      cancelled = true;
      master?.kill();
      controller.parts().forEach((p) => p.revert());
    };
  }, [controller]);

  return (
    <IntroContext.Provider value={{ phase, controller }}>{children}</IntroContext.Provider>
  );
}
