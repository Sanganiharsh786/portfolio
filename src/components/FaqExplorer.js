"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "./Icons";

// ~230 words per minute, rounded up — a little generous on purpose.
const readSeconds = (text) => Math.max(3, Math.ceil(text.trim().split(/\s+/).length / 3.8));

function ReadRing({ seconds, size = 52 }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="20" cy="20" r="17" fill="none" strokeWidth="2.5" className="stroke-ink-700" />
        <circle
          cx="20"
          cy="20"
          r="17"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="1"
          className="faq-ring stroke-accent"
          style={{ "--read": `${seconds}s` }}
        />
      </svg>
      <span className="font-mono text-xs font-semibold text-white">{seconds}s</span>
    </span>
  );
}

/**
 * Question list on the left, the open answer in a sticky panel on the right
 * with a ring that fills over its reading time. Below lg the answer opens
 * inline under its question, accordion-style.
 */
export default function FaqExplorer({ items }) {
  const [active, setActive] = useState(0);
  const times = items.map((item) => readSeconds(item.a));
  const total = times.reduce((a, b) => a + b, 0);
  const current = items[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
      <div>
        <span className="eyebrow">FAQ</span>
        <h2 className="h-section">Questions clients usually ask</h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-neutral-400 sm:text-base">
          What working together looks like, before you reach out. All {items.length} answers
          take about {total} seconds to read.
        </p>

        <ul className="mt-9 border-t border-ink-700/60">
          {items.map((item, i) => {
            const open = i === active;
            return (
              <li key={item.q} className="border-b border-ink-700/60">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={open}
                  aria-controls={`faq-answer-${i} faq-panel`}
                  className={`group relative flex w-full items-center justify-between gap-4 py-4 pl-4 pr-1 text-left text-[15px] font-medium transition-colors duration-300 sm:py-5 ${
                    open ? "text-white" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-3 left-0 w-0.5 rounded-full bg-accent transition-transform duration-500 ease-out ${
                      open ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <span className="flex items-baseline gap-3">
                    <span className={`font-mono text-[11px] ${open ? "text-accent" : "text-neutral-600"}`}>
                      0{i + 1}
                    </span>
                    {item.q}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-neutral-500">{times[i]}s</span>
                </button>

                {/* Inline answer for small screens */}
                <div
                  id={`faq-answer-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out lg:hidden ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pl-4 pr-2 text-[15px] leading-relaxed text-neutral-400">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Answer panel — large screens */}
      <div className="hidden lg:block">
        <div
          id="faq-panel"
          aria-live="polite"
          className="time-panel sticky top-28 overflow-hidden rounded-3xl border border-ink-700/70 p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_bottom_right,black,transparent_70%)]"
          />
          <div key={active} className="relative animate-fade-up">
            <div className="flex items-center justify-between">
              <ReadRing seconds={times[active]} />
              <span className="font-mono text-xs text-neutral-500">
                {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-8 text-2xl font-semibold leading-snug tracking-tight text-white">
              {current.q}
            </h3>
            <p className="mt-5 text-base leading-relaxed text-neutral-300">{current.a}</p>
          </div>

          <div className="relative mt-10 flex items-center justify-between gap-4 border-t border-ink-700/60 pt-6">
            <Link href="/#contact" className="nudge inline-flex items-center gap-2 text-sm font-medium text-accent">
              Still curious? Ask me directly <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setActive((active + 1) % items.length)}
              className="btn-outline min-h-10 px-4 py-2 text-xs"
            >
              Next question
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
