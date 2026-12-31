import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNext: () => void;
}

export function ProjectDrawer({ project, onClose, onNext }: ProjectDrawerProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Subtle dim on right side so the 3D cosmos remains visible like the reference video */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px]"
          />

          {/* Left-side editorial case-study drawer mirroring video frames 00:12 & 00:18 */}
          <motion.aside
            key={project.id}
            initial={{ x: '-100%', opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0.4 }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className="fixed inset-y-0 left-0 z-[55] flex w-full max-w-[680px] flex-col overflow-y-auto border-r border-[#f4f3ef]/15 bg-[#07070a]/98 shadow-[20px_0_90px_rgba(0,0,0,0.85)]"
          >
            {/* Sticky drawer header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#f4f3ef]/10 bg-[#07070a]/90 px-6 py-4 backdrop-blur-md md:px-10">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#9a9aa6]">
                <span>{project.index}</span>
                <span>·</span>
                <span>{project.category}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f4f3ef]/20 text-[#f4f3ef] transition hover:bg-[#f4f3ef] hover:text-[#050507]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 px-6 py-8 md:px-10 md:py-10">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#f4f3ef]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4d3ce]">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
                {project.status}
              </div>

              <h2 className="font-editorial text-5xl leading-[0.95] text-[#f4f3ef] md:text-6xl">
                {project.title}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#b8b8c4] md:text-[15px]">
                {project.tagline}
              </p>

              {/* Featured Visual Plate */}
              <div className="mt-7 aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#f4f3ef]/15">
                <ProjectArtwork project={project} />
              </div>

              {/* Metrics strip */}
              <div className="mt-7 grid grid-cols-3 gap-3 border-y border-[#f4f3ef]/10 py-5">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6]">
                      {m.label}
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#f4f3ef] md:text-base">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Overview */}
              <div className="mt-7">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9a9aa6]">
                  Overview
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#d4d3ce]/90 md:text-[15px]">
                  {project.summary}
                </p>
              </div>

              {/* Key Engineering Highlights */}
              <div className="mt-8">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9a9aa6]">
                  Key Engineering Highlights
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex gap-3 border-b border-[#f4f3ef]/5 pb-3 text-sm leading-relaxed text-[#d4d3ce]/90 last:border-b-0"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: project.accent }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack pills */}
              <div className="mt-8">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9a9aa6]">
                  Stack & Tooling
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-[#f4f3ef]/15 bg-[#121218] px-3 py-1 font-mono text-[11px] text-[#e5e4df]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom action bar matching video */}
            <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-[#f4f3ef]/10 bg-[#07070a]/95 px-6 py-4 backdrop-blur-md md:px-10">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#f4f3ef] px-4 py-2 text-xs font-medium text-[#050507] transition hover:bg-[#f5df4d]"
                  >
                    Visit live
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#f4f3ef]/25 px-4 py-2 text-xs font-medium text-[#f4f3ef] transition hover:border-[#f4f3ef]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9a9aa6] transition hover:text-[#f4f3ef]"
              >
                Next project
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
