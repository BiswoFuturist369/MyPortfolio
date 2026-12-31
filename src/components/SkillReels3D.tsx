import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { SKILL_REELS, type SkillReelChapter } from '../data/portfolioData';

const TOTAL_SECONDS = SKILL_REELS.reduce((sum, r) => sum + r.durationSec, 0);

interface Pt3D {
  x: number;
  y: number;
  z: number;
  size?: number;
  alpha?: number;
  color?: string;
  label?: string;
}

function project3D(p: Pt3D, w: number, h: number, yaw: number, pitch: number, fov: number) {
  // Rotate Y (yaw)
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;
  // Rotate X (pitch)
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const y2 = p.y * cp - z1 * sp;
  const z2 = p.y * sp + z1 * cp + 3.9;
  const scale = fov / Math.max(0.6, z2);
  return {
    sx: w * 0.5 + x1 * scale,
    sy: h * 0.5 + y2 * scale,
    scale,
    z: z2,
  };
}

function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function SkillReels3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progressSec, setProgressSec] = useState(0);
  const activeRef = useRef<SkillReelChapter>(SKILL_REELS[0]);
  const playingRef = useRef(true);

  useEffect(() => {
    activeRef.current = SKILL_REELS[activeIdx];
  }, [activeIdx]);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  // Video-style auto-advancing timer
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setProgressSec((prev) => {
        const next = prev + 0.1;
        if (next >= TOTAL_SECONDS) {
          setActiveIdx(0);
          return 0;
        }
        // Determine chapter
        let acc = 0;
        for (let i = 0; i < SKILL_REELS.length; i++) {
          acc += SKILL_REELS[i].durationSec;
          if (next < acc) {
            if (i !== activeIdx) setActiveIdx(i);
            break;
          }
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [playing, activeIdx]);

  // Real-time 3D dotted sculpture renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;
    let last = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const drawDot = (sx: number, sy: number, r: number, color: string, alpha: number) => {
      ctx.globalAlpha = Math.max(0.05, Math.min(1, alpha));
      ctx.fillStyle = color;
      ctx.fillRect(sx - r * 0.5, sy - r * 0.5, r, r);
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) * 0.001);
      last = now;
      if (playingRef.current) time += dt;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const reel = activeRef.current;
      const fov = Math.min(w, h) * 0.92;

      ctx.fillStyle = '#07070b';
      ctx.fillRect(0, 0, w, h);

      // Subtle atmospheric glow tinted to active reel
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, Math.max(w, h) * 0.52);
      grad.addColorStop(0, `${reel.accent}1f`);
      grad.addColorStop(0.55, 'rgba(10, 10, 16, 0.04)');
      grad.addColorStop(1, 'rgba(5, 5, 7, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const yaw = time * 0.52;
      const pitch = Math.sin(time * 0.35) * 0.28 + 0.16;

      // Ambient dotted horizon plane
      for (let gx = -5; gx <= 5; gx++) {
        for (let gz = -4; gz <= 4; gz++) {
          const p = project3D({ x: gx * 0.48, y: 1.52, z: gz * 0.48 }, w, h, yaw * 0.15, 0.18, fov);
          drawDot(p.sx, p.sy, 1.8, '#9a9aa6', 0.14);
        }
      }

      if (reel.mode === 'quantum') {
        // Dotted Bloch sphere + rotating entanglement rings + core wave
        const N = 420;
        for (let i = 0; i < N; i++) {
          const phi = Math.acos(1 - (2 * (i + 0.5)) / N);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const ripple = 1 + 0.06 * Math.sin(phi * 6 + time * 3.2);
          const pt: Pt3D = {
            x: Math.sin(phi) * Math.cos(theta) * 1.15 * ripple,
            y: Math.cos(phi) * 1.15 * ripple,
            z: Math.sin(phi) * Math.sin(theta) * 1.15 * ripple,
          };
          const pr = project3D(pt, w, h, yaw, pitch, fov);
          const depth = Math.max(0.15, Math.min(1, (6 - pr.z) / 3.2));
          drawDot(
            pr.sx,
            pr.sy,
            2.2 + depth * 3.2,
            i % 11 === 0 ? '#c084fc' : i % 5 === 0 ? '#ffffff' : reel.accent,
            depth * 0.85
          );
        }
        // Entangled orbital ring
        ctx.strokeStyle = 'rgba(192,132,252,0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
          const a = (i / 90) * Math.PI * 2;
          const pr = project3D({ x: Math.cos(a) * 1.62, y: Math.sin(a) * 0.42, z: Math.sin(a) * 1.55 }, w, h, yaw * 1.4, 0.35, fov);
          if (i === 0) ctx.moveTo(pr.sx, pr.sy);
          else ctx.lineTo(pr.sx, pr.sy);
        }
        ctx.stroke();
        // Second orthogonal state vector
        const qTop = project3D({ x: 0, y: -1.45, z: 0 }, w, h, yaw, pitch, fov);
        const qBot = project3D({ x: 0, y: 1.45, z: 0 }, w, h, yaw, pitch, fov);
        ctx.strokeStyle = 'rgba(244,243,239,0.5)';
        ctx.beginPath();
        ctx.moveTo(qTop.sx, qTop.sy);
        ctx.lineTo(qBot.sx, qBot.sy);
        ctx.stroke();
      } else if (reel.mode === 'blockchain') {
        // 3D chain of 4 dotted wireframe cubes linked by glowing transaction beams
        const centers = [
          { x: -1.35, y: 0.25, z: -0.45 },
          { x: -0.45, y: -0.25, z: 0.35 },
          { x: 0.45, y: 0.2, z: -0.25 },
          { x: 1.35, y: -0.18, z: 0.45 },
        ];
        const edgeIdx = [
          [0, 1], [1, 3], [3, 2], [2, 0],
          [4, 5], [5, 7], [7, 6], [6, 4],
          [0, 4], [1, 5], [2, 6], [3, 7],
        ];
        const projectedCenters = centers.map((c) => project3D(c, w, h, yaw * 0.85, pitch, fov));
        // Link beams
        ctx.strokeStyle = `${reel.accent}88`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let i = 0; i < projectedCenters.length - 1; i++) {
          ctx.moveTo(projectedCenters[i].sx, projectedCenters[i].sy);
          ctx.lineTo(projectedCenters[i + 1].sx, projectedCenters[i + 1].sy);
        }
        ctx.stroke();
        // Cubes made of dots
        centers.forEach((c, ci) => {
          const s = 0.34;
          const verts = [
            [-s, -s, -s], [s, -s, -s], [-s, s, -s], [s, s, -s],
            [-s, -s, s], [s, -s, s], [-s, s, s], [s, s, s],
          ].map(([vx, vy, vz]) =>
            project3D({ x: c.x + vx, y: c.y + vy + Math.sin(time * 2 + ci) * 0.08, z: c.z + vz }, w, h, yaw * 0.85, pitch, fov)
          );
          edgeIdx.forEach(([a, b]) => {
            for (let k = 0; k <= 5; k++) {
              const t = k / 5;
              const sx = verts[a].sx + (verts[b].sx - verts[a].sx) * t;
              const sy = verts[a].sy + (verts[b].sy - verts[a].sy) * t;
              drawDot(sx, sy, k === 0 || k === 5 ? 4.8 : 2.2, k === 0 ? '#ffffff' : reel.accent, 0.85);
            }
          });
        });
        // Pulse dot traveling down the chain
        const pt = (time * 0.65) % (projectedCenters.length - 1);
        const seg = Math.floor(pt);
        const frac = pt - seg;
        const px = projectedCenters[seg].sx + (projectedCenters[seg + 1].sx - projectedCenters[seg].sx) * frac;
        const py = projectedCenters[seg].sy + (projectedCenters[seg + 1].sy - projectedCenters[seg].sy) * frac;
        drawDot(px, py, 9, '#ffffff', 1);
      } else if (reel.mode === 'iot') {
        // Concentric 3D BLE radar dome + pulsing waves + central ESP32 beacon
        for (let ring = 1; ring <= 6; ring++) {
          const rad = ring * 0.28;
          const pulse = ((time * 0.9 + ring * 0.16) % 1);
          const count = 28 + ring * 10;
          for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            const y = Math.sin(pulse * Math.PI) * -0.18 + (ring - 3) * 0.08;
            const pr = project3D({ x: Math.cos(a) * rad, y, z: Math.sin(a) * rad }, w, h, yaw * 0.7, 0.42, fov);
            drawDot(pr.sx, pr.sy, 2.2 + (1 - ring / 7) * 2.4, i % 9 === 0 ? '#f4f3ef' : reel.accent, 0.78 - ring * 0.08);
          }
        }
        // Vertical face-mesh dot pillar rising above beacon
        for (let row = 0; row < 12; row++) {
          const y = -1.15 + row * 0.14;
          const r = Math.sin((row / 11) * Math.PI) * 0.48;
          for (let j = 0; j < 18; j++) {
            const a = (j / 18) * Math.PI * 2 + time * 0.9;
            const pr = project3D({ x: Math.cos(a) * r, y, z: Math.sin(a) * r }, w, h, yaw, 0.24, fov);
            drawDot(pr.sx, pr.sy, 2.6, row % 3 === 0 ? '#a7f3d0' : reel.accent, 0.72);
          }
        }
      } else if (reel.mode === 'ai') {
        // 3D neural constellation graph with streaming pulses
        const nodes: Pt3D[] = [];
        for (let i = 0; i < 42; i++) {
          const a = i * 2.39996;
          const r = 0.45 + (i % 7) * 0.19;
          const y = ((i / 41) - 0.5) * 1.9;
          nodes.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r });
        }
        const projected = nodes.map((n) => project3D(n, w, h, yaw * 0.8, pitch, fov));
        // Edges between nearby nodes
        ctx.lineWidth = 0.9;
        for (let i = 0; i < projected.length; i++) {
          for (let j = i + 1; j < projected.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const dz = nodes[i].z - nodes[j].z;
            const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (d < 0.92) {
              ctx.strokeStyle = `rgba(192,132,252,${0.26 * (1 - d / 0.92)})`;
              ctx.beginPath();
              ctx.moveTo(projected[i].sx, projected[i].sy);
              ctx.lineTo(projected[j].sx, projected[j].sy);
              ctx.stroke();
            }
          }
        }
        projected.forEach((p, idx) => {
          const beat = 1 + 0.35 * Math.sin(time * 3 + idx);
          drawDot(p.sx, p.sy, (idx % 5 === 0 ? 5.6 : 3.4) * beat, idx % 6 === 0 ? '#facc15' : idx % 3 === 0 ? '#f4f3ef' : reel.accent, 0.92);
        });
      } else if (reel.mode === 'security') {
        // 3D dotted torus firewall shield + inner locked sphere
        const R = 1.1;
        const r = 0.42;
        for (let i = 0; i < 34; i++) {
          const u = (i / 34) * Math.PI * 2;
          for (let j = 0; j < 14; j++) {
            const v = (j / 14) * Math.PI * 2 + time * 0.7;
            const x = (R + r * Math.cos(v)) * Math.cos(u);
            const y = r * Math.sin(v);
            const z = (R + r * Math.cos(v)) * Math.sin(u);
            const pr = project3D({ x, y, z }, w, h, yaw * 0.9, 0.48, fov);
            const depth = Math.max(0.18, Math.min(1, (6 - pr.z) / 3.4));
            drawDot(pr.sx, pr.sy, 1.9 + depth * 2.8, j % 4 === 0 ? '#ffffff' : reel.accent, depth * 0.88);
          }
        }
      } else {
        // Languages & Core Stack orbital dotted constellation with labels
        const labels = ['Java', 'Python', 'C++', 'JavaScript', 'Solidity', 'Kotlin', 'Docker', 'Git', 'CI/CD', 'n8n', 'Qiskit', 'Ollama'];
        // Faint core dotted sphere
        for (let i = 0; i < 180; i++) {
          const phi = Math.acos(1 - (2 * (i + 0.5)) / 180);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const pr = project3D(
            { x: Math.sin(phi) * Math.cos(theta) * 0.92, y: Math.cos(phi) * 0.92, z: Math.sin(phi) * Math.sin(theta) * 0.92 },
            w,
            h,
            yaw * 0.6,
            pitch,
            fov
          );
          drawDot(pr.sx, pr.sy, 2.2, '#f4f3ef', 0.32);
        }
        ctx.font = '500 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        labels.forEach((lbl, i) => {
          const phi = Math.acos(1 - (2 * (i + 0.5)) / labels.length);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const pr = project3D(
            { x: Math.sin(phi) * Math.cos(theta) * 1.48, y: Math.cos(phi) * 1.18, z: Math.sin(phi) * Math.sin(theta) * 1.48 },
            w,
            h,
            yaw * 0.55,
            pitch,
            fov
          );
          const a = Math.max(0.28, Math.min(1, (6 - pr.z) / 3.1));
          drawDot(pr.sx, pr.sy, 4.5, '#f5df4d', a);
          ctx.globalAlpha = a;
          ctx.fillStyle = '#f4f3ef';
          ctx.fillText(lbl, pr.sx, pr.sy - 10);
        });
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

  const jumpToChapter = (idx: number) => {
    setActiveIdx(idx);
    let offset = 0;
    for (let i = 0; i < idx; i++) offset += SKILL_REELS[i].durationSec;
    setProgressSec(offset);
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const sec = ratio * TOTAL_SECONDS;
    setProgressSec(sec);
    let acc = 0;
    for (let i = 0; i < SKILL_REELS.length; i++) {
      acc += SKILL_REELS[i].durationSec;
      if (sec <= acc) {
        setActiveIdx(i);
        break;
      }
    }
  };

  const active = SKILL_REELS[activeIdx];
  const progressPct = (progressSec / TOTAL_SECONDS) * 100;

  return (
    <section
      id="skills-reel"
      className="relative w-full border-b border-[#f4f3ef]/10 bg-[#050507] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9a9aa6]">
              Chapter 03 — 3D Animated Skill Reels
            </p>
            <h2 className="mt-3 font-editorial text-5xl leading-[0.95] text-[#f4f3ef] md:text-7xl">
              Crafted in motion
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9a9aa6]">
            Six real-time 3D dotted sculptures visualizing my engineering disciplines — play through like a showreel, scrub the timeline, or select any chapter.
          </p>
        </div>

        {/* Chapter selector tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {SKILL_REELS.map((reel, idx) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => jumpToChapter(idx)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition ${
                idx === activeIdx
                  ? 'border-[#f4f3ef] bg-[#f4f3ef] text-[#050507]'
                  : 'border-[#f4f3ef]/15 bg-[#0b0b10] text-[#9a9aa6] hover:border-[#f4f3ef]/45 hover:text-[#f4f3ef]'
              }`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: idx === activeIdx ? '#050507' : reel.accent }}
              />
              <span>{reel.index}</span>
              <span>{reel.shortTitle}</span>
            </button>
          ))}
        </div>

        {/* Cinema Stage Video Frame */}
        <div className="mt-6 overflow-hidden rounded-xl border border-[#f4f3ef]/15 bg-[#07070b] shadow-[0_30px_100px_rgba(0,0,0,0.75)]">
          <div className="relative aspect-[16/9] min-h-[420px] w-full overflow-hidden">
            <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

            {/* Top frame metadata */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-6 py-5 md:px-8">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#d4d3ce]/85">
                <span
                  className="h-2 w-2 animate-pulse rounded-full"
                  style={{ backgroundColor: active.accent }}
                />
                <span>REEL {active.index} / 06</span>
                <span className="hidden sm:inline">· LIVE 3D CANVAS</span>
              </div>
              <div className="rounded-full border border-[#f4f3ef]/15 bg-[#050507]/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4d3ce] backdrop-blur-md">
                {formatTime(progressSec)} / {formatTime(TOTAL_SECONDS)}
              </div>
            </div>

            {/* Bottom kinetic typography overlay */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050507]/95 via-[#050507]/55 to-transparent px-6 pb-8 pt-16 md:px-10 md:pb-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
                >
                  <div className="max-w-2xl">
                    <span
                      className="font-mono text-[11px] uppercase tracking-[0.22em]"
                      style={{ color: active.accent }}
                    >
                      {active.title}
                    </span>
                    <h3 className="mt-2 font-editorial text-3xl leading-[1.02] text-[#f4f3ef] md:text-5xl">
                      {active.headline}
                    </h3>
                    <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#b8b8c4] md:text-sm">
                      {active.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-6 border-l border-[#f4f3ef]/15 pl-5">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6]">
                        {active.statA.label}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#f4f3ef]">
                        {active.statA.value}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6]">
                        {active.statB.label}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#f4f3ef]">
                        {active.statB.value}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Player Controls & Scrubber Bar (echoing video chrome) */}
          <div className="flex flex-col gap-3 border-t border-[#f4f3ef]/10 bg-[#050507] px-5 py-4 md:flex-row md:items-center md:px-8">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => jumpToChapter((activeIdx - 1 + SKILL_REELS.length) % SKILL_REELS.length)}
                aria-label="Previous reel chapter"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f3ef]/15 text-[#d4d3ce] transition hover:border-[#f4f3ef] hover:text-white"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause 3D reel' : 'Play 3D reel'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f3ef] text-[#050507] transition hover:bg-[#f5df4d]"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => jumpToChapter((activeIdx + 1) % SKILL_REELS.length)}
                aria-label="Next reel chapter"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f3ef]/15 text-[#d4d3ce] transition hover:border-[#f4f3ef] hover:text-white"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Interactive scrubber timeline */}
            <div
              onClick={handleScrub}
              role="progressbar"
              aria-valuenow={Math.round(progressPct)}
              aria-valuemin={0}
              aria-valuemax={100}
              className="relative h-2 flex-1 cursor-pointer overflow-hidden rounded-full bg-[#1a1a22]"
            >
              <div
                className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-100"
                style={{
                  width: `${progressPct}%`,
                  background: `linear-gradient(90deg, ${active.accent}, #f4f3ef)`,
                }}
              />
            </div>

            {/* Tech tags preview */}
            <div className="hidden flex-wrap items-center gap-1.5 xl:flex">
              {active.tags.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#f4f3ef]/10 bg-[#0d0d13] px-2.5 py-0.5 font-mono text-[10px] text-[#b8b8c4]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
