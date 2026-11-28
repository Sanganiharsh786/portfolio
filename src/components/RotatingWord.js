"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through `words` with a vertical slide. Screen readers get the first
 * word only (the animated stack is aria-hidden), and reduced-motion visitors
 * see a static first word.
 */
export default function RotatingWord({ words, interval = 2400, className = "" }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  const prev = (index - 1 + words.length) % words.length;

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className={`word-rotator ${className}`}>
        {words.map((word, i) => (
          <span
            key={word}
            data-state={i === index ? "active" : i === prev ? "prev" : "next"}
            className="whitespace-nowrap bg-gradient-to-br from-accent to-accent-soft bg-clip-text pr-[0.04em] text-transparent"
          >
            {word}
          </span>
        ))}
      </span>
    </>
  );
}
