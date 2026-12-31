import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PHRASES: { line1: string; line2: string; sub: string }[] = [
  { line1: 'CINEMATIC', line2: 'STORIES', sub: 'CRAFTING MOTION, DEPTH & EMOTION' },
  { line1: 'QUANTUM', line2: 'SYSTEMS', sub: 'NEQR ENCRYPTION · QISKIT RESEARCH' },
  { line1: 'WEB3', line2: 'ARCHITECT', sub: 'SMART CONTRACTS · TRUSTLESS APPS' },
  { line1: 'FIERCEST', line2: 'BUILDER', sub: 'PWC TOP 30 · NIRMAN #2 · HACKATRON' },
];

export function KineticWritingBanner() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIdx((p) => (p + 1) % PHRASES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  const current = PHRASES[idx];

  const renderAnimatedLine = (text: string, delayOffset: number) => (
    <div className="flex flex-wrap justify-center gap-x-[0.04em]">
      {text.split('').map((ch, i) => (
        <motion.span
          key={`${idx}-${text}-${i}`}
          initial={{ opacity: 0, y: 34, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -28, filter: 'blur(10px)' }}
          transition={{
            duration: 0.58,
            delay: delayOffset + i * 0.032,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block bg-clip-text text-transparent"
          style={{
            backgroundImage:
              'linear-gradient(122deg, #f59e0b 0%, #fde68a 26%, #e0f2fe 54%, #38bdf8 78%, #1d4ed8 100%)',
            backgroundSize: '260% 260%',
            backgroundPosition: `${(i * 14 + idx * 35) % 100}% 50%`,
          }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </div>
  );

  return (
    <section className="relative flex min-h-[54vh] w-full flex-col items-center justify-center overflow-hidden border-b border-[#f4f3ef]/10 bg-[#050507] px-4 py-24 md:py-32">
      {/* Dramatic warm amber + electric sky ambient light inspired by reference writing animation */}
      <motion.div
        animate={{ opacity: [0.28, 0.45, 0.28], scale: [1, 1.08, 1] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-amber-500/25 blur-[130px]"
      />
      <motion.div
        animate={{ opacity: [0.24, 0.42, 0.24], scale: [1.05, 0.96, 1.05] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-sky-500/28 blur-[130px]"
      />

      {/* Subtle technical frame grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244,243,239,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,243,239,0.28) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="select-none font-bold uppercase tracking-[-0.04em]"
            style={{ fontFamily: '"Syne", "Space Grotesk", sans-serif' }}
          >
            <div className="text-[clamp(2.8rem,9.2vw,8.6rem)] leading-[0.88]">
              {renderAnimatedLine(current.line1, 0)}
            </div>
            <div className="mt-1 text-[clamp(2.8rem,9.2vw,8.6rem)] leading-[0.88]">
              {renderAnimatedLine(current.line2, 0.14)}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-4 font-mono text-[10px] uppercase tracking-[0.28em] text-[#9a9aa6]">
          <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-amber-400/60" />
          <span>{current.sub}</span>
          <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-sky-400/60" />
        </div>

        {/* Manual phrase switcher dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {PHRASES.map((p, i) => (
            <button
              key={p.line1}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Show ${p.line1} ${p.line2}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? 'w-7 bg-[#f4f3ef]' : 'w-2 bg-[#f4f3ef]/25 hover:bg-[#f4f3ef]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
