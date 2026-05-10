"use client";

import { useEffect, useRef, useState } from "react";

const COARSE_SPACING = 80;
const FINE_SPACING = 16;
const CURSOR_RADIUS = 220;
const CURSOR_AMP = 10;
const IDLE_AMP = 1.4;

export function AmbientGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const targetFps = isMobile ? 30 : 60;
    const frameInterval = 1000 / targetFps;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let lastFrame = 0;
    let phase = 0;

    const readColor = () => {
      const styles = getComputedStyle(document.documentElement);
      const fg = styles.getPropertyValue("--foreground").trim() || "#0a0a0b";
      return fg;
    };

    let strokeColor = readColor();

    const themeObserver = new MutationObserver(() => {
      strokeColor = readColor();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - lastFrame < frameInterval) return;
      lastFrame = now;
      phase += 0.012;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height * 0.4;
      const maxR = Math.hypot(Math.max(cx, width - cx), Math.max(cy, height - cy));

      const offset = (gx: number, gy: number) => {
        const dx = pointer.active ? gx - pointer.x : 0;
        const dy = pointer.active ? gy - pointer.y : 0;
        const dist = Math.hypot(dx, dy);
        let cursorOffset = 0;
        if (pointer.active && dist < CURSOR_RADIUS) {
          const falloff = 1 - dist / CURSOR_RADIUS;
          cursorOffset = Math.sin(phase * 2 + dist * 0.02) * CURSOR_AMP * falloff * falloff;
        }
        const drift =
          Math.sin(phase + (gx + gy) * 0.005) * IDLE_AMP +
          Math.cos(phase * 0.7 + gx * 0.004) * IDLE_AMP * 0.5;
        return cursorOffset + drift;
      };

      const radialAlpha = (gx: number, gy: number) => {
        const dx = gx - cx;
        const dy = gy - cy;
        const r = Math.hypot(dx, dy);
        return Math.max(0, 1 - r / maxR);
      };

      ctx.lineWidth = 0.5;
      ctx.strokeStyle = strokeColor;
      ctx.globalAlpha = 0.025;
      for (let x = 0; x <= width; x += FINE_SPACING) {
        ctx.beginPath();
        for (let y = 0; y <= height; y += 4) {
          const o = offset(x, y);
          const a = radialAlpha(x, y);
          if (a <= 0) continue;
          if (y === 0) ctx.moveTo(x + o, y);
          else ctx.lineTo(x + o, y);
        }
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += FINE_SPACING) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 4) {
          const o = offset(x, y);
          const a = radialAlpha(x, y);
          if (a <= 0) continue;
          if (x === 0) ctx.moveTo(x, y + o);
          else ctx.lineTo(x, y + o);
        }
        ctx.stroke();
      }

      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.05;
      for (let x = 0; x <= width; x += COARSE_SPACING) {
        ctx.beginPath();
        for (let y = 0; y <= height; y += 6) {
          const o = offset(x, y);
          const a = radialAlpha(x, y);
          if (a <= 0) continue;
          if (y === 0) ctx.moveTo(x + o, y);
          else ctx.lineTo(x + o, y);
        }
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += COARSE_SPACING) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 6) {
          const o = offset(x, y);
          const a = radialAlpha(x, y);
          if (a <= 0) continue;
          if (x === 0) ctx.moveTo(x, y + o);
          else ctx.lineTo(x, y + o);
        }
        ctx.stroke();
      }
    };

    resize();
    setReady(true);
    raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
