import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export type ContactAvatarMood = 'idle' | 'whatsapp' | 'email' | 'details';

interface ContactAvatarProps {
  mood: ContactAvatarMood;
}

const SHEET_URL =
  '/assets/aistudio/Gemini_Generated_Image_7z2vdd7z2vdd7z2v_fc450eae.png';

type PoseKey = 'rest' | 'happy' | 'thinking' | 'confident' | 'surprised' | 'upR';

const POSES: Record<
  PoseKey,
  { x0: number; x1: number; y0: number; y1: number; cx: number }
> = {
  rest: { x0: 120, x1: 740, y0: 178, y1: 763, cx: 430 },
  upR: { x0: 1990, x1: 2595, y0: 178, y1: 763, cx: 2282 },
  happy: { x0: 120, x1: 740, y0: 846, y1: 1429, cx: 431 },
  thinking: { x0: 765, x1: 1365, y0: 846, y1: 1429, cx: 1017 },
  surprised: { x0: 1385, x1: 1975, y0: 846, y1: 1429, cx: 1673 },
  confident: { x0: 1995, x1: 2600, y0: 846, y1: 1429, cx: 2300 },
};

const SPRITE_SIZE = 512;

function extractSprite(
  img: HTMLImageElement,
  spec: { x0: number; x1: number; y0: number; y1: number; cx: number }
): HTMLCanvasElement {
  const cw = spec.x1 - spec.x0;
  const ch = spec.y1 - spec.y0;
  const work = document.createElement('canvas');
  work.width = cw;
  work.height = ch;
  const wctx = work.getContext('2d', { willReadFrequently: true });
  if (!wctx) return work;

  wctx.drawImage(img, spec.x0, spec.y0, cw, ch, 0, 0, cw, ch);
  const imgData = wctx.getImageData(0, 0, cw, ch);
  const data = imgData.data;
  const total = cw * ch;
  const bg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isBgLike = (i4: number) => {
    const r = data[i4];
    const g = data[i4 + 1];
    const b = data[i4 + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const sat = Math.max(r, g, b) - Math.min(r, g, b);
    return lum > 184 && sat < 30;
  };

  const seed = (x: number, y: number) => {
    const p = y * cw + x;
    if (!bg[p] && isBgLike(p * 4)) {
      bg[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < cw; x++) {
    seed(x, 0);
    seed(x, ch - 1);
  }
  for (let y = 0; y < ch; y++) {
    seed(0, y);
    seed(cw - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % cw;
    const y = (p - x) / cw;
    if (x > 0) {
      const n = p - 1;
      if (!bg[n] && isBgLike(n * 4)) {
        bg[n] = 1;
        queue[tail++] = n;
      }
    }
    if (x < cw - 1) {
      const n = p + 1;
      if (!bg[n] && isBgLike(n * 4)) {
        bg[n] = 1;
        queue[tail++] = n;
      }
    }
    if (y > 0) {
      const n = p - cw;
      if (!bg[n] && isBgLike(n * 4)) {
        bg[n] = 1;
        queue[tail++] = n;
      }
    }
    if (y < ch - 1) {
      const n = p + cw;
      if (!bg[n] && isBgLike(n * 4)) {
        bg[n] = 1;
        queue[tail++] = n;
      }
    }
  }

  for (let p = 0; p < total; p++) {
    if (bg[p]) data[p * 4 + 3] = 0;
  }

  for (let pass = 0; pass < 2; pass++) {
    const nextBg = new Uint8Array(bg);
    for (let y = 1; y < ch - 1; y++) {
      for (let x = 1; x < cw - 1; x++) {
        const p = y * cw + x;
        if (bg[p]) continue;
        if (!(bg[p - 1] || bg[p + 1] || bg[p - cw] || bg[p + cw])) continue;
        const i4 = p * 4;
        const r = data[i4];
        const g = data[i4 + 1];
        const b = data[i4 + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const sat = Math.max(r, g, b) - Math.min(r, g, b);
        if (lum > 165 && sat < 36) {
          data[i4 + 3] = 0;
          nextBg[p] = 1;
        } else if (lum > 125 && sat < 34) {
          const factor = Math.max(0, Math.min(1, (175 - lum) / 55));
          data[i4 + 3] = Math.round(data[i4 + 3] * factor);
          data[i4] = Math.round(r * (0.45 + 0.55 * factor));
          data[i4 + 1] = Math.round(g * (0.45 + 0.55 * factor));
          data[i4 + 2] = Math.round(b * (0.45 + 0.55 * factor));
        }
      }
    }
    bg.set(nextBg);
  }

  const fadeStart = Math.floor(ch * 0.85);
  for (let y = fadeStart; y < ch; y++) {
    const t = (y - fadeStart) / (ch - fadeStart);
    const alphaMul = Math.cos(t * Math.PI * 0.5);
    for (let x = 0; x < cw; x++) {
      const i4 = (y * cw + x) * 4;
      data[i4 + 3] = Math.round(data[i4 + 3] * alphaMul * alphaMul);
    }
  }

  wctx.putImageData(imgData, 0, 0);

  const out = document.createElement('canvas');
  out.width = SPRITE_SIZE;
  out.height = SPRITE_SIZE;
  const octx = out.getContext('2d');
  if (!octx) return out;

  const targetH = SPRITE_SIZE * 0.88;
  const scale = targetH / ch;
  const drawW = cw * scale;
  const drawH = ch * scale;
  const localCx = (spec.cx - spec.x0) * scale;
  const dx = SPRITE_SIZE * 0.5 - localCx;
  const dy = SPRITE_SIZE * 0.08;
  octx.drawImage(work, dx, dy, drawW, drawH);

  return out;
}

const IDLE_SEQUENCE: PoseKey[] = ['rest', 'thinking', 'confident', 'happy'];

export const ContactAvatar: React.FC<ContactAvatarProps> = ({ mood }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const spritesRef = useRef<Partial<Record<PoseKey, HTMLCanvasElement>>>({});
  const activePoseRef = useRef<PoseKey>('rest');
  const prevPoseRef = useRef<PoseKey>('rest');
  const fadeStartRef = useRef<number>(0);

  const [ready, setReady] = useState(false);
  const [idleIndex, setIdleIndex] = useState(0);
  const [tapPose, setTapPose] = useState<PoseKey | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [bounceKey, setBounceKey] = useState(0);

  // Extract character sheet cutouts once
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      const keys: PoseKey[] = [
        'rest',
        'happy',
        'thinking',
        'confident',
        'surprised',
        'upR',
      ];
      for (const k of keys) {
        spritesRef.current[k] = extractSprite(img, POSES[k]);
      }
      setReady(true);
    };
    img.src = SHEET_URL;
    return () => {
      cancelled = true;
    };
  }, []);

  // Gentle idle personality cycle when user is not hovering a Contact CTA
  useEffect(() => {
    if (mood !== 'idle' || tapPose) return;
    const timer = window.setInterval(() => {
      setIdleIndex((prev) => (prev + 1) % IDLE_SEQUENCE.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [mood, tapPose]);

  const targetPose: PoseKey =
    tapPose ??
    (mood === 'whatsapp'
      ? 'happy'
      : mood === 'email'
        ? 'confident'
        : mood === 'details'
          ? 'upR'
          : IDLE_SEQUENCE[idleIndex]);

  // Smooth 65ms single-image crossfade on canvas
  useEffect(() => {
    if (!ready) return;
    if (targetPose !== activePoseRef.current) {
      prevPoseRef.current = activePoseRef.current;
      activePoseRef.current = targetPose;
      fadeStartRef.current = performance.now();
    }

    let rafId = 0;
    const draw = (now: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const t = Math.min(1, (now - fadeStartRef.current) / 65);
      const prevSprite = spritesRef.current[prevPoseRef.current];
      const nextSprite =
        spritesRef.current[activePoseRef.current] ?? spritesRef.current.rest;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (t < 1 && prevSprite) {
        ctx.globalAlpha = 1 - t;
        ctx.drawImage(prevSprite, 0, 0, canvas.width, canvas.height);
      }
      if (nextSprite) {
        ctx.globalAlpha = t;
        ctx.drawImage(nextSprite, 0, 0, canvas.width, canvas.height);
      }
      ctx.globalAlpha = 1;

      if (t < 1) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [ready, targetPose]);

  // Subtle cursor-following lean inside the Contact section
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 420));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 420));
      setTilt({ x: dx * 8, y: dy * 6 });
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  const handleAvatarTap = () => {
    setBounceKey((k) => k + 1);
    setTapPose('surprised');
    window.setTimeout(() => setTapPose('happy'), 480);
    window.setTimeout(() => setTapPose(null), 1600);
  };

  const glowColor =
    mood === 'whatsapp'
      ? 'rgba(182, 0, 168, 0.34)'
      : mood === 'email'
        ? 'rgba(187, 204, 215, 0.24)'
        : 'rgba(118, 33, 176, 0.20)';

  const captionText =
    mood === 'whatsapp'
      ? "Let's chat on WhatsApp!"
      : mood === 'email'
        ? 'Ready for your brief.'
        : mood === 'details'
          ? 'Reach out anytime.'
          : 'Say hi — tap me!';

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center select-none"
    >
      {/* Ambient studio halo synced to Contact mood */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] rounded-full blur-3xl transition-colors duration-500"
        style={{ background: glowColor }}
      />

      <motion.button
        key={bounceKey}
        type="button"
        onClick={handleAvatarTap}
        aria-label="Interactive Sheshu contact avatar"
        initial={bounceKey > 0 ? { scale: 0.92 } : false}
        animate={{
          y: [0, -10, 0],
          scale: mood === 'whatsapp' ? 1.04 : 1,
          x: tilt.x,
          rotate: tilt.x * 0.45,
        }}
        transition={{
          y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
          scale: { type: 'spring', stiffness: 260, damping: 18 },
          x: { type: 'spring', stiffness: 120, damping: 20 },
          rotate: { type: 'spring', stiffness: 120, damping: 20 },
        }}
        className="relative z-10 cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA] rounded-full"
      >
        <canvas
          ref={canvasRef}
          width={SPRITE_SIZE}
          height={SPRITE_SIZE}
          className="w-[220px] h-[220px] sm:w-[270px] sm:h-[270px] md:w-[310px] md:h-[310px] block"
        />
      </motion.button>

      <span className="relative z-10 -mt-2 text-xs sm:text-sm font-light uppercase tracking-widest text-[#D7E2EA]/60 transition-opacity duration-200">
        {captionText}
      </span>
    </div>
  );
};
