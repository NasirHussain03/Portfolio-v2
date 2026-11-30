import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownToLine, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import {
  HERO_PILLARS,
  PROFILE,
  RESUME_ASSET_PATH,
  RESUME_DOWNLOAD_FILENAME,
  ROLE_LENSES,
  type RoleLens,
  type RoleLensId,
} from '../data/portfolioData';
import { ProfilePortrait } from './ProfilePortrait';

interface HeroSectionProps {
  activeLens: RoleLens;
  onSelectLens: (lensId: RoleLensId) => void;
  onOpenProjectById: (projectId: string) => void;
}

const HERO_STATS = [
  { value: '8.53', label: 'B.Tech CGPA' },
  { value: '2x', label: 'Dept. Topper' },
  { value: '17+', label: 'GitHub Repos' },
];

export function HeroSection({
  activeLens,
  onSelectLens,
  onOpenProjectById,
}: HeroSectionProps) {
  const [activePillarId, setActivePillarId] = useState<string>(HERO_PILLARS[0].id);

  const activePillar =
    HERO_PILLARS.find((pillar) => pillar.id === activePillarId) ?? HERO_PILLARS[0];

  return (
    <section id="top" className="hero-brooklyn-mesh relative pt-10 pb-20 md:pt-14 md:pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Clean 2-Column Hero Split starting at md (768px) — mirrors reference composition */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left Column: Greeting, Bio, Primary Violet CTA & 3-Stat Strip */}
          <div className="flex flex-col justify-between md:col-span-7">
            <div>
              <h1 className="font-display text-[clamp(2.3rem,4.4vw,3.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
                Hello, I’m
                <span className="mt-1 block">{PROFILE.fullName}</span>
              </h1>

              <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.72] text-[var(--text-secondary)] sm:text-base">
                I’m a Computer Science Engineer specializing in{' '}
                <span className="bio-highlight font-medium text-[var(--text-primary)]">
                  AI & LLM Post-Training
                </span>{' '}
                and{' '}
                <span className="bio-highlight font-medium text-[var(--text-primary)]">
                  Full-Stack Development
                </span>{' '}
                based in Gurgaon, India. I build reliable AI evaluation pipelines, computer vision
                systems, and production web applications.
              </p>

              {/* Primary Violet CTA + Clean Secondary Resume Button */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#A53DFF] px-6 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#8C2BE8] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  Say Hello!
                </a>

                <a
                  href={RESUME_ASSET_PATH}
                  download={RESUME_DOWNLOAD_FILENAME}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[#A53DFF] hover:text-[#A53DFF] dark:hover:text-[#C084FC] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Signature 3-Column Stat Bar at bottom of Left Column (matching reference) */}
            <div className="mt-10 grid max-w-[520px] grid-cols-3 divide-x divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--accent-soft)]/75 dark:bg-[var(--bg-surface)] shadow-xs">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="px-4 py-4 text-center sm:px-5">
                  <p className="font-display text-xl font-bold tracking-tight tabular-nums text-[var(--text-primary)] sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Elevated Framed Portrait with Ambient Violet Glow & Status Badge */}
          <div className="flex justify-center md:col-span-5 md:justify-end">
            <div className="relative group w-full max-w-[290px] sm:max-w-[320px] md:max-w-[340px] lg:max-w-[380px]">
              {/* Ambient Glow Aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-[32px] bg-gradient-to-tr from-[#A53DFF]/35 via-[#7928CA]/20 to-[#6366F1]/30 opacity-75 blur-xl transition-all duration-500 group-hover:opacity-100 group-hover:blur-2xl"
              />

              {/* Main Glassmorphic Card Container */}
              <div className="relative overflow-hidden rounded-[28px] border border-[#A53DFF]/30 bg-[var(--bg-surface)] p-2.5 shadow-[0_24px_60px_-20px_rgba(165,61,255,0.2)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-gradient-to-b from-[#201538]/20 to-[#0A0D14]/30">
                  <ProfilePortrait variant="hero" />

                  {/* Subtle bottom vignette gradient to blend portrait naturally */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-surface)] via-[var(--bg-surface)]/40 to-transparent"
                  />

                  {/* Sleek Floating Status Badge */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3 py-2 shadow-md backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                        Open to Opportunities
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      Gurgaon, IN
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Elevated About & Role Lens Card (Signature Brooklyn overlapping white card) */}
        <div
          id="about"
          className="mt-14 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:mt-20 lg:p-10"
        >
          {/* Interactive Hiring Track Lens Selector */}
          <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC]">
                About & Engineering Focus
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Switch hiring perspective to prioritize relevant projects, skills, and experience.
              </p>
            </div>
            <div
              role="tablist"
              aria-label="Role focus filter"
              className="grid grid-cols-2 gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 sm:flex sm:items-center"
            >
              {ROLE_LENSES.map((lens) => {
                const isSelected = lens.id === activeLens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectLens(lens.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap truncate transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#A53DFF] text-white shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {lens.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Active Role Lens Pitch + Direct Links */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-[26px]">
                  {activeLens.headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeLens.summary}
                </p>

                <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                  <p className="text-xs font-semibold text-[var(--text-muted)]">Target roles</p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                    {activeLens.targetTitles.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projects"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#A53DFF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#8C2BE8] transition-colors whitespace-nowrap shrink-0"
                >
                  My Projects
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[#A53DFF] hover:text-[#A53DFF] dark:hover:text-[#C084FC] transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[#A53DFF] hover:text-[#A53DFF] dark:hover:text-[#C084FC] transition-colors whitespace-nowrap shrink-0"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right: Interactive Engineering Systems Spotlight */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-section-alt)] p-5 sm:p-6 lg:col-span-7">
              <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  Selected Engineering Systems
                </span>
                <div
                  role="tablist"
                  aria-label="Engineering system spotlight"
                  className="grid grid-cols-3 gap-1 rounded-lg bg-[var(--bg-subtle)] p-1 sm:inline-grid"
                >
                  {HERO_PILLARS.map((pillar) => {
                    const isActive = pillar.id === activePillar.id;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActivePillarId(pillar.id)}
                        className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap truncate transition-colors duration-150 ${
                          isActive
                            ? 'bg-[var(--bg-surface)] text-[#A53DFF] dark:text-[#C084FC] shadow-xs'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {pillar.tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0.75, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {activePillar.title}
                  </h3>
                  <span className="font-mono text-xs text-[#A53DFF] dark:text-[#C084FC]">
                    {activePillar.organization}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activePillar.summary}
                </p>

                <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activePillar.stages.map((stage) => (
                    <li
                      key={stage.step}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] font-mono text-[11px] font-semibold tabular-nums text-[#A53DFF] dark:text-[#C084FC]">
                          {stage.step}
                        </span>
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {stage.name}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {stage.detail}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-[var(--text-muted)]">{activePillar.footnote}</span>
                  {activePillar.projectId ? (
                    <button
                      type="button"
                      onClick={() => onOpenProjectById(activePillar.projectId!)}
                      className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>Inspect case study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href="#experience"
                      className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>View AI roles</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
