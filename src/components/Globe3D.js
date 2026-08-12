"use client";

import { useEffect, useRef, useState } from "react";

// Home base + a few global client hubs (amber points on the globe).
const CITIES = [
  { lat: 23.0225, lng: 72.5714, home: true }, // Ahmedabad
  { lat: 40.7128, lng: -74.006 }, // New York
  { lat: 51.5074, lng: -0.1278 }, // London
  { lat: 25.2048, lng: 55.2708 }, // Dubai
  { lat: 1.3521, lng: 103.8198 }, // Singapore
  { lat: 37.7749, lng: -122.4194 }, // San Francisco
  { lat: -33.8688, lng: 151.2093 }, // Sydney
  { lat: 43.6532, lng: -79.3832 }, // Toronto
];

export default function Globe3D({ className = "" }) {
  const containerRef = useRef(null);
  const [isLight, setIsLight] = useState(false);

  // Recolour when the site theme is toggled.
  useEffect(() => {
    const el = document.documentElement;
    const update = () => setIsLight(el.classList.contains("light"));
    update();
    const obs = new MutationObserver(update);
    obs.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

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

      const landCap = isLight ? "rgba(180,83,9,0.12)" : "rgba(253,218,30,0.10)";
      const landStroke = isLight ? "rgba(180,83,9,0.85)" : "rgba(253,218,30,0.7)";
      const globeColor = isLight ? 0xf1f1f4 : 0x0f0f11;
      const atmosphere = isLight ? "#b45309" : "#fdda1e";

      world = Globe()(container)
        .width(size)
        .height(size)
        .backgroundColor("rgba(0,0,0,0)")
        .showGlobe(true)
        .showAtmosphere(true)
        .atmosphereColor(atmosphere)
        .atmosphereAltitude(0.16)
        // Country landmasses from GeoJSON
        .polygonsData(countries.features)
        .polygonCapColor(() => landCap)
        .polygonSideColor(() => "rgba(0,0,0,0)")
        .polygonStrokeColor(() => landStroke)
        .polygonAltitude(0.007)
        // Amber city markers
        .pointsData(CITIES)
        .pointLat("lat")
        .pointLng("lng")
        .pointColor(() => "#fdda1e")
        .pointAltitude((d) => (d.home ? 0.06 : 0.02))
        .pointRadius((d) => (d.home ? 0.55 : 0.4))
        .pointResolution(12)
        // Pulsing ring at the home base
        .ringsData(CITIES.filter((c) => c.home))
        .ringColor(() => (t) => `rgba(253,218,30,${1 - t})`)
        .ringMaxRadius(6)
        .ringPropagationSpeed(2.5)
        .ringRepeatPeriod(1400);

      // Matte, dark (or light) sphere so the GeoJSON outlines stand out.
      const mat = world.globeMaterial();
      mat.color = new THREE.Color(globeColor);
      mat.emissive = new THREE.Color(isLight ? 0xe4e4e7 : 0x0a0a0b);
      mat.emissiveIntensity = isLight ? 0.4 : 0.1;
      mat.shininess = 4;

      // Framing + auto-rotation
      world.pointOfView({ lat: 18, lng: 60, altitude: 2.3 }, 0);
      const controls = world.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.7;
      controls.enableZoom = false;
      controls.enablePan = false;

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
  }, [isLight]);

  return (
    <div className={`relative mx-auto aspect-square w-full max-w-[440px] ${className}`}>
      <div className="pointer-events-none absolute inset-0 rounded-full bg-accent/10 blur-3xl" />
      <div ref={containerRef} className="relative h-full w-full [&>canvas]:!rounded-full" />
    </div>
  );
}
