import { FONT_WAIT_CAP_MS } from "./introTimings";

/**
 * Resolves once Switzer can be painted (so the wordmark is measured in the
 * real face), or after FONT_WAIT_CAP_MS. Client-only: before first paint
 * `document.fonts.ready` can resolve for a font not yet requested.
 */
export function whenFontsReady(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();

  let ready: Promise<unknown> | undefined;
  try {
    ready = document.fonts?.ready;
  } catch {
    ready = undefined;
  }
  if (!ready) return Promise.resolve();

  return Promise.race([
    ready.then(() => undefined),
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, FONT_WAIT_CAP_MS);
    }),
  ]);
}
