"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Hero backdrop — a three.js "signal field": a grid of points that flows like
 * a gentle wave and ripples toward the cursor, with a slight camera parallax.
 *
 * Performance rules it follows:
 *   - three is imported only after the browser is idle, so it never competes
 *     with the headline (the LCP element) or adds to Total Blocking Time.
 *   - the render loop stops while the hero is off-screen or the tab is hidden.
 *   - DPR is capped, and the point grid is smaller on narrow screens.
 *   - reduced-motion visitors get a single static frame, no loop.
 *   - everything is disposed on unmount.
 * It is purely decorative (aria-hidden); without WebGL the CSS glows remain.
 */

const FIELD_VERT = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uPixelRatio;
uniform float uSize;
attribute float aRand;
varying float vAlpha;
varying float vMix;

void main() {
  vec3 p = position;
  float w = sin(p.x * 0.42 + uTime * 0.55) * 0.22
          + sin(p.z * 0.58 + uTime * 0.75) * 0.18
          + sin((p.x + p.z) * 0.22 + uTime * 0.35) * 0.28;

  // Ripple radiating from the cursor's projection onto the field.
  float d = distance(p.xz, uMouse);
  w += sin(d * 2.4 - uTime * 3.2) * 0.22 * exp(-d * 0.42);

  p.y += w;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio * (0.75 + aRand * 0.5 + w * 0.6) / -mv.z;

  float depthFade = smoothstep(17.0, 4.0, -mv.z) * smoothstep(0.6, 2.4, -mv.z);
  vAlpha = depthFade * (0.3 + 0.7 * smoothstep(-0.45, 0.55, w));
  vMix = clamp((p.x + 11.0) / 22.0 + w * 0.25, 0.0, 1.0);
}
`;

const FIELD_FRAG = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
varying float vAlpha;
varying float vMix;

void main() {
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.1, r) * vAlpha * uOpacity;
  gl_FragColor = vec4(mix(uColorA, uColorB, vMix), a);
}
`;

// "56 189 248" (a CSS var) → [0.22, 0.74, 0.97] in sRGB, written straight to
// the framebuffer by the custom shader so it matches the CSS exactly.
function readVar(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const parts = raw.split(/\s+/).map(Number);
  return parts.length === 3 && parts.every((n) => !Number.isNaN(n))
    ? parts.map((n) => n / 255)
    : fallback;
}

export default function HeroScene({ className = "" }) {
  const wrapRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return; // No WebGL — the CSS glows behind the hero still render.
      }

      const narrow = wrap.clientWidth < 768;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrow ? 1.5 : 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.className = "block h-full w-full";
      wrap.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
      camera.position.set(0, 0.35, 6);
      camera.lookAt(0, 0, 0);

      // ---------- Theme ----------
      const colorA = new THREE.Vector3();
      const colorB = new THREE.Vector3();
      let light = false;
      const readTheme = () => {
        light = document.documentElement.classList.contains("light");
        colorA.fromArray(readVar("--accent", [0.22, 0.74, 0.97]));
        colorB.fromArray(readVar("--accent-alt", [0.65, 0.55, 0.98]));
      };
      readTheme();

      // ---------- Signal field ----------
      const cols = narrow ? 90 : 150;
      const rows = narrow ? 48 : 70;
      const width = 22;
      const depth = 15;
      const count = cols * rows;
      const positions = new Float32Array(count * 3);
      const rands = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        const cx = i % cols;
        const cz = Math.floor(i / cols);
        positions[i * 3] = (cx / (cols - 1) - 0.5) * width;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = -(cz / (rows - 1)) * depth + 2.5;
        rands[i] = Math.random();
      }
      const fieldGeo = new THREE.BufferGeometry();
      fieldGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      fieldGeo.setAttribute("aRand", new THREE.BufferAttribute(rands, 1));
      const fieldMat = new THREE.ShaderMaterial({
        vertexShader: FIELD_VERT,
        fragmentShader: FIELD_FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, -2) },
          uPixelRatio: { value: renderer.getPixelRatio() },
          uSize: { value: narrow ? 30 : 34 },
          uColorA: { value: colorA },
          uColorB: { value: colorB },
          uOpacity: { value: 1 },
        },
      });
      const field = new THREE.Points(fieldGeo, fieldMat);
      field.position.y = -2.05;
      scene.add(field);

      const applyTheme = () => {
        // Additive glow reads well on dark; on a pale page it would wash out.
        fieldMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
        fieldMat.needsUpdate = true;
        fieldMat.uniforms.uOpacity.value = light ? 0.45 : 0.85;
      };
      applyTheme();

      const layout = () => {
        const w = wrap.clientWidth || 1;
        const h = wrap.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        fieldMat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
      };
      layout();

      // ---------- Interaction ----------
      const pointer = new THREE.Vector2(0, 0);
      const pointerSmooth = new THREE.Vector2(0, 0);
      const raycaster = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 2.05);
      const hit = new THREE.Vector3();
      const mouseTarget = new THREE.Vector2(0, -2);

      const onPointer = (e) => {
        const rect = wrap.getBoundingClientRect();
        pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
        raycaster.setFromCamera(pointer, camera);
        if (raycaster.ray.intersectPlane(plane, hit)) mouseTarget.set(hit.x, hit.z);
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      // ---------- Loop ----------
      const clock = new THREE.Clock();
      let elapsed = 0;
      let raf = 0;
      let visible = true;

      const renderFrame = (dt) => {
        elapsed += dt;
        pointerSmooth.lerp(pointer, Math.min(1, dt * 3));
        fieldMat.uniforms.uTime.value = elapsed;
        fieldMat.uniforms.uMouse.value.lerp(mouseTarget, Math.min(1, dt * 2.5));

        // Camera parallax.
        camera.position.x = pointerSmooth.x * 0.35;
        camera.position.y = 0.35 + pointerSmooth.y * 0.18;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };

      const loop = () => {
        raf = requestAnimationFrame(loop);
        renderFrame(Math.min(clock.getDelta(), 0.05));
      };
      const play = () => {
        if (reduceMotion || raf || !visible || document.hidden) return;
        clock.getDelta();
        loop();
      };
      const pause = () => {
        cancelAnimationFrame(raf);
        raf = 0;
      };

      // First frame (also the only frame under reduced motion).
      elapsed = 4;
      renderFrame(0);
      setReady(true);
      play();

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        visible ? play() : pause();
      });
      io.observe(wrap);

      const onVisibility = () => (document.hidden ? pause() : play());
      document.addEventListener("visibilitychange", onVisibility);

      const ro = new ResizeObserver(() => {
        layout();
        if (!raf) renderFrame(0);
      });
      ro.observe(wrap);

      const mo = new MutationObserver(() => {
        readTheme();
        applyTheme();
        if (!raf) renderFrame(0);
      });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

      cleanup = () => {
        pause();
        io.disconnect();
        ro.disconnect();
        mo.disconnect();
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVisibility);
        fieldGeo.dispose();
        fieldMat.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      };
    };

    // Wait for idle so three never delays the first paint of the headline.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 300);

    return () => {
      disposed = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
        ready ? "opacity-100" : "opacity-0"
      } ${className}`}
    />
  );
}
