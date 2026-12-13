import type { ReactNode } from "react";
import Footer from "./Footer";
import Reveal from "./Reveal";
import { CSS_EASE_STANDARD } from "@/components/intro/introTimings";
import SiteHeader from "./SiteHeader";

export interface PageShellProps {
  children: ReactNode;
  /** Passed through to NavBar's trailing slot, e.g. "Back" or "Close". */
  navTrailing?: ReactNode;
  /** Fade the footer in after `delay`/`duration` seconds instead of showing
   *  it with the page (the Index page holds it back behind its list). */
  footerFade?: { delay: number; duration: number };
}

/**
 * Shared page frame: centered content, logotype + navbar header
 * (24px from top, 24px between), page content, footer at the bottom.
 */
export default function PageShell({ children, navTrailing, footerFade }: PageShellProps) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1280px] flex-col items-center px-[40px]">
      <SiteHeader navTrailing={navTrailing} />
      <main className="flex w-full flex-1 flex-col items-center">{children}</main>
      <div className="mt-auto w-full pb-24 pt-24">
        {footerFade ? (
          <Reveal
            delay={footerFade.delay}
            duration={footerFade.duration}
            y={0}
            ease={CSS_EASE_STANDARD}
          >
            <Footer />
          </Reveal>
        ) : (
          <Footer />
        )}
      </div>
    </div>
  );
}
