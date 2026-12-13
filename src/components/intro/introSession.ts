const KEY = "kb-intro-played";

/** Burns the session's one intro. Storage errors are non-fatal. */
export function markIntroPlayed(): void {
  try {
    window.sessionStorage.setItem(KEY, "1");
  } catch {
    /* ignore */
  }
}
