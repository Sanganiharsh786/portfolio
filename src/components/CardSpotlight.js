"use client";

import { useEffect } from "react";

/**
 * One delegated pointer listener for the whole page: whichever `.card` is
 * under a mouse pointer gets `data-spot` plus --spot-x / --spot-y, which the
 * CSS turns into a border glow that follows the cursor. Touch is ignored.
 */
export default function CardSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let current = null;
    let frame = 0;
    let last = null;

    const update = () => {
      frame = 0;
      const e = last;
      const card = e.target instanceof Element ? e.target.closest(".card") : null;
      if (card !== current) {
        if (current) current.dataset.spot = "false";
        current = card;
      }
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
      card.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
      card.dataset.spot = "true";
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => {
      if (current) current.dataset.spot = "false";
      current = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
