"use client";

import { useEffect } from "react";
import Lenis from "lenis";

let instance = null;

/** The live Lenis instance, or null when smooth scrolling is off. */
export const getLenis = () => instance;

/**
 * Inertia scrolling for wheel/trackpad. Touch keeps native scrolling, and
 * reduced-motion visitors get the browser default untouched.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.95,
    });
    instance = lenis;

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    // Same-page hash links ("/#work") glide instead of jumping. Runs in the
    // capture phase so it wins over Next's <Link> handler, which would
    // otherwise snap straight to the target.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.("a[href*='#']");
      if (!link || link.target === "_blank") return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;

      const id = decodeURIComponent(url.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      e.stopPropagation();
      // Let any onClick (e.g. closing the mobile menu) still run.
      link.dispatchEvent(new CustomEvent("smooth-nav", { bubbles: true }));
      if (id === "home") {
        lenis.scrollTo(0, { force: true });
      } else {
        // Lenis honours the section's scroll-margin-top (clears the fixed
        // header). Content above the target (the globe, images) can still be
        // growing mid-glide, so re-aim once on arrival if it has moved.
        const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
        lenis.scrollTo(target, {
          force: true,
          onComplete: () => {
            const drift = target.getBoundingClientRect().top - margin;
            if (Math.abs(drift) > 2) lenis.scrollTo(target, { duration: 0.6, force: true });
          },
        });
      }
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      cancelAnimationFrame(frame);
      lenis.destroy();
      instance = null;
    };
  }, []);

  return null;
}
