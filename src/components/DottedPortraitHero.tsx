import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface MosaicDot {
  nx: number;
  ny: number;
  val: number;
  core: number;
  startX: number;
  startY: number;
  startZ: number;
  phase: number;
  sizeFactor: number;
}

interface MosaicPayload {
  w: number;
  h: number;
  points: [number, number, number, number, number, number, number][];
}

interface DottedPortraitHeroProps {
  ready: boolean;
  onExploreWork: () => void;
}

export function DottedPortraitHero({ ready, onExploreWork }: DottedPortraitHeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    let dots: MosaicDot[] = [];
    let stars: { x: number; y: number; z: number; s: number; a: number }[] = [];
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerNormX = 0;
    let pointerNormY = 0;
    let scrollProgress = 0;
    let assemblyStart = performance.now();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Subtle monochrome ambient dust/shadow dots
    stars = Array.from({ length: 180 }, () => ({
      x: (Math.random() - 0.5) * 2.2,
      y: (Math.random() - 0.5) * 2.0,
      z: Math.random() * 1.4 + 0.2,
      s: Math.random() < 0.14 ? 2.2 : Math.random() * 1.4 + 0.6,
      a: Math.random() * 0.35 + 0.08,
    }));

    fetch('/portrait-mosaic-data.json')
      .then((res) => res.json())
      .then((data: MosaicPayload) => {
        dots = data.points.map(([nx, ny, val, _r, _g, _b, core], i) => {
          const seed = (i * 9301 + 49297) % 233280;
          const rnd = seed / 233280;
          const angle = rnd * Math.PI * 2;
          const spread = 0.65 + (i % 17) * 0.08;
          return {
            nx,
            ny,
            val,
            core,
            startX: Math.cos(angle) * spread,
            startY: Math.sin(angle) * spread - 0.2,
            startZ: 1.5 + rnd * 2.8,
            phase: rnd * Math.PI * 2,
            sizeFactor: core === 1 ? 0.72 + rnd * 0.32 : 0.6 + rnd * 0.42,
          };
        });
        assemblyStart = performance.now();
      })
      .catch(() => {});

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerNormX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerNormY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const h = window.innerHeight || 1;
      scrollProgress = Math.max(0, Math.min(1.3, window.scrollY / (h * 0.95)));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const drawOrbitalCurves = (w: number, h: number, t: number, scatter: number) => {
      const alpha = Math.max(0, (1 - scatter * 1.4) * 0.24);
      if (alpha <= 0.01) return;
      ctx.save();
      ctx.strokeStyle = `rgba(244, 243, 239, ${alpha})`;
      ctx.lineWidth = 1;

      ctx.beginPath();
      const lx = w * 0.14 + Math.sin(t * 0.35) * 18;
      const ly = h * 0.62 + Math.cos(t * 0.28) * 12;
      ctx.moveTo(w * 0.02, h * 0.78);
      ctx.bezierCurveTo(lx - 40, ly + 80, lx + 70, ly - 90, w * 0.31, h * 0.18 + Math.sin(t * 0.4) * 22);
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = `rgba(244, 243, 239, ${alpha * 0.72})`;
      ctx.moveTo(w * 0.66, h * 0.15 + Math.cos(t * 0.32) * 18);
      ctx.bezierCurveTo(
        w * 0.78,
        h * 0.02,
        w * 0.88 + Math.sin(t * 0.25) * 22,
        h * 0.38,
        w * 0.99,
        h * 0.34 + Math.cos(t * 0.42) * 16
      );
      ctx.stroke();

      const ct = (t * 0.14) % 1;
      const cx = (1 - ct) * w * 0.04 + ct * w * 0.31;
      const cy = (1 - ct) * h * 0.75 + ct * h * 0.21 + Math.sin(ct * Math.PI) * -80;
      ctx.fillStyle = `rgba(244,243,239,${alpha * 2.1})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const t = now * 0.001;

      ctx.fillStyle = '#050507';
      ctx.fillRect(0, 0, w, h);

      // Soft monochrome ambient spotlight behind shadow-dot portrait
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.38, 20, w * 0.5, h * 0.42, Math.max(w, h) * 0.46);
      grad.addColorStop(0, 'rgba(244, 243, 239, 0.055)');
      grad.addColorStop(0.55, 'rgba(18, 18, 24, 0.02)');
      grad.addColorStop(1, 'rgba(5, 5, 7, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Ambient drifting dust
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const driftX = s.x + Math.sin(t * 0.18 + i) * 0.03 - pointerNormX * 0.04 * s.z;
        const driftY = s.y + Math.cos(t * 0.15 + i * 1.3) * 0.025 - pointerNormY * 0.03 * s.z;
        const px = w * 0.5 + driftX * w * 0.52;
        const py = h * 0.48 + driftY * h * 0.52 - scrollProgress * 110 * s.z;
        if (px < -10 || px > w + 10 || py < -10 || py > h + 10) continue;
        const twinkle = 0.65 + 0.35 * Math.sin(t * 1.6 + i);
        ctx.globalAlpha = s.a * twinkle;
        ctx.fillStyle = '#d4d3ce';
        ctx.fillRect(px, py, s.s, s.s);
      }
      ctx.globalAlpha = 1;

      const scatter = Math.min(1, scrollProgress * 1.15);
      drawOrbitalCurves(w, h, t, scatter);

      // Continuous seamless loop cycle:
      // 0.0 - 1.8s: Assemble in from deep space
      // 1.8 - 5.2s: Hold sharp portrait with subtle breathing shimmer
      // 5.2 - 6.8s: Dissolve smoothly outward into drifting space
      // 6.8 - 7.5s: Pause scattered, then loop back to assemble
      const LOOP_SECONDS = 7.5;
      const cycleT = ((now - assemblyStart) * 0.001) % LOOP_SECONDS;
      let easeIn = 1;
      let disperseLoop = 0;
      if (cycleT < 1.8) {
        const p = cycleT / 1.8;
        easeIn = 1 - Math.pow(1 - p, 3.2);
      } else if (cycleT < 5.2) {
        easeIn = 1;
      } else if (cycleT < 6.8) {
        const p = (cycleT - 5.2) / 1.6;
        disperseLoop = Math.pow(p, 2.0);
        easeIn = 1 - disperseLoop;
      } else {
        easeIn = 0;
        disperseLoop = 1;
      }

      const portraitH = Math.min(h * 1.04, w * 1.18, 920);
      const portraitW = portraitH * (92 / 128);
      const offsetX = w * 0.5 - portraitW * 0.5 + pointerNormX * 14;
      const offsetY = Math.max(-24, h * 0.01) + pointerNormY * 8;
      const baseCell = portraitW / 92;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const targetX = offsetX + d.nx * portraitW;
        const targetY = offsetY + d.ny * portraitH;

        const invAssemble = 1 - easeIn;
        const swirlAngle = t * 0.45 + d.phase;
        let x =
          targetX +
          (d.startX * w * 0.52 + Math.cos(swirlAngle) * 28 * disperseLoop) * invAssemble;
        let y =
          targetY +
          (d.startY * h * 0.52 + Math.sin(swirlAngle) * 22 * disperseLoop) * invAssemble;

        // Scroll-driven warp burst into 3D space
        if (scatter > 0.002) {
          const dx = targetX - w * 0.5;
          const dy = targetY - h * 0.42;
          const warpPow = Math.pow(scatter, 1.55);
          x += dx * warpPow * (2.6 + d.startZ * 1.45);
          y += dy * warpPow * (2.4 + d.startZ * 1.2) - warpPow * 120 * (0.4 + d.ny);
        }

        // Subtle cursor magnetic ripple when assembled
        if (scatter < 0.45 && easeIn > 0.55) {
          const mx = x - pointerX;
          const my = y - pointerY;
          const md = Math.sqrt(mx * mx + my * my);
          if (md < 120 && md > 0.5) {
            const push = (1 - md / 120) * 16 * (1 - scatter * 2);
            x += (mx / md) * push;
            y += (my / md) * push;
          }
        }

        if (x < -30 || x > w + 30 || y < -30 || y > h + 30) continue;

        const shimmer = 0.88 + 0.12 * Math.sin(t * 2.0 + d.phase);
        const loopFade = 0.25 + 0.75 * easeIn;
        const fadeOut = Math.max(0.1, (1 - scatter * 0.72) * loopFade);

        // Crisp sculptural halftone squares with dark gaps matching GrabCut preview & reference video
        const maxGapSz = baseCell * 0.8;
        if (d.core === 1) {
          const dotSz = Math.max(1.6, Math.min(maxGapSz, baseCell * (0.28 + d.val * 0.56) * (1 + scatter * 0.45)));
          const tone = Math.round(115 + d.val * 140);
          ctx.globalAlpha = Math.min(0.98, (0.42 + d.val * 0.56) * shimmer * fadeOut);
          ctx.fillStyle = `rgb(${tone}, ${tone}, ${Math.min(255, tone + 4)})`;
          ctx.fillRect(x - dotSz * 0.5, y - dotSz * 0.5, dotSz, dotSz);
        } else {
          const dotSz = Math.max(1.0, Math.min(maxGapSz * 0.78, baseCell * (0.14 + d.val * 0.46) * (1 + scatter * 0.35)));
          const tone = Math.round(78 + d.val * 155);
          ctx.globalAlpha = Math.min(0.9, (0.24 + d.val * 0.62) * fadeOut);
          ctx.fillStyle = `rgb(${tone}, ${tone}, ${Math.min(255, tone + 5)})`;
          ctx.fillRect(x - dotSz * 0.5, y - dotSz * 0.5, dotSz, dotSz);
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    if (ready) {
      assemblyStart = performance.now();
    }
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [ready]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[680px] w-full flex-col justify-between overflow-hidden bg-[#050507]"
    >
      {/* Interactive Shadow-Dot Portrait Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Top minimal floating header */}
      <header className="relative z-20 flex w-full items-center justify-between px-6 pt-6 md:px-12">
        <a
          href="#top"
          className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#f4f3ef]/85 transition hover:text-white"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center border border-[#f4f3ef]/25 bg-[#050507]/70 text-[10px] font-semibold backdrop-blur-sm transition group-hover:border-[#f4f3ef]">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.location}</span>
        </a>

        <nav className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9a9aa6] md:flex">
          <a href="#cosmos" className="transition hover:text-[#f4f3ef]">
            Cosmos
          </a>
          <a href="#work" className="transition hover:text-[#f4f3ef]">
            Work
          </a>
          <a href="#journey" className="transition hover:text-[#f4f3ef]">
            Journey
          </a>
          <a href="#contact" className="transition hover:text-[#f4f3ef]">
            Contact
          </a>
        </nav>

        <div className="w-7" />
      </header>

      {/* Subtle bottom vignette to anchor monumental serif title */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-72 bg-gradient-to-t from-[#050507] via-[#050507]/72 to-transparent" />

      {/* Bottom editorial overlay */}
      <div className="relative z-20 flex w-full flex-col justify-end gap-5 px-6 pb-5 md:px-12 md:pb-7">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md text-[13px] leading-relaxed text-[#d4d3ce]/85 md:text-[14px]"
          >
            {PROFILE.heroLead}
          </motion.p>

          <motion.button
            type="button"
            onClick={onExploreWork}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#f4f3ef]/25 bg-[#0a0a0f]/75 px-5 py-2.5 text-[12px] font-medium text-[#f4f3ef] backdrop-blur-md transition hover:border-[#f4f3ef] hover:bg-[#f4f3ef] hover:text-[#050507]"
          >
            <span>Explore the work</span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current transition-transform group-hover:translate-y-0.5">
              <ArrowDown className="h-3 w-3" />
            </span>
          </motion.button>
        </div>

        {/* Continuously looping per-letter animated editorial name */}
        <h1
          aria-label={PROFILE.name}
          className="font-editorial flex select-none justify-center whitespace-nowrap text-center text-[clamp(2.9rem,11.2vw,11.4rem)] leading-[0.86] tracking-[-0.03em] text-[#f4f3ef]"
        >
          {PROFILE.name.split('').map((ch, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0.15, y: 18, filter: 'blur(4px)' }}
              animate={{
                opacity: [0.22, 1, 1, 0.22],
                y: [14, 0, 0, -10],
                filter: ['blur(3px)', 'blur(0px)', 'blur(0px)', 'blur(3px)'],
              }}
              transition={{
                duration: 7.5,
                delay: i * 0.055,
                repeat: Infinity,
                repeatDelay: 0.15,
                times: [0, 0.18, 0.78, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </h1>
      </div>
    </section>
  );
}
