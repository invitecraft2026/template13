import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { SectionHeading } from "./Ornament";
import { Reveal } from "./Reveal";

// 👉 Heart frame image (white heart in the middle)
import scratchBackground from "@/assets/scratch-background.png";

// 👉 Couple photo that appears when scratched. Change this path to your photo.
import coupleImage from "@/assets/scratch_image.jpg";

/* ------------------------------------------------------------------ */
/*  THEME                                                              */
/* ------------------------------------------------------------------ */
const THEME = {
  /** Scratch foil gradient (rose-gold -> pearl -> champagne) */
  foil: ["#e3b0a3", "#fdf0e8", "#e9c4b0"] as const,

  /** Glitter colors */
  glitterWhite: "255,255,255",
  glitterGold: "224,184,96",

  /** Small heart drawn in the middle of the foil */
  emblem: "rgba(255,255,255,0.75)",
};

/** Share of the heart that must be scratched before it auto-reveals */
const THRESHOLD = 0.55;

/** Add ?debug to the page URL to see the detected heart outlined in red */
const DEBUG =
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).has("debug");

/* ------------------------------------------------------------------ */
/*  HEART GEOMETRY                                                     */
/*  The white heart opening is found automatically: the code looks for */
/*  the white area completely enclosed by the frame. If that fails,    */
/*  the fallback numbers below (image pixels) are used instead.        */
/* ------------------------------------------------------------------ */
type Heart = {
  w: number; // image width
  h: number; // image height
  x: number; // heart box left
  y: number; // heart box top
  bw: number; // heart box width
  bh: number; // heart box height
  maskUrl: string; // heart-shaped mask (PNG) for the box
};

const FALLBACK_BOX = {
  w: 1493,
  h: 1990,
  x: 340,
  y: 660,
  bw: 815,
  bh: 715,
};

/** Draws a plain heart shape. Only used if detection fails. */
function fallbackHeartMask(bw: number, bh: number): string {
  const canvas = document.createElement("canvas");
  canvas.width = bw;
  canvas.height = bh;

  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = "#000";
  ctx.beginPath();
  ctx.moveTo(bw * 0.5, bh * 0.98);
  ctx.bezierCurveTo(bw * -0.08, bh * 0.55, bw * 0.05, bh * -0.02, bw * 0.5, bh * 0.28);
  ctx.bezierCurveTo(bw * 0.95, bh * -0.02, bw * 1.08, bh * 0.55, bw * 0.5, bh * 0.98);
  ctx.fill();

  return canvas.toDataURL("image/png");
}

/** Finds the white heart opening and returns its box and mask. */
function detectHeart(img: HTMLImageElement): Heart | null {
  const w = img.naturalWidth;
  const h = img.naturalHeight;

  if (!w || !h) return null;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0);

  let data: Uint8ClampedArray;

  try {
    data = ctx.getImageData(0, 0, w, h).data;
  } catch {
    return null;
  }

  const n = w * h;

  // 1 = "paper": transparent, or white with almost no color
  const paper = new Uint8Array(n);

  for (let i = 0; i < n; i++) {
    const p = i * 4;

    if (data[p + 3] < 40) {
      paper[i] = 1;
      continue;
    }

    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];

    if (
      Math.min(r, g, b) >= 232 &&
      Math.max(r, g, b) - Math.min(r, g, b) <= 14
    ) {
      paper[i] = 1;
    }
  }

  // label: 0 = not visited, -1 = outside, >0 = enclosed area number
  const label = new Int32Array(n);
  const stack = new Int32Array(n);

  const fill = (start: number, id: number) => {
    let sp = 0;
    stack[sp++] = start;
    label[start] = id;

    let area = 0;
    let minX = w;
    let maxX = 0;
    let minY = h;
    let maxY = 0;

    while (sp > 0) {
      const i = stack[--sp];
      const x = i % w;
      const y = (i - x) / w;

      area++;

      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;

      if (x > 0 && paper[i - 1] && !label[i - 1]) {
        label[i - 1] = id;
        stack[sp++] = i - 1;
      }
      if (x < w - 1 && paper[i + 1] && !label[i + 1]) {
        label[i + 1] = id;
        stack[sp++] = i + 1;
      }
      if (y > 0 && paper[i - w] && !label[i - w]) {
        label[i - w] = id;
        stack[sp++] = i - w;
      }
      if (y < h - 1 && paper[i + w] && !label[i + w]) {
        label[i + w] = id;
        stack[sp++] = i + w;
      }
    }

    return { area, minX, maxX, minY, maxY };
  };

  // Everything paper-colored that touches the image edge is "outside"
  for (let x = 0; x < w; x++) {
    if (paper[x] && !label[x]) fill(x, -1);

    const b = (h - 1) * w + x;
    if (paper[b] && !label[b]) fill(b, -1);
  }

  for (let y = 0; y < h; y++) {
    const l = y * w;
    const r = y * w + (w - 1);

    if (paper[l] && !label[l]) fill(l, -1);
    if (paper[r] && !label[r]) fill(r, -1);
  }

  // The heart is the biggest enclosed paper-colored area
  let best: {
    id: number;
    area: number;
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  } | null = null;

  let id = 0;

  for (let i = 0; i < n; i++) {
    if (!paper[i] || label[i]) continue;

    const c = fill(i, ++id);

    if (!best || c.area > best.area) {
      best = { id, ...c };
    }
  }

  // Must be big enough to really be the heart
  if (!best || best.area < n * 0.03) return null;

  // Build the mask (slightly grown so the foil covers the frame's inner edge)
  const GROW = 2;
  const bw = best.maxX - best.minX + 1;
  const bh = best.maxY - best.minY + 1;
  const mw = bw + GROW * 2;
  const mh = bh + GROW * 2;

  const region = document.createElement("canvas");
  region.width = mw;
  region.height = mh;

  const rctx = region.getContext("2d");
  if (!rctx) return null;

  const imgData = rctx.createImageData(mw, mh);

  for (let y = best.minY; y <= best.maxY; y++) {
    for (let x = best.minX; x <= best.maxX; x++) {
      if (label[y * w + x] !== best.id) continue;

      const o = ((y - best.minY + GROW) * mw + (x - best.minX + GROW)) * 4;
      imgData.data[o + 3] = 255;
    }
  }

  rctx.putImageData(imgData, 0, 0);

  const grown = document.createElement("canvas");
  grown.width = mw;
  grown.height = mh;

  const gctx = grown.getContext("2d");
  if (!gctx) return null;

  for (let dx = -GROW; dx <= GROW; dx++) {
    for (let dy = -GROW; dy <= GROW; dy++) {
      gctx.drawImage(region, dx, dy);
    }
  }

  return {
    w,
    h,
    x: best.minX - GROW,
    y: best.minY - GROW,
    bw: mw,
    bh: mh,
    maskUrl: grown.toDataURL("image/png"),
  };
}

/* ------------------------------------------------------------------ */
/*  The scratch coating (rose-gold glitter foil with a small heart)    */
/* ------------------------------------------------------------------ */
function paintFoil(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  ctx.save();
  ctx.globalCompositeOperation = "source-over";

  // Base foil gradient
  const base = ctx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0, THEME.foil[0]);
  base.addColorStop(0.5, THEME.foil[1]);
  base.addColorStop(1, THEME.foil[2]);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Soft diagonal shimmer bands
  for (let i = 0; i < 6; i++) {
    const x = (w / 5) * i - w * 0.2;
    const band = ctx.createLinearGradient(x, 0, x + w * 0.18, h);
    band.addColorStop(0, "rgba(255,255,255,0)");
    band.addColorStop(0.5, "rgba(255,255,255,0.22)");
    band.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = band;
    ctx.fillRect(0, 0, w, h);
  }

  // Small heart emblem in the middle
  const s = w * 0.09;
  ctx.save();
  ctx.translate(w / 2, h * 0.52);
  ctx.strokeStyle = THEME.emblem;
  ctx.fillStyle = THEME.emblem;
  ctx.lineWidth = Math.max(1.5, w * 0.006);
  ctx.beginPath();
  ctx.moveTo(0, s);
  ctx.bezierCurveTo(-s * 1.6, -s * 0.1, -s * 0.6, -s * 1.1, 0, -s * 0.35);
  ctx.bezierCurveTo(s * 0.6, -s * 1.1, s * 1.6, -s * 0.1, 0, s);
  ctx.fill();
  ctx.restore();

  // Glitter: mostly white, some gold
  for (let i = 0; i < 520; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const size = (Math.random() * 1.4 + 0.5) * (w / 260);
    const gold = Math.random() < 0.25;

    ctx.fillStyle = `rgba(${
      gold ? THEME.glitterGold : THEME.glitterWhite
    },${0.25 + Math.random() * 0.5})`;
    ctx.fillRect(x, y, size, size);
  }

  // Soft light highlight
  const light = ctx.createRadialGradient(
    w * 0.3,
    h * 0.3,
    0,
    w * 0.3,
    h * 0.3,
    w * 0.7
  );
  light.addColorStop(0, "rgba(255,255,255,0.45)");
  light.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);

  ctx.restore();
}

/* ------------------------------------------------------------------ */
/*  The heart: couple photo underneath, scratch foil on top            */
/* ------------------------------------------------------------------ */
function ScratchHeart({ heart }: { heart: Heart }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const drawing = useRef(false);
  const lastWidth = useRef(0);
  const samples = useRef<number[]>([]);

  const last = useRef<{ x: number; y: number } | null>(null);

  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;

    if (!canvas || !wrap) return;

    let cancelled = false;
    let observer: ResizeObserver | null = null;

    const maskImg = new Image();

    maskImg.onload = () => {
      if (cancelled) return;

      const setupCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = wrap.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        // Only repaint when the width really changed, so a half-scratched
        // heart is not reset by tiny layout shifts
        if (Math.abs(rect.width - lastWidth.current) < 1) return;
        lastWidth.current = rect.width;

        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);

        paintFoil(canvas);

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Keep the foil only inside the heart shape
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(maskImg, 0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "source-over";

        // Remember which points belong to the heart (for the progress check)
        const cw = canvas.width;
        const ch = canvas.height;
        const data = ctx.getImageData(0, 0, cw, ch).data;
        const step = Math.max(2, Math.round(cw / 70));

        const pts: number[] = [];

        for (let y = 0; y < ch; y += step) {
          for (let x = 0; x < cw; x += step) {
            if (data[(y * cw + x) * 4 + 3] > 200) {
              pts.push(y * cw + x);
            }
          }
        }

        samples.current = pts;
      };

      setupCanvas();

      observer = new ResizeObserver(setupCanvas);
      observer.observe(wrap);
    };

    maskImg.src = heart.maskUrl;

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [heart.maskUrl]);

  /** Share of the heart that is already scratched */
  const scratchedRatio = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx || samples.current.length === 0) return 0;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

    let clear = 0;

    for (const idx of samples.current) {
      if (data[idx * 4 + 3] < 16) clear++;
    }

    return clear / samples.current.length;
  };

  const erase = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scale = canvas.width / rect.width;

    const x = (e.clientX - rect.left) * scale;
    const y = (e.clientY - rect.top) * scale;

    // Brush size follows the heart size, so it feels the same on any screen
    const radius = canvas.width * 0.06;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = radius * 2;

    if (last.current) {
      ctx.beginPath();
      ctx.moveTo(last.current.x, last.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    last.current = { x, y };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;

    drawing.current = true;
    last.current = null;

    e.currentTarget.setPointerCapture(e.pointerId);

    erase(e);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || revealed) return;

    erase(e);
  };

  const onUp = () => {
    if (!drawing.current) return;

    drawing.current = false;
    last.current = null;

    if (!revealed && scratchedRatio() >= THRESHOLD) {
      setRevealed(true);
    }
  };

  const mask = {
    WebkitMaskImage: `url(${heart.maskUrl})`,
    maskImage: `url(${heart.maskUrl})`,
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  } as const;

  return (
    <div
      ref={wrapRef}
      className="absolute select-none"
      style={{
        left: `${(heart.x / heart.w) * 100}%`,
        top: `${(heart.y / heart.h) * 100}%`,
        width: `${(heart.bw / heart.w) * 100}%`,
        aspectRatio: `${heart.bw} / ${heart.bh}`,
        outline: DEBUG ? "2px solid red" : undefined,
        ...mask,
      }}
    >
      {/* Couple photo, shown after scratching */}
      <img
        src={coupleImage}
        alt="The couple"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />

      {/* Scratch coating */}
      <motion.canvas
        ref={canvasRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onPointerCancel={onUp}
        animate={{ opacity: revealed ? 0 : 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full touch-none"
        style={{ pointerEvents: revealed ? "none" : "auto" }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export function ScratchReveal() {
  const [heart, setHeart] = useState<Heart | null>(null);

  // Find the heart in the image once it has loaded
  useEffect(() => {
    let cancelled = false;

    const useFallback = () => {
      if (cancelled) return;

      setHeart({
        ...FALLBACK_BOX,
        maskUrl: fallbackHeartMask(FALLBACK_BOX.bw, FALLBACK_BOX.bh),
      });
    };

    const img = new Image();

    img.onload = () => {
      if (cancelled) return;

      const found = detectHeart(img);

      if (DEBUG) {
        console.log(found ? "Detected heart:" : "Detection failed, using fallback", found);
      }

      if (found) {
        setHeart(found);
      } else {
        useFallback();
      }
    };

    img.onerror = useFallback;
    img.src = scratchBackground;

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="relative bg-blossom-flip py-0 sm:py-10">
      <Reveal>
        <div className="relative mx-auto w-full max-w-md">
          {/* Background image */}
          <img
            src={scratchBackground}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none block h-auto w-full select-none"
          />

          {/* Text on top of the background image */}
          <div className="absolute inset-x-0 top-[6%] px-6 text-center">
            <SectionHeading title="Scratch to Reveal" script />

            <p className="mt-3 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-deep">
              ✦ Scratch the heart ✦
            </p>
          </div>

          {/* Heart with the couple photo under the scratch foil */}
          {heart && <ScratchHeart heart={heart} />}
        </div>
      </Reveal>
    </section>
  );
}