import type { CSSProperties } from "react";
import blurData from "@/blurData";

/** Background style for a photo's blurred placeholder, or undefined if it has none. */
export function blurStyle(src: string): CSSProperties | undefined {
  const b64 = blurData[src];
  if (!b64) return undefined;
  return {
    backgroundImage: `url(data:image/webp;base64,${b64})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };
}
