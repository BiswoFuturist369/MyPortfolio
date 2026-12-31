import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function FooterCTA() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer id="contact" className="relative w-full overflow-hidden bg-[#050507] px-6 pb-10 pt-24 md:px-12 md:pt-32">
      {/* Subtle dotted constellation glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(#f4f3ef 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-[#38bdf8]/8 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9a9aa6]">
          Chapter 07 — Contact &amp; Collaboration
        </p>

        <h2 className="mt-4 font-editorial text-[clamp(3.2rem,9.5vw,8.8rem)] leading-[0.9] tracking-[-0.02em] text-[#f4f3ef]">
          Let&apos;s build what&apos;s next
        </h2>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#b8b8c4] md:text-base">
          Open to software engineering internships, Web3 &amp; AI automation collaborations, creative frontend builds, and quantum research conversations.
        </p>

        {/* Action buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#f4f3ef] px-6 py-3 text-sm font-medium text-[#050507] transition hover:bg-[#f5df4d]"
          >
            <Mail className="h-4 w-4" />
            {PROFILE.email}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-[#f4f3ef]/20 bg-[#0b0b10] px-5 py-3 text-sm text-[#f4f3ef] transition hover:border-[#f4f3ef]"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Email copied' : 'Copy email'}
          </button>

          <a
            href={`tel:${PROFILE.phone}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#f4f3ef]/20 px-5 py-3 text-sm text-[#d4d3ce] transition hover:border-[#f4f3ef] hover:text-white"
          >
            <Phone className="h-4 w-4" />
            {PROFILE.phone}
          </a>
        </div>

        {/* Social grid */}
        <div className="mt-16 grid gap-4 border-t border-[#f4f3ef]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-xl border border-[#f4f3ef]/10 bg-[#0a0a0f] px-5 py-4 transition hover:border-[#f4f3ef]/35"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6]">
                GitHub
              </div>
              <div className="mt-1 text-sm font-medium text-[#f4f3ef]">{PROFILE.githubHandle}</div>
            </div>
            <Github className="h-4 w-4 text-[#9a9aa6] transition group-hover:text-[#f4f3ef]" />
          </a>

          <a
            href={PROFILE.twitter}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-xl border border-[#f4f3ef]/10 bg-[#0a0a0f] px-5 py-4 transition hover:border-[#f4f3ef]/35"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6]">
                X / Twitter
              </div>
              <div className="mt-1 text-sm font-medium text-[#f4f3ef]">{PROFILE.twitterHandle}</div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9a9aa6] transition group-hover:text-[#f4f3ef]" />
          </a>

          <a
            href="https://www.urbrand360.com/"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-xl border border-[#f4f3ef]/10 bg-[#0a0a0f] px-5 py-4 transition hover:border-[#f4f3ef]/35"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6]">
                Featured Live
              </div>
              <div className="mt-1 text-sm font-medium text-[#f4f3ef]">urbrand360.com</div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9a9aa6] transition group-hover:text-[#f4f3ef]" />
          </a>

          <a
            href="https://biswofuturist369.github.io/Outer_space/"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-xl border border-[#f4f3ef]/10 bg-[#0a0a0f] px-5 py-4 transition hover:border-[#f4f3ef]/35"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6]">
                Experiment
              </div>
              <div className="mt-1 text-sm font-medium text-[#f4f3ef]">Outer Space</div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#9a9aa6] transition group-hover:text-[#f4f3ef]" />
          </a>
        </div>

        {/* Bottom line */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#f4f3ef]/10 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6] sm:flex-row sm:items-center">
          <span>
            © 2026 {PROFILE.name} — {PROFILE.location}
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-[#f4f3ef] transition hover:text-[#f5df4d]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
