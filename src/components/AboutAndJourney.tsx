import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Play } from 'lucide-react';
import {
  CERTIFICATIONS,
  HACKATHONS,
  PROFILE,
  SKILL_MATRIX,
  type HackathonEntry,
} from '../data/portfolioData';
import { HackathonReelModal } from './HackathonReelModal';

export function AboutAndJourney() {
  const [selectedHackathon, setSelectedHackathon] = useState<HackathonEntry | null>(null);

  return (
    <>
      {/* Chapter 04 — Technical Matrix */}
      <section className="relative w-full border-b border-[#f4f3ef]/10 bg-[#050507] px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9a9aa6]">
                Chapter 04 — Technical Matrix
              </p>
              <h2 className="mt-3 font-editorial text-5xl leading-[0.95] text-[#f4f3ef] md:text-7xl">
                Tools &amp; disciplines
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#9a9aa6]">
              Breadth across smart contracts, quantum simulation, mobile IoT hardware, network defense, and modern AI automation workflows.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_MATRIX.map((group, idx) => (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="relative overflow-hidden rounded-xl border border-[#f4f3ef]/12 bg-[#0a0a0f] p-7 transition hover:border-[#f4f3ef]/30"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: 'radial-gradient(#f4f3ef 1px, transparent 1px)',
                    backgroundSize: '14px 14px',
                  }}
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9a9aa6]">
                      0{idx + 1}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f5df4d]" />
                  </div>
                  <h3 className="mt-4 font-editorial text-3xl text-[#f4f3ef]">{group.group}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#f4f3ef]/12 bg-[#121219] px-3 py-1 font-mono text-[11px] text-[#d4d3ce]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Academic Highlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="flex flex-col justify-between rounded-xl border border-[#f5df4d]/30 bg-gradient-to-br from-[#161409] via-[#0a0a0f] to-[#0a0a0f] p-7"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f5df4d]">
                  Academic Standing
                </span>
                <div className="mt-4 font-editorial text-6xl text-[#f4f3ef]">{PROFILE.cgpa}</div>
                <p className="mt-2 text-sm text-[#b8b8c4]">
                  Cumulative Grade Point Average — maintaining strong academic rigor alongside national hackathons and research.
                </p>
              </div>
              <div className="mt-6 border-t border-[#f4f3ef]/10 pt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9a9aa6]">
                {PROFILE.location} · {PROFILE.coordinates}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chapter 05 — Hackathons & Honors (Clickable photo video reels with music!) */}
      <section
        id="journey"
        className="relative w-full border-b border-[#f4f3ef]/10 bg-[#050507] px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9a9aa6]">
                Chapter 05 — Hackathons &amp; Credentials
              </p>
              <h2 className="mt-3 font-editorial text-5xl leading-[0.95] text-[#f4f3ef] md:text-7xl">
                Proven under pressure
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9a9aa6]">
              Tap any hackathon to watch animated reel with music
            </p>
          </div>

          <div className="mt-14 divide-y divide-[#f4f3ef]/10 border-y border-[#f4f3ef]/10">
            {HACKATHONS.map((h, i) => (
              <motion.button
                key={h.id}
                type="button"
                onClick={() => setSelectedHackathon(h)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.07 }}
                className="group grid w-full gap-5 py-8 text-left transition hover:bg-[#0d0d14]/70 md:grid-cols-12 md:items-center md:px-4 md:py-10"
              >
                <div className="flex items-center gap-3 md:col-span-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: h.accent }}
                  />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9a9aa6]">
                    {h.year}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-editorial text-3xl text-[#f4f3ef] transition group-hover:text-[#f5df4d] md:text-4xl">
                    {h.event}
                  </h3>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9a9aa6]">
                    {h.location}
                  </div>
                </div>

                <div className="md:col-span-4">
                  <p className="text-sm leading-relaxed text-[#b8b8c4]">{h.description}</p>
                  {/* Stacked mini photo previews */}
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex -space-x-2.5">
                      {h.photos.slice(0, 4).map((p) => (
                        <img
                          key={p.src}
                          src={p.src}
                          alt=""
                          className="h-9 w-12 rounded-md border border-[#050507] object-cover transition group-hover:scale-105"
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f3ef]/15 bg-[#12121a] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f4f3ef] transition group-hover:border-[#f5df4d] group-hover:text-[#f5df4d]">
                      <Play className="h-3 w-3 fill-current" />
                      Play Reel ({h.photos.length})
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-1 md:col-span-2 md:items-end">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f3ef]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                    style={{ color: h.accent }}
                  >
                    <Award className="h-3 w-3" />
                    {h.award}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9a9aa6]">
                    {h.metric}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Certifications strip */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-xl border border-[#f4f3ef]/12 bg-[#0a0a0f] px-6 py-6 md:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9a9aa6]">
                  Certification
                </div>
                {CERTIFICATIONS.map((c) => (
                  <div key={c.title} className="mt-0.5 text-base font-medium text-[#f4f3ef]">
                    {c.title}{' '}
                    <span className="text-sm font-normal text-[#9a9aa6]">
                      — {c.issuer} ({c.year})
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
              Verified · 2024
            </span>
          </div>
        </div>
      </section>

      {/* Chapter 06 — Clean Original Portrait & Philosophy */}
      <section className="relative w-full border-b border-[#f4f3ef]/10 bg-[#050507] px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          {/* Original unedited portrait photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#f4f3ef]/15 bg-[#09090d]">
              <img
                src="/portrait-original.jpg"
                alt="Bisworanjan Nayak"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Manifesto */}
          <div className="lg:col-span-7 lg:pl-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9a9aa6]">
              Chapter 06 — About &amp; Philosophy
            </p>
            <h2 className="mt-4 font-editorial text-5xl leading-[0.98] text-[#f4f3ef] md:text-6xl">
              Curious across layers — from qubits to pixels.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#b8b8c4]">
              {PROFILE.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#f4f3ef]/10 pt-8 sm:grid-cols-4">
              <div>
                <div className="font-editorial text-4xl text-[#f4f3ef]">08+</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9a9aa6]">
                  Featured Works
                </div>
              </div>
              <div>
                <div className="font-editorial text-4xl text-[#f4f3ef]">9.26</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9a9aa6]">
                  CGPA / 10
                </div>
              </div>
              <div>
                <div className="font-editorial text-4xl text-[#f4f3ef]">03</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9a9aa6]">
                  Hackathon Finals
                </div>
              </div>
              <div>
                <div className="font-editorial text-4xl text-[#f4f3ef]">06</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9a9aa6]">
                  Core Languages
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cinematic Hackathon Video Slideshow Modal with Music */}
      <HackathonReelModal
        hackathon={selectedHackathon}
        onClose={() => setSelectedHackathon(null)}
      />
    </>
  );
}
