"use client";

import useLocalTime, { pad, zonedParts } from "./useLocalTime";

/** Digital HH:MM:SS in the site owner's time zone, ticking each second. */
export default function LiveTime({ className = "" }) {
  const now = useLocalTime();
  const t = now ? zonedParts(now) : null;

  return (
    <time className={`tabular-nums ${className}`} suppressHydrationWarning>
      {t ? `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}` : "--:--:--"}
    </time>
  );
}
