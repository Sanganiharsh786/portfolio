"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/config";
import { zonedParts } from "./useLocalTime";

const C = 200; // centre of the 400×400 viewBox
const FACE_R = 158;
const NUMBER_R = 128;

const polar = (r, deg) => {
  const rad = (deg * Math.PI) / 180;
  // Rounded so server (Node) and browser trig agree to the digit — otherwise
  // the last float digit differs and React reports a hydration mismatch.
  const round = (n) => Math.round(n * 1000) / 1000;
  return [round(C + r * Math.sin(rad)), round(C - r * Math.cos(rad))];
};

const TICKS = Array.from({ length: 60 }, (_, i) => {
  const major = i % 5 === 0;
  const [x1, y1] = polar(major ? 170 : 173, i * 6);
  const [x2, y2] = polar(184, i * 6);
  return { i, major, x1, y1, x2, y2 };
});

const NUMBERS = Array.from({ length: 12 }, (_, i) => {
  const n = i + 1;
  const [x, y] = polar(NUMBER_R, n * 30);
  return { n, x, y };
});

/**
 * Live analog clock in the site owner's time zone. Hands are driven straight
 * from requestAnimationFrame through refs (no React re-render per frame), and
 * only while the clock is on screen. Reduced motion steps once per second.
 */
export default function TimeClock({ className = "" }) {
  const rootRef = useRef(null);
  const hourRef = useRef(null);
  const minuteRef = useRef(null);
  const secondRef = useRef(null);
  const arcRef = useRef(null);
  const dotRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const paint = () => {
      const { h, m, s, ms } = zonedParts();
      const sec = reduced ? s : s + ms / 1000;
      const min = m + sec / 60;
      const hr = (h % 12) + min / 60;
      const progress = sec / 60;

      hourRef.current?.setAttribute("transform", `rotate(${hr * 30} ${C} ${C})`);
      minuteRef.current?.setAttribute("transform", `rotate(${min * 6} ${C} ${C})`);
      secondRef.current?.setAttribute("transform", `rotate(${sec * 6} ${C} ${C})`);
      arcRef.current?.setAttribute("stroke-dashoffset", String(1 - progress));
      const [x, y] = polar(FACE_R, progress * 360);
      dotRef.current?.setAttribute("cx", x.toFixed(2));
      dotRef.current?.setAttribute("cy", y.toFixed(2));
    };

    paint();
    setReady(true);

    let frame = null;
    let timer = null;
    const loop = () => {
      paint();
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (frame || timer) return;
      if (reduced) timer = setInterval(paint, 1000);
      else frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
      frame = timer = null;
    };

    const observer = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? start() : stop()
    );
    observer.observe(rootRef.current);

    return () => {
      observer.disconnect();
      stop();
    };
  }, []);

  return (
    <div ref={rootRef} className={`relative aspect-square ${className}`}>
      {/* Soft halo behind the dial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12%] rounded-full bg-accent/20 blur-[70px]"
      />

      <svg
        viewBox="0 0 400 400"
        className="relative h-full w-full overflow-visible"
        role="img"
        aria-label={`Analog clock showing the current time in ${site.timeZone.city} (${site.timeZone.label})`}
      >
        <defs>
          <radialGradient id="clock-face" cx="50%" cy="38%" r="70%">
            <stop offset="0%" style={{ stopColor: "rgb(var(--ink-800))" }} />
            <stop offset="100%" style={{ stopColor: "rgb(var(--ink-950))" }} />
          </radialGradient>
        </defs>

        {/* Tick ring */}
        <g aria-hidden="true">
          {TICKS.map(({ i, major, x1, y1, x2, y2 }) => (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              strokeLinecap="round"
              strokeWidth={major ? 2.4 : 1.2}
              className={major ? "stroke-accent/70" : "stroke-ink-600"}
            />
          ))}
          {/* 12 o'clock marker */}
          <path d={`M ${C - 7} 4 L ${C + 7} 4 L ${C} 14 Z`} className="fill-accent" />
        </g>

        {/* Face */}
        <circle cx={C} cy={C} r={FACE_R} fill="url(#clock-face)" className="stroke-ink-700" strokeWidth="1" />
        <circle cx={C} cy={C} r="104" fill="none" className="stroke-ink-700/60" strokeDasharray="2 6" />
        <circle cx={C} cy={C} r="56" fill="none" className="stroke-ink-700/50" />

        {/* Numerals */}
        <g aria-hidden="true" className="fill-current text-neutral-400" fontSize="15" fontFamily="var(--font-mono)">
          {NUMBERS.map(({ n, x, y }) => (
            <text key={n} x={x} y={y} textAnchor="middle" dominantBaseline="central">
              {n}
            </text>
          ))}
        </g>

        {/* Seconds progress arc + leading dot */}
        <g
          aria-hidden="true"
          className={`transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
          style={{ filter: "drop-shadow(0 0 6px rgb(var(--accent) / 0.55))" }}
        >
          <circle
            ref={arcRef}
            cx={C}
            cy={C}
            r={FACE_R}
            fill="none"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            strokeWidth="3"
            strokeLinecap="round"
            className="stroke-accent"
            transform={`rotate(-90 ${C} ${C})`}
          />
          <circle ref={dotRef} cx={C} cy={C - FACE_R} r="5" className="fill-accent" />
        </g>

        {/* Monogram + place */}
        <g aria-hidden="true">
          <text
            x={C}
            y={C + 60}
            textAnchor="middle"
            fontSize="22"
            fontWeight="700"
            letterSpacing="1"
            className="fill-current text-white"
          >
            H<tspan className="fill-accent">S</tspan>
          </text>
          <text
            x={C}
            y={C + 82}
            textAnchor="middle"
            fontSize="10.5"
            letterSpacing="1.5"
            fontFamily="var(--font-mono)"
            className="fill-current text-neutral-500"
          >
            {site.timeZone.city.toUpperCase()} · {site.timeZone.label}
          </text>
        </g>

        {/* Hands */}
        <g
          aria-hidden="true"
          className={`transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <line ref={hourRef} x1={C} y1={C + 12} x2={C} y2={C - 76} strokeWidth="7" strokeLinecap="round" className="stroke-current text-white" />
          <line ref={minuteRef} x1={C} y1={C + 14} x2={C} y2={C - 118} strokeWidth="4.5" strokeLinecap="round" className="stroke-current text-white" />
          <g ref={secondRef}>
            <line x1={C} y1={C + 26} x2={C} y2={C - 140} strokeWidth="1.6" strokeLinecap="round" className="stroke-accent" />
            <circle cx={C} cy={C - 112} r="3.5" className="fill-accent" />
          </g>
          <circle cx={C} cy={C} r="8" className="fill-ink-950 stroke-accent" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}
