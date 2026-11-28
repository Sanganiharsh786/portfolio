"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { navItems, site } from "@/data/config";
import ThemeToggle from "./ThemeToggle";
import { getLenis } from "./SmoothScroll";
import { ArrowRight } from "./Icons";

const sectionIds = navItems.map((item) => item.href.split("#")[1]);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight whichever section is currently under the header. Sections are
  // taller than the viewport, so pick the last one whose top has passed the
  // header line rather than relying on intersection ratios.
  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return;

    let frame = null;
    const measure = () => {
      frame = null;
      const line = 100; // just below the 64px header
      let current = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      // At the very bottom the last section may never cross the line.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
    // Send focus back to the control that opened the panel, or the keyboard
    // user is dropped at the top of the document with no context.
    toggleRef.current?.focus();
  }, []);

  // While the mobile menu is open: lock the page behind it, keep Tab inside
  // the panel, and allow Escape to dismiss.
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeEl = document.activeElement;

      if (e.shiftKey && (activeEl === first || activeEl === toggleRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && activeEl === last) {
        e.preventDefault();
        first.focus();
      }
    };

    // Smooth-scrolled hash links skip React's onClick, so close on their
    // custom event too.
    const panel = panelRef.current;
    const onNav = () => setOpen(false);
    panel?.addEventListener("smooth-nav", onNav);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      getLenis()?.start();
      panel?.removeEventListener("smooth-nav", onNav);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeMenu]);

  // Resizing up to the desktop layout should not leave the menu stuck open.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-ink-700/70 bg-ink-950/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="container-content flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 text-sm text-white"
          aria-label={`${site.name} — home`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 font-mono text-[13px] font-semibold text-accent transition-colors group-hover:bg-accent/20">
            HS
          </span>
          <span className="hidden font-semibold tracking-tight xs:inline">{site.name}</span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => {
            const isActive = active === item.href.split("#")[1];
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-ink-850/80 text-white"
                      : "text-neutral-400 hover:bg-ink-850/50 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3.5 bottom-1 h-px bg-accent transition-all duration-300 ${
                      isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link href="/#contact" className="btn-primary nudge">
            Let&apos;s Talk <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => (open ? closeMenu() : setOpen(true))}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-700 text-neutral-300"
          >
            <span className="flex flex-col gap-1.5" aria-hidden="true">
              <span
                className={`block h-0.5 w-5 bg-current transition-transform duration-200 ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span className={`block h-0.5 w-5 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span
                className={`block h-0.5 w-5 bg-current transition-transform duration-200 ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          data-lenis-prevent
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-ink-700/70 bg-ink-950/95 backdrop-blur-md lg:hidden"
        >
          <ul className="container-content flex flex-col py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            {navItems.map((item, i) => {
              const isActive = active === item.href.split("#")[1];
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3.5 text-[15px] transition-colors ${
                      isActive
                        ? "bg-ink-850 text-accent"
                        : "text-neutral-300 hover:bg-ink-850 hover:text-white"
                    }`}
                  >
                    <span className="font-mono text-[11px] text-neutral-600">
                      0{i + 1}
                    </span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-3">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Let&apos;s Talk <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
