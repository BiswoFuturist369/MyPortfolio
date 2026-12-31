import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface WorkIndexProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: ('All' | ProjectCategory)[] = ['All', 'Live Sites', 'Systems & AI', 'Quantum & Web3'];

export function WorkIndex({ onSelectProject }: WorkIndexProps) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const visible = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative w-full border-b border-[#f4f3ef]/10 bg-[#050507] px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9a9aa6]">
              Chapter 02 — Selected Works Index
            </p>
            <h2 className="mt-3 font-editorial text-5xl leading-[0.95] text-[#f4f3ef] md:text-7xl">
              Built &amp; shipped
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition ${
                  filter === cat
                    ? 'border-[#f4f3ef] bg-[#f4f3ef] text-[#050507]'
                    : 'border-[#f4f3ef]/15 text-[#9a9aa6] hover:border-[#f4f3ef]/45 hover:text-[#f4f3ef]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 2-column generous editorial card grid */}
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {visible.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: (idx % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#f4f3ef]/12 bg-[#0a0a0f] text-left transition duration-500 group-hover:border-[#f4f3ef]/40"
              >
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                  <ProjectArtwork project={project} />
                </div>
                <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition group-hover:bg-[#f4f3ef] group-hover:text-[#050507]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6]">
                    <span>{project.index}</span>
                    <span>·</span>
                    <span>{project.category}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-1.5 font-editorial text-3xl text-[#f4f3ef] transition group-hover:text-[#f5df4d] md:text-4xl">
                    <button type="button" onClick={() => onSelectProject(project)} className="text-left">
                      {project.title}
                    </button>
                  </h3>
                </div>
                <span className="shrink-0 rounded-full border border-[#f4f3ef]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4d3ce]">
                  {project.status}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#9a9aa6]">{project.tagline}</p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#f4f3ef]/8 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#111117] px-2.5 py-0.5 font-mono text-[10px] text-[#b8b8c4]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f4f3ef] underline decoration-[#f4f3ef]/30 underline-offset-4 transition hover:text-[#f5df4d] hover:decoration-[#f5df4d]"
                  >
                    Live
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
