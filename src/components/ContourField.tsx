"use client";

import { useEffect, useRef } from "react";

// A slowly drifting terrain: a sum of moving Gaussian hills, drawn as contour lines with
// marching squares. One level is lit in the accent colour, like a single street of lights.
const HILLS = [
  { ax: 0.72, ay: 0.38, rx: 0.16, ry: 0.11, s: 0.26, h: 1.0, p: 0 },
  { ax: 0.88, ay: 0.7, rx: 0.1, ry: 0.14, s: 0.2, h: 0.8, p: 1.7 },
  { ax: 0.55, ay: 0.78, rx: 0.12, ry: 0.08, s: 0.22, h: 0.65, p: 3.1 },
  { ax: 0.95, ay: 0.2, rx: 0.08, ry: 0.1, s: 0.18, h: 0.7, p: 4.4 },
  { ax: 0.4, ay: 0.3, rx: 0.14, ry: 0.1, s: 0.24, h: -0.45, p: 2.2 },
];
const LEVELS = 13;
const LIT = 7;
const CELL = 11; // CSS px per grid cell
const FPS = 24;

export function ContourField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, cols = 0, rows = 0, raf = 0, last = 0, visible = true;
    let grid = new Float32Array(0);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL) + 1;
      rows = Math.ceil(h / CELL) + 1;
      grid = new Float32Array(cols * rows);
    };

    const sample = (t: number) => {
      const aspect = w / Math.max(h, 1);
      for (let j = 0; j < rows; j++) {
        const y = (j * CELL) / h;
        for (let i = 0; i < cols; i++) {
          const x = (i * CELL) / w;
          let v = 0.12 * Math.sin(x * 7 + t * 0.21) * Math.cos(y * 5 - t * 0.17);
          for (const k of HILLS) {
            const cx = k.ax + k.rx * Math.sin(t * 0.09 + k.p);
            const cy = k.ay + k.ry * Math.cos(t * 0.07 + k.p * 1.3);
            const dx = (x - cx) * aspect, dy = y - cy;
            v += k.h * Math.exp(-(dx * dx + dy * dy) / (k.s * k.s));
          }
          grid[j * cols + i] = v;
        }
      }
    };

    const draw = (t: number) => {
      sample(t);
      ctx.clearRect(0, 0, w, h);
      for (let l = 0; l < LEVELS; l++) {
        const iso = -0.3 + (l / (LEVELS - 1)) * 1.4;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = grid[j * cols + i], b = grid[j * cols + i + 1];
            const c = grid[(j + 1) * cols + i + 1], d = grid[(j + 1) * cols + i];
            const idx = (a > iso ? 8 : 0) | (b > iso ? 4 : 0) | (c > iso ? 2 : 0) | (d > iso ? 1 : 0);
            if (idx === 0 || idx === 15) continue;
            const x = i * CELL, y = j * CELL;
            // Interpolated crossing points on the top, right, bottom and left edges.
            const top = () => [x + CELL * ((iso - a) / (b - a)), y] as const;
            const right = () => [x + CELL, y + CELL * ((iso - b) / (c - b))] as const;
            const bottom = () => [x + CELL * ((iso - d) / (c - d)), y + CELL] as const;
            const left = () => [x, y + CELL * ((iso - a) / (d - a))] as const;
            const seg = (p: readonly [number, number], q: readonly [number, number]) => {
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            };
            switch (idx) {
              case 1: case 14: seg(left(), bottom()); break;
              case 2: case 13: seg(bottom(), right()); break;
              case 3: case 12: seg(left(), right()); break;
              case 4: case 11: seg(top(), right()); break;
              case 6: case 9: seg(top(), bottom()); break;
              case 7: case 8: seg(left(), top()); break;
              case 5: seg(left(), top()); seg(bottom(), right()); break;
              case 10: seg(top(), right()); seg(left(), bottom()); break;
            }
          }
        }
        const lit = l === LIT;
        ctx.strokeStyle = lit ? "rgba(242,178,92,0.75)" : `rgba(70,102,160,${0.22 + (l / LEVELS) * 0.3})`;
        ctx.lineWidth = lit ? 1.25 : 1;
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 1000 / FPS) return;
      last = now;
      draw(now / 1000);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      draw(reduce ? 12 : performance.now() / 1000);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting && !document.hidden));
    io.observe(canvas);
    const onVis = () => (visible = !document.hidden);
    document.addEventListener("visibilitychange", onVis);

    if (reduce) draw(12);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
