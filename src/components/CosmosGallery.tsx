import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface CosmosGalleryProps {
  onSelectProject: (project: ProjectItem) => void;
  activeProjectId: string | null;
}

const TILE_COLORS = [
  '#f5df4d',
  '#38bdf8',
  '#a855f7',
  '#10b981',
  '#fb7185',
  '#f97316',
  '#60a5fa',
  '#f4f3ef',
  '#94a3b8',
  '#c084fc',
];

export function CosmosGallery({ onSelectProject, activeProjectId }: CosmosGalleryProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [focusIndex, setFocusIndex] = useState(0);
  const focusRef = useRef(0);
  const smoothZRef = useRef(0);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    focusRef.current = focusIndex;
  }, [focusIndex]);

  // 3D drifting background micro-tile cosmos canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const tileCount = 340;
    const tiles = Array.from({ length: tileCount }, (_, i) => {
      const seed = (i * 48271) % 2147483647;
      const r1 = (seed % 1000) / 1000;
      const r2 = ((seed * 3) % 1000) / 1000;
      const r3 = ((seed * 7) % 1000) / 1000;
      return {
        x: (r1 - 0.5) * 2.4,
        y: (r2 - 0.5) * 1.9,
        z: r3 * 4.5 + 0.25,
        size: r1 > 0.88 ? 14 : r1 > 0.68 ? 9 : 4.5,
        color: r2 > 0.3 ? TILE_COLORS[i % TILE_COLORS.length] : '#e2e8f0',
        alpha: 0.22 + r3 * 0.62,
        speed: 0.0005 + (i % 5) * 0.00018,
      };
    });

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.fillStyle = '#050507';
      ctx.fillRect(0, 0, w, h);

      // Subtle central depth glow
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.55);
      glow.addColorStop(0, 'rgba(99, 102, 241, 0.065)');
      glow.addColorStop(0.55, 'rgba(15, 23, 42, 0.03)');
      glow.addColorStop(1, 'rgba(5, 5, 7, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      smoothZRef.current += (focusRef.current * 0.58 - smoothZRef.current) * 0.065;

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        let z = (t.z - smoothZRef.current * 0.55) % 4.6;
        if (z < 0.2) z += 4.6;
        if (z > 4.6) z -= 4.6;
        t.z -= t.speed;
        if (t.z < 0.2) t.z = 4.6;

        const fov = 1.05 / z;
        const sx = w * 0.5 + t.x * w * 0.48 * fov;
        const sy = h * 0.5 + t.y * h * 0.48 * fov;
        if (sx < -24 || sx > w + 24 || sy < -24 || sy > h + 24) continue;

        const sz = Math.max(1.5, Math.min(24, t.size * fov * 0.72));
        ctx.globalAlpha = Math.min(0.92, t.alpha * Math.min(1, fov * 1.1) * Math.min(1, (4.7 - z) * 0.5));
        ctx.fillStyle = t.color;
        ctx.fillRect(sx - sz * 0.5, sy - sz * 0.5, sz, sz * (t.size > 10 ? 0.78 : 1));
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const stepFocus = (dir: number) => {
    setFocusIndex((prev) => (prev + dir + PROJECTS.length) % PROJECTS.length);
  };

  const activeProject = PROJECTS[focusIndex];

  return (
    <section
      id="cosmos"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden border-y border-[#f4f3ef]/10 bg-[#050507]"
    >
      {/* Live 3D floating micro-tiles cosmos */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Top metadata bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 px-6 pt-8 md:px-12">
        <div className="flex items-center gap-3">
          <Sparkles className="h-3.5 w-3.5 text-[#f5df4d]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9a9aa6]">
            Chapter 01 — 3D Project Cosmos
          </span>
        </div>

        <div className="flex items-center gap-2">
          {PROJECTS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setFocusIndex(idx)}
              aria-label={`Focus ${p.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === focusIndex
                  ? 'w-8 bg-[#f4f3ef]'
                  : 'w-2 bg-[#f4f3ef]/25 hover:bg-[#f4f3ef]/55'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Central 3D Floating Card Ring */}
      <div className="relative z-20 mx-auto flex h-[58vh] min-h-[420px] w-full max-w-6xl items-center justify-center px-6">
        {PROJECTS.map((project, idx) => {
          const total = PROJECTS.length;
          let rel = idx - focusIndex;
          if (rel > total / 2) rel -= total;
          if (rel < -total / 2) rel += total;

          const isCenter = rel === 0;
          const isVisible = Math.abs(rel) <= 2;
          if (!isVisible) return null;

          const xShift = rel * 270;
          const yShift = Math.abs(rel) === 1 ? (rel > 0 ? -36 : 36) : rel * 18;
          const scale = isCenter ? 1 : Math.abs(rel) === 1 ? 0.66 : 0.42;
          const opacity = isCenter ? 1 : Math.abs(rel) === 1 ? 0.56 : 0.22;
          const zIndex = 30 - Math.abs(rel) * 10;

          return (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => {
                if (isCenter) {
                  onSelectProject(project);
                } else {
                  setFocusIndex(idx);
                }
              }}
              animate={{
                x: xShift,
                y: yShift,
                scale,
                opacity,
                rotateY: rel * -12,
              }}
              transition={{ type: 'spring', stiffness: 190, damping: 24 }}
              style={{ zIndex }}
              className={`group absolute flex w-[min(78vw,460px)] flex-col overflow-hidden rounded-lg border text-left shadow-[0_30px_90px_rgba(0,0,0,0.85)] transition-colors ${
                isCenter
                  ? activeProjectId === project.id
                    ? 'border-[#f5df4d] ring-1 ring-[#f5df4d]/50'
                    : 'border-[#f4f3ef]/35 hover:border-[#f4f3ef]'
                  : 'border-[#f4f3ef]/15 hover:border-[#f4f3ef]/45'
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ProjectArtwork project={project} compact={!isCenter} />
              </div>
              <div className="flex items-center justify-between bg-[#0a0a0e]/95 px-5 py-3.5 backdrop-blur-md">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6]">
                    <span>{project.index}</span>
                    <span>·</span>
                    <span>{project.category}</span>
                  </div>
                  <div className="mt-0.5 text-base font-medium text-[#f4f3ef]">
                    {project.title}
                  </div>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f4f3ef]/20 text-[#f4f3ef] transition group-hover:bg-[#f4f3ef] group-hover:text-[#050507]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          );
        })}

        {/* Floating Prev / Next controls */}
        <button
          type="button"
          onClick={() => stepFocus(-1)}
          aria-label="Previous project"
          className="absolute left-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#f4f3ef]/20 bg-[#050507]/80 text-[#f4f3ef] backdrop-blur-md transition hover:border-[#f4f3ef] hover:bg-[#f4f3ef] hover:text-[#050507] md:left-8"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => stepFocus(1)}
          aria-label="Next project"
          className="absolute right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#f4f3ef]/20 bg-[#050507]/80 text-[#f4f3ef] backdrop-blur-md transition hover:border-[#f4f3ef] hover:bg-[#f4f3ef] hover:text-[#050507] md:right-8"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom HUD bar echoing reference video */}
      <div className="relative z-20 flex flex-col justify-between gap-4 border-t border-[#f4f3ef]/10 bg-[#050507]/80 px-6 py-5 backdrop-blur-md sm:flex-row sm:items-center md:px-12">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a9aa6]">
            {activeProject.index}
          </span>
          <button
            type="button"
            onClick={() => onSelectProject(activeProject)}
            className="font-editorial text-3xl text-[#f4f3ef] transition hover:text-[#f5df4d] md:text-4xl"
          >
            {activeProject.title}
          </button>
          <span className="hidden text-xs text-[#9a9aa6] lg:inline">
            Click card to inspect case study
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9a9aa6]">
            {focusIndex + 1} of {PROJECTS.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectProject(activeProject)}
            className="rounded-full bg-[#f4f3ef] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#050507] transition hover:bg-[#f5df4d]"
          >
            Open Case Study
          </button>
          <a
            href="#top"
            className="hidden rounded-full border border-[#f4f3ef]/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f4f3ef] transition hover:border-[#f4f3ef] sm:inline-flex"
          >
            Back to top
          </a>
        </div>
      </div>
    </section>
  );
}
