import type { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectArtwork({ project, compact = false }: ProjectArtworkProps) {
  switch (project.visualType) {
    case 'urbrand':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#f5df4d] text-[#0a0a0c]">
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'radial-gradient(#0a0a0c 1.25px, transparent 1.25px)',
              backgroundSize: compact ? '10px 10px' : '14px 14px',
            }}
          />
          <div className="relative z-10 flex flex-col items-center">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.3em] opacity-70">
              {project.badgeText}
            </span>
            <span
              className={`font-sans font-black tracking-[-0.06em] ${
                compact ? 'text-2xl' : 'text-5xl md:text-6xl'
              }`}
            >
              UR360
            </span>
            {!compact && (
              <span className="mt-1 font-editorial text-xl tracking-wide opacity-80">
                brand · build · scale
              </span>
            )}
          </div>
          <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full border-[14px] border-[#0a0a0c]/10" />
        </div>
      );

    case 'brandgrow':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0e224d] text-[#eff6ff]">
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background:
                'repeating-linear-gradient(125deg, rgba(59,130,246,0.38) 0px, rgba(59,130,246,0.38) 12px, transparent 12px, transparent 24px)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#071129] via-transparent to-[#2563eb]/40" />
          <div className="relative z-10 flex flex-col items-center px-4 text-center">
            <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-blue-300/30 bg-blue-950/70 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
              Vercel Live
            </span>
            <span
              className={`font-sans font-bold tracking-tight ${
                compact ? 'text-lg leading-tight' : 'text-4xl md:text-5xl'
              }`}
            >
              Brand Build Grow
            </span>
          </div>
        </div>
      );

    case 'unihack':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#120b21] text-[#f5f3ff]">
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                'radial-gradient(rgba(192,132,252,0.75) 1px, transparent 1px)',
              backgroundSize: compact ? '12px 12px' : '16px 16px',
            }}
          />
          <div className="absolute -left-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-purple-600/30 blur-2xl" />
          <div className="absolute -right-8 top-6 h-32 w-32 rounded-full bg-sky-500/25 blur-2xl" />
          <div className="relative z-10 flex flex-col items-center">
            <span
              className={`font-editorial tracking-tight ${
                compact ? 'text-2xl' : 'text-5xl md:text-6xl'
              }`}
            >
              UniHack
            </span>
            {!compact && (
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.26em] text-purple-200/80">
                build · ship · compete
              </span>
            )}
          </div>
        </div>
      );

    case 'outerspace':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#040a14] text-[#e0f7ff]">
          <div
            className="absolute inset-0 opacity-75"
            style={{
              backgroundImage:
                'radial-gradient(1.5px 1.5px at 20% 30%, #ffffff, transparent), radial-gradient(1.5px 1.5px at 78% 24%, #67e8f9, transparent), radial-gradient(1px 1px at 62% 72%, #a5b4fc, transparent), radial-gradient(1.2px 1.2px at 34% 78%, #ffffff, transparent), radial-gradient(2px 2px at 85% 65%, #38bdf8, transparent)',
            }}
          />
          <div className="absolute h-28 w-28 rounded-full border border-cyan-400/30 shadow-[0_0_50px_rgba(34,211,238,0.22)] md:h-40 md:w-40" />
          <div className="absolute h-20 w-44 rotate-[-22deg] rounded-full border border-indigo-400/35 md:h-24 md:w-64" />
          <div className="relative z-10 flex flex-col items-center">
            <span
              className={`font-editorial tracking-tight ${
                compact ? 'text-xl' : 'text-5xl'
              }`}
            >
              Outer Space
            </span>
            {!compact && (
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-200/75">
                celestial web canvas
              </span>
            )}
          </div>
        </div>
      );

    case 'upasthithai':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#071812] text-[#ecfdf5]">
          <div className="absolute h-24 w-24 rounded-full border border-emerald-400/25 md:h-44 md:w-44" />
          <div className="absolute h-16 w-16 rounded-full border border-emerald-400/40 md:h-28 md:w-28" />
          <div className="absolute h-8 w-8 rounded-full bg-emerald-400/20 blur-md md:h-14 md:w-14" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(#34d399 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          />
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-emerald-300/90">
              BLE · GPS · ML Kit
            </span>
            <span
              className={`font-sans font-bold tracking-tight ${
                compact ? 'text-lg' : 'text-4xl md:text-5xl'
              }`}
            >
              Upasthithai
            </span>
          </div>
        </div>
      );

    case 'quantum':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#090d1f] text-[#e0f2fe]">
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56,189,248,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(192,132,252,0.18) 1px, transparent 1px)',
              backgroundSize: compact ? '14px 14px' : '22px 22px',
            }}
          />
          <div className="absolute h-36 w-36 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-sky-300">
              |ψ⟩ = NEQR · CNOT
            </span>
            <span
              className={`font-editorial tracking-tight ${
                compact ? 'text-xl' : 'text-5xl'
              }`}
            >
              TrueQCrypt
            </span>
            {!compact && (
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-purple-200/80">
                stage 3 in progress
              </span>
            )}
          </div>
        </div>
      );

    case 'whatsapp':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#081710] text-[#f0fdf4]">
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'radial-gradient(#4ade80 1.2px, transparent 1.2px)',
              backgroundSize: compact ? '11px 11px' : '16px 16px',
            }}
          />
          <div className="relative z-10 flex flex-col items-center gap-1.5 text-center">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="h-[1px] w-6 bg-emerald-400/60" />
              <span className="h-2 w-2 rounded-full bg-yellow-300" />
              <span className="h-[1px] w-6 bg-yellow-300/60" />
              <span className="h-2 w-2 rounded-full bg-sky-400" />
            </div>
            <span
              className={`font-sans font-bold tracking-tight ${
                compact ? 'text-base' : 'text-3xl md:text-4xl'
              }`}
            >
              n8n × Gemini
            </span>
            {!compact && (
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300/80">
                WhatsApp Cloud API
              </span>
            )}
          </div>
        </div>
      );

    case 'voting':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#1b1008] text-[#fff7ed]">
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(45deg, rgba(249,115,22,0.22) 1px, transparent 1px), linear-gradient(-45deg, rgba(251,191,36,0.18) 1px, transparent 1px)',
              backgroundSize: compact ? '14px 14px' : '22px 22px',
            }}
          />
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-amber-300">
              SOLIDITY · GOERLI
            </span>
            <span
              className={`font-sans font-extrabold tracking-tight ${
                compact ? 'text-lg' : 'text-4xl md:text-5xl'
              }`}
            >
              VoteChain
            </span>
          </div>
        </div>
      );
  }
}
