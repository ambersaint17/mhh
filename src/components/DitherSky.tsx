"use client";
import { useEffect, useRef } from "react";

/* The identity piece: an ordered-dither (Bayer 8x8) sky that drifts slowly and leans toward the pointer.
   Renders at 1/CELL resolution and is scaled up with image-rendering:pixelated, so it costs almost nothing.
   Pauses off-screen and in hidden tabs; draws one still frame under prefers-reduced-motion. */
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
].map((n) => n / 64);
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const DARK = ["#060D2A", "#0A1750", "#1636B8", "#2F5BFF", "#6F94FF", "#B6D4F5"].map(hex);
const LIGHT = ["#EEF3FC", "#D6E3FA", "#AAC4F8", "#6F94FF", "#2F5BFF", "#1636B8"].map(hex);
const CELL = 5;

export default function DitherSky() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d", { alpha: false })!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, img: ImageData, raf = 0, visible = true, last = 0;
    const mouse = { x: 0.8, y: 0.86, tx: 0.8, ty: 0.86 };
    const size = () => {
      const r = cv.parentElement!.getBoundingClientRect();
      w = Math.max(8, Math.ceil(r.width / CELL)); h = Math.max(8, Math.ceil(r.height / CELL));
      cv.width = w; cv.height = h; img = ctx.createImageData(w, h);
    };
    const draw = (t: number) => {
      const light = document.documentElement.dataset.theme === "light";
      const pal = light ? LIGHT : DARK, n = pal.length - 1, d = img.data;
      mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04;
      const gx = mouse.x, gy = mouse.y;
      for (let y = 0; y < h; y++) {
        const v = y / h;
        for (let x = 0; x < w; x++) {
          const u = x / w;
          const base = Math.pow(v, 1.7) * 0.62;
          const dx = (u - gx) * 1.5, dy = v - gy;
          const glow = Math.exp(-(dx * dx + dy * dy) / 0.26) * 0.66;
          const wave = Math.sin(u * 7 + t * 0.35 + v * 3) * 0.022 + Math.sin(u * 13 - t * 0.22) * 0.014;
          const calm = 0.42 + 0.58 * Math.min(1, Math.max(0, (u - 0.2) / 0.6)); // quiet on the left, where the words sit
          let s = Math.min(1, Math.max(0, (base + glow) * calm + wave * calm)) * n;
          if (!light) s = Math.min(s, n - 1.15); // dark theme never reaches the palest tone, so the lower edge stays clean
          const lo = Math.floor(s), idx = Math.min(n, lo + (s - lo > BAYER[(y & 7) * 8 + (x & 7)] ? 1 : 0));
          const c = pal[idx], o = (y * w + x) * 4;
          d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    const loop = (ms: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden || ms - last < 42) return; // ~24fps
      last = ms; draw(ms / 1000);
    };
    size(); draw(0);
    const ro = new ResizeObserver(() => { size(); draw(performance.now() / 1000); });
    ro.observe(cv.parentElement!);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(cv);
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.tx = Math.min(1.1, Math.max(-0.1, (e.clientX - r.left) / r.width));
      mouse.ty = Math.min(1.0, Math.max(0.55, (e.clientY - r.top) / r.height * 0.45 + 0.55));
    };
    if (!reduce) { addEventListener("pointermove", move, { passive: true }); raf = requestAnimationFrame(loop); }
    const mo = new MutationObserver(() => draw(performance.now() / 1000));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect(); removeEventListener("pointermove", move); };
  }, []);
  return (
    <div className="sky" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
