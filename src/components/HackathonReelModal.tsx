import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { HackathonEntry } from '../data/portfolioData';

interface HackathonReelModalProps {
  hackathon: HackathonEntry | null;
  onClose: () => void;
}

const SLIDE_MS = 3800;

// Web Audio API cinematic ambient music generator (zero external asset failures)
function createReelMusic(mood: HackathonEntry['musicMood']) {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, ctx.currentTime);
  master.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 1.2);
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(mood === 'cyber' ? 1200 : mood === 'victory' ? 1600 : 950, ctx.currentTime);
  filter.Q.setValueAtTime(1.5, ctx.currentTime);
  filter.connect(master);

  const chords: Record<HackathonEntry['musicMood'], number[][]> = {
    cyber: [
      [130.81, 196.0, 233.08, 311.13], // Cm7
      [116.54, 174.61, 220.0, 293.66], // Bbmaj7
      [103.83, 155.56, 207.65, 261.63], // Abmaj7
      [98.0, 146.83, 196.0, 246.94], // G7
    ],
    victory: [
      [146.83, 220.0, 293.66, 369.99], // Dmaj7
      [110.0, 164.81, 220.0, 277.18], // A
      [123.47, 185.0, 246.94, 293.66], // Bm7
      [98.0, 146.83, 196.0, 246.94], // G
    ],
    midnight: [
      [110.0, 164.81, 196.0, 261.63], // Am7
      [87.31, 130.81, 164.81, 220.0], // Fmaj7
      [130.81, 196.0, 246.94, 329.63], // Cmaj7
      [98.0, 146.83, 196.0, 246.94], // G
    ],
  };

  const progression = chords[mood];
  let chordStep = 0;
  let arpStep = 0;
  const activeOscs: OscillatorNode[] = [];

  const playPadChord = () => {
    const now = ctx.currentTime;
    const notes = progression[chordStep % progression.length];
    chordStep++;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq * (idx === 0 ? 0.5 : 1), now);
      osc.detune.setValueAtTime((idx - 1.5) * 4, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.24 : 0.085, now + 0.85);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.1);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + 4.2);
      activeOscs.push(osc);
    });
  };

  const playArpNote = () => {
    const now = ctx.currentTime;
    const notes = progression[(Math.max(0, chordStep - 1)) % progression.length];
    const freq = notes[arpStep % notes.length] * (arpStep % 2 === 0 ? 2 : 4);
    arpStep++;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(mood === 'victory' ? 0.065 : 0.045, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
    osc.connect(gain);
    gain.connect(filter);
    osc.start(now);
    osc.stop(now + 0.75);
  };

  playPadChord();
  playArpNote();
  const chordTimer = window.setInterval(playPadChord, 3800);
  const arpTimer = window.setInterval(playArpNote, mood === 'cyber' ? 420 : mood === 'victory' ? 380 : 520);

  return {
    setMuted(muted: boolean) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(muted ? 0.0001 : 0.22, ctx.currentTime, 0.12);
    },
    pause() {
      if (ctx.state === 'running') ctx.suspend().catch(() => {});
    },
    resume() {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    },
    stop() {
      window.clearInterval(chordTimer);
      window.clearInterval(arpTimer);
      try {
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      } catch {
        // ignore
      }
      window.setTimeout(() => {
        ctx.close().catch(() => {});
      }, 220);
    },
  };
}

export function HackathonReelModal({ hackathon, onClose }: HackathonReelModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const musicRef = useRef<ReturnType<typeof createReelMusic> | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Start synthesized cinematic soundtrack whenever modal opens
  useEffect(() => {
    if (!hackathon) return;
    setSlideIdx(0);
    setElapsedMs(0);
    setPlaying(true);

    try {
      const music = createReelMusic(hackathon.musicMood);
      music.setMuted(muted);
      musicRef.current = music;
    } catch {
      musicRef.current = null;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setSlideIdx((p) => (p + 1) % hackathon.photos.length);
        setElapsedMs(0);
      }
      if (e.key === 'ArrowLeft') {
        setSlideIdx((p) => (p - 1 + hackathon.photos.length) % hackathon.photos.length);
        setElapsedMs(0);
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      musicRef.current?.stop();
      musicRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hackathon]);

  useEffect(() => {
    musicRef.current?.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    if (!musicRef.current) return;
    if (playing) musicRef.current.resume();
    else musicRef.current.pause();
  }, [playing]);

  // Auto-advance slideshow reel timer
  useEffect(() => {
    if (!hackathon || !playing) return;
    const step = 60;
    const id = window.setInterval(() => {
      setElapsedMs((prev) => {
        const next = prev + step;
        if (next >= SLIDE_MS) {
          setSlideIdx((s) => (s + 1) % hackathon.photos.length);
          return 0;
        }
        return next;
      });
    }, step);
    return () => window.clearInterval(id);
  }, [hackathon, playing]);

  // Floating cinematic light embers canvas over the slideshow
  useEffect(() => {
    if (!hackathon) return;
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const embers = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(Math.random() * 0.6 + 0.25),
      r: Math.random() * 2.2 + 0.8,
      a: Math.random() * 0.55 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const e of embers) {
        e.x += e.vx;
        e.y += e.vy;
        if (e.y < -10) {
          e.y = canvas.height + 10;
          e.x = Math.random() * canvas.width;
        }
        ctx.globalAlpha = e.a;
        ctx.fillStyle = hackathon.accent;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [hackathon]);

  return (
    <AnimatePresence>
      {hackathon && (
        <motion.div
          key="hackathon-reel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[90] flex flex-col justify-between overflow-hidden bg-[#040406]"
        >
          {/* Floating cinematic particles */}
          <canvas
            ref={particleCanvasRef}
            className="pointer-events-none absolute inset-0 z-20 opacity-65"
          />

          {/* Top progress bar segments */}
          <div className="relative z-30 flex items-center gap-1.5 px-5 pt-4 md:px-10">
            {hackathon.photos.map((_, i) => {
              const fill =
                i < slideIdx ? 100 : i === slideIdx ? Math.min(100, (elapsedMs / SLIDE_MS) * 100) : 0;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setSlideIdx(i);
                    setElapsedMs(0);
                  }}
                  aria-label={`Jump to photo ${i + 1}`}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/20"
                >
                  <div
                    className="h-full rounded-full transition-[width] duration-75"
                    style={{ width: `${fill}%`, backgroundColor: hackathon.accent }}
                  />
                </button>
              );
            })}
          </div>

          {/* Header overlay */}
          <div className="relative z-30 flex items-center justify-between px-5 pt-4 md:px-10">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#d4d3ce]">
                <span
                  className="h-2 w-2 animate-pulse rounded-full"
                  style={{ backgroundColor: hackathon.accent }}
                />
                <span>{hackathon.year}</span>
                <span>·</span>
                <span>{hackathon.award}</span>
                <span>·</span>
                <span>
                  {slideIdx + 1} / {hackathon.photos.length}
                </span>
              </div>
              <h3 className="mt-1 font-editorial text-3xl text-white md:text-5xl">
                {hackathon.event}
              </h3>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute music' : 'Mute music'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:border-white"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause reel' : 'Play reel'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#050507] transition hover:bg-[#f5df4d]"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close reel"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition hover:bg-white hover:text-[#050507]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Full-bleed Ken Burns animated photo stage */}
          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${hackathon.id}-${slideIdx}`}
                initial={{ opacity: 0, scale: 1.12, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1.0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.08, filter: 'blur(8px)' }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex items-center justify-center p-4 md:p-10"
              >
                {/* Blurred ambient backdrop of the same photo */}
                <img
                  src={hackathon.photos[slideIdx].src}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-28 blur-3xl"
                />

                {/* Sharp animated foreground photo */}
                <motion.img
                  src={hackathon.photos[slideIdx].src}
                  alt={hackathon.photos[slideIdx].caption}
                  initial={{ scale: 1.0, x: slideIdx % 2 === 0 ? -12 : 12 }}
                  animate={{ scale: 1.06, x: slideIdx % 2 === 0 ? 12 : -12 }}
                  transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                  className="relative z-10 max-h-[68vh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Prev / Next arrows */}
            <button
              type="button"
              onClick={() => {
                setSlideIdx((p) => (p - 1 + hackathon.photos.length) % hackathon.photos.length);
                setElapsedMs(0);
              }}
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-white hover:text-black md:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setSlideIdx((p) => (p + 1) % hackathon.photos.length);
                setElapsedMs(0);
              }}
              aria-label="Next photo"
              className="absolute right-4 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-white hover:text-black md:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom caption & thumbnail filmstrip */}
          <div className="relative z-30 flex flex-col items-center justify-between gap-4 border-t border-white/10 bg-[#050507]/85 px-5 py-4 backdrop-blur-md md:flex-row md:px-10">
            <AnimatePresence mode="wait">
              <motion.p
                key={`cap-${slideIdx}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="text-center text-sm text-[#e5e4df] md:text-left"
              >
                {hackathon.photos[slideIdx].caption}
              </motion.p>
            </AnimatePresence>

            <div className="flex items-center gap-2 overflow-x-auto">
              {hackathon.photos.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => {
                    setSlideIdx(idx);
                    setElapsedMs(0);
                  }}
                  className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-md border transition ${
                    idx === slideIdx
                      ? 'scale-105 border-white ring-1 ring-white/50'
                      : 'border-white/15 opacity-50 hover:opacity-90'
                  }`}
                >
                  <img src={photo.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
