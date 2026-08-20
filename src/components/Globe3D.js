"use client";

import { useEffect, useRef, useState } from "react";

export default function Globe3D({ className = "" }) {
  const containerRef = useRef(null);
  const [isLight, setIsLight] = useState(false);
  const [active, setActive] = useState(false);

  // Recolour when the site theme is toggled.
  useEffect(() => {
    const el = document.documentElement;
    const update = () => setIsLight(el.classList.contains("light"));
    update();
    const obs = new MutationObserver(update);
    obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  // Only pull in three.js / globe.gl (~600 KB) once the globe is near the
  // viewport. Keeping it off the initial load is the single biggest win for
  // Total Blocking Time and LCP, since this section lives far down the page.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !active) return;

    let world;
    let resizeObserver;
    let cancelled = false;

    (async () => {
      // globe.gl + three touch `window`, so import them on the client only.
      const [{ default: Globe }, THREE] = await Promise.all([
        import("globe.gl"),
        import("three"),
      ]);

      const res = await fetch("/data/countries.geojson");
      const countries = await res.json();
      if (cancelled || !containerRef.current) return;

      const size = container.clientWidth || 380;

      // Palette — a smooth "dotted world map" sphere.
      const theme = isLight
        ? {
            globe: 0xffffff,
            emissive: 0xf0f9ff,
            emissiveIntensity: 0.9,
            dot: "#0284c7",
            dotDim: "rgba(2,132,199,0.35)",
            atmosphere: "#7dd3fc",
          }
        : {
            globe: 0x0d111a,
            emissive: 0x131824,
            emissiveIntensity: 0.4,
            dot: "#38bdf8",
            dotDim: "rgba(56,189,248,0.3)",
            atmosphere: "#38bdf8",
          };

      world = Globe()(container)
        .width(size)
        .height(size)
        .backgroundColor("rgba(0,0,0,0)")
        .showGlobe(true)
        .showAtmosphere(true)
        .atmosphereColor(theme.atmosphere)
        .atmosphereAltitude(0.18)
        // Landmasses rendered as a smooth grid of round dots.
        .hexPolygonsData(countries.features)
        .hexPolygonResolution(3)
        .hexPolygonMargin(0.42)
        .hexPolygonUseDots(true)
        .hexPolygonAltitude(0.005)
        .hexPolygonColor((d) => {
          // Slightly randomise brightness so the map reads as textured, not flat.
          const seed = (d?.properties?.name || "").length;
          return seed % 3 === 0 ? theme.dot : theme.dotDim;
        });

      // Matte sphere so the dotted landmasses stand out.
      const mat = world.globeMaterial();
      mat.color = new THREE.Color(theme.globe);
      mat.emissive = new THREE.Color(theme.emissive);
      mat.emissiveIntensity = theme.emissiveIntensity;
      mat.shininess = isLight ? 8 : 3;

      // Framing + slow, smooth auto-rotation.
      world.pointOfView({ lat: 18, lng: 60, altitude: 2.4 }, 0);
      const controls = world.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.55;
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;

      // Keep it square + responsive.
      resizeObserver = new ResizeObserver(() => {
        const s = container.clientWidth;
        if (s) world.width(s).height(s);
      });
      resizeObserver.observe(container);
    })();

    return () => {
      cancelled = true;
      if (resizeObserver) resizeObserver.disconnect();
      if (world && world._destructor) world._destructor();
      if (container) container.replaceChildren();
    };
  }, [isLight, active]);

  return (
    <div
      className={`relative mx-auto aspect-square w-full max-w-[260px] xs:max-w-[300px] sm:max-w-[380px] lg:max-w-[440px] ${className}`}
    >
      <div ref={containerRef} className="relative h-full w-full [&>canvas]:!rounded-full" />
    </div>
  );
}
