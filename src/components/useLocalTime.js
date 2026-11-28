"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/config";

const OFFSET_MS = site.timeZone.offsetMinutes * 60_000;

/** Wall-clock parts in the site owner's time zone for a given instant. */
export function zonedParts(now = Date.now()) {
  const d = new Date(now + OFFSET_MS);
  return {
    h: d.getUTCHours(),
    m: d.getUTCMinutes(),
    s: d.getUTCSeconds(),
    ms: d.getUTCMilliseconds(),
  };
}

export const pad = (n) => String(n).padStart(2, "0");

/**
 * Ticks once a second, aligned to the second boundary. Returns null until
 * mounted so the server render never disagrees with the client clock.
 */
export default function useLocalTime() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    let timer;
    const tick = () => {
      const t = Date.now();
      setNow(t);
      timer = setTimeout(tick, 1000 - (t % 1000) + 5);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  return now;
}
