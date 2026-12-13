/**
 * Single source of truth for motion timing. The intro and deal-out numbers are
 * read off the Figma motion reference (seconds, positions on one master
 * timeline); the shared scale at the bottom is in ms and used by other pages.
 */

// --- Easing ---------------------------------------------------------------

/** CSS cubic-bezier as a GSAP-compatible ease function (Newton + bisection). */
export function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = sx(t) - x;
      if (Math.abs(err) < 1e-5) return sy(t);
      const d = dx(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    let lo = 0;
    let hi = 1;
    t = x;
    for (let i = 0; i < 24; i++) {
      const v = sx(t);
      if (Math.abs(v - x) < 1e-5) break;
      if (x > v) lo = t;
      else hi = t;
      t = (hi + lo) / 2;
    }
    return sy(t);
  };
}

/** Figma curves, by role. */
export const EASE_SOFT = bezier(0.25, 0.1, 0.25, 1); // glyphs, wordmark travel
export const EASE_OUT = bezier(0.22, 1, 0.36, 1); // arrivals, card flights
export const EASE_IN_OUT = bezier(0.65, 0, 0.35, 1); // cover flight
export const EASE_STANDARD = bezier(0.5, 0, 0.5, 1); // fades out, hover pills

/** CSS spelling of the soft curve, for Reveal's CSS animation. */
export const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";
export const GSAP_EASE = "power2.out";

// --- First-load intro + home deal-out (seconds on the master timeline) ----

export const INTRO = {
  /** K, B and `+` fade in. */
  monogramIn: 0.2,
  monogramInDur: 0.2,
  /** `+` fades out. */
  plusOut: 1.28,
  plusOutDur: 0.18,
  /** K / B slide to their natural positions. */
  spread: 1.4,
  spreadDur: 0.46,
  /** Remaining glyphs fade in, per word (start, per-glyph step). */
  word1Start: 1.68,
  word1Step: 0.0633,
  word2Start: 1.68,
  word2Step: 0.0925,
  glyphFade: 0.12,
  /** Wordmark travels up to the header. The asset hold may only sit here. */
  travel: 2.38,
  travelDur: 0.5,
  /** Nav echo fades in and drops into place. */
  nav: 2.88,
  navDur: 0.5,
  navOffsetPx: -3.881,
  /** White sheet dissolves as the cover fades in at centre. */
  sheetOut: 3.28,
  sheetOutDur: 0.2,
} as const;

/** Card deal timings, in seconds on whichever timeline they are added to. */
export interface DealTimes {
  coverIn: number;
  coverInDur: number;
  coverFly: number;
  coverFlyDur: number;
  start: number;
  stagger: number;
  dur: number;
  fadeDur: number;
}

const DEAL_COMMON = { coverInDur: 0.5, stagger: 0.035, fadeDur: 0.3 } as const;

export const HOME_DEAL: DealTimes = {
  ...DEAL_COMMON,
  coverIn: 3.28,
  coverFly: 4.08,
  coverFlyDur: 0.9,
  start: 4.11,
  dur: 0.9,
};

/** Collection page: t0 is the title's fade start. */
export const COLLECTION_DEAL: DealTimes = {
  ...DEAL_COMMON,
  coverIn: 0.3,
  coverFly: 0.8,
  coverFlyDur: 0.85,
  start: 0.83,
  dur: 0.85,
};

export const DEAL_FROM_SCALE = 0.5;
export const COVER_FROM_SCALE = 0.9;
export const MAX_DEAL_TILES = 24;
/** Always deal at least this many leading tiles, even if they measure just
 *  below the fold (on phones the 5th/6th tile is often right at the edge and
 *  would otherwise appear in place without animating). */
export const MIN_DEAL_TILES = 6;

/** Collection text beats: rise 5.8px over 0.5s, description 0.2s behind. */
export const COLLECTION_TEXT = { dur: 0.5, rise: 5.822, descDelay: 0.2 } as const;
/** Collection buttons fade in once the deal is well under way (t0-relative). */
export const COLLECTION_BUTTONS_AT = 1.7;

// --- Lightbox (seconds, t0 = the click that opens it) ----------------------
// Read off the Figma motion reference (open 6.68, switch 8.78, close 10.68).

export const LIGHTBOX = {
  /** Backdrop fade-in; stands in for the grid tiles fading out (EASE_OUT). */
  backdropDur: 0.4,
  /** Hero grows out of the clicked tile: scale + translate (EASE_IN_OUT). */
  heroDelay: 0.05,
  heroDur: 0.8,
  /** Caption fades in and rises (EASE_OUT). */
  captionDelay: 0.7,
  captionDur: 0.4,
  captionRise: 4.851,
  /** Close pill, arrows and counter fade in (EASE_OUT). */
  controlsDelay: 0.79,
  controlsDur: 0.41,
  /** Thumbnail strip fades in and rises (EASE_OUT). */
  stripDelay: 0.9,
  stripDur: 0.39,
  stripRise: 9.703,
  /** Photo switch: outgoing slides one way, incoming arrives from the other. */
  switchDur: 0.4,
  switchShift: 29.108,
  /** Counter crossfade: old label out, new label in 0.1s behind (EASE_STANDARD). */
  counterOutDur: 0.2,
  counterInDelay: 0.1,
  counterInDur: 0.2,
  /** Strip thumb dim / undim on switch (EASE_SOFT), to this resting opacity. */
  thumbDur: 0.4,
  thumbRestOpacity: 0.2,
  /** Close: hero, chrome and backdrop all fade out (EASE_STANDARD). */
  closeDur: 0.4,
} as const;

// --- Index page (/collections; seconds, t0 = page mount) --------------------

/** CSS spellings of the curves above, for Reveal's CSS animation. */
export const CSS_EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
export const CSS_EASE_STANDARD = "cubic-bezier(0.5, 0, 0.5, 1)";

// --- Waits (the only things that can stretch the intro) -------------------

/** Cap on waiting for Switzer before t=0 (only the white sheet is visible). */
export const FONT_WAIT_CAP_MS = 1500;
/** Cap, measured from t=0, on the first-row asset wait; it holds only at INTRO.travel. */
export const ASSET_WAIT_CAP_MS = 3500;
/** Cap on waiting for the collection cover image before it is revealed. */
export const COVER_WAIT_CAP_MS = 1200;
/** Head-script dead-man's switch: must exceed fonts + timeline + hold caps. */
export const INTRO_DEADMAN_MS = 12000;

// --- Shared scale for the rest of the site (ms) ---------------------------

/** Something getting out of the way. */
export const SNAP_MS = 150;
/** A pure opacity change on something that does not move. */
export const FADE_MS = 260;
/** A short move. */
export const FLIGHT_MS = 300;
/** Something arriving and staying. */
export const ARRIVE_MS = 420;
/** A beat of stillness. */
export const HOLD_MS = 440;
/** A lone element crossing the viewport into its slot. */
export const LONG_MOVE_MS = 700;
/** Sibling text beats. */
export const STAGGER_TEXT_MS = 120;
/** How far a `Reveal` rises into place. */
export const RISE_PX = 12;
