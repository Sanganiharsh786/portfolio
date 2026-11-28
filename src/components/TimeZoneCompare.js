"use client";

import { site } from "@/data/config";
import useLocalTime, { pad, zonedParts } from "./useLocalTime";

const { start, end } = site.workingHours;

function describeGap(minutes) {
  if (minutes === 0) return "Same time zone as you";
  const abs = Math.abs(minutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  const span = [h && `${h}h`, m && `${m}m`].filter(Boolean).join(" ");
  return minutes > 0 ? `You're ${span} behind me` : `You're ${span} ahead of me`;
}

/**
 * "My time vs your time" strip under the clock — answers the first question
 * a remote client has: when will this person actually be around?
 */
export default function TimeZoneCompare() {
  const now = useLocalTime();

  const mine = now ? zonedParts(now) : null;
  const atDesk = mine ? mine.h >= start && mine.h < end : null;
  const visitor = now ? new Date(now) : null;
  const gap = visitor ? site.timeZone.offsetMinutes + visitor.getTimezoneOffset() : null;

  return (
    <div className="w-full space-y-3">
      <dl className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-ink-700/70 bg-ink-900/70 px-4 py-3 backdrop-blur">
          <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-neutral-500">
            {site.timeZone.city}
          </dt>
          <dd className="mt-1 font-mono text-xl font-semibold tabular-nums text-white sm:text-2xl">
            {mine ? `${pad(mine.h)}:${pad(mine.m)}:${pad(mine.s)}` : "--:--:--"}
          </dd>
        </div>
        <div className="rounded-2xl border border-ink-700/70 bg-ink-900/70 px-4 py-3 backdrop-blur">
          <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-neutral-500">
            Your time
          </dt>
          <dd className="mt-1 font-mono text-xl font-semibold tabular-nums text-white sm:text-2xl">
            {visitor
              ? `${pad(visitor.getHours())}:${pad(visitor.getMinutes())}:${pad(visitor.getSeconds())}`
              : "--:--:--"}
          </dd>
        </div>
      </dl>

      <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[13px] text-neutral-400">
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          {atDesk && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          )}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              atDesk === null ? "bg-ink-600" : atDesk ? "bg-emerald-400" : "bg-amber-400"
            }`}
          />
        </span>
        {atDesk === null
          ? "Checking the clock…"
          : atDesk
            ? "Likely at my desk right now"
            : `Off for the day — back from ${pad(start)}:00 ${site.timeZone.label}`}
        {gap !== null && (
          <>
            <span aria-hidden="true" className="text-neutral-600">·</span>
            {describeGap(gap)}
          </>
        )}
      </p>
    </div>
  );
}
