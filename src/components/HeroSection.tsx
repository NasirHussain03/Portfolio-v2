import { ArrowRight, Check, Code, ExternalLink, Github, Linkedin, Mail, MessageSquare, Star, Sparkles } from 'lucide-react';
import {
  PROFILE,
  PROFILE_IMAGE_PATH,
  PROOF_METRICS,
  type RoleLens,
  type RoleLensId,
} from '../data/portfolioData';

interface HeroSectionProps {
  activeLens: RoleLens;
  onSelectLens: (lensId: RoleLensId) => void;
  onOpenProjectById: (projectId: string) => void;
}

const TECH_PILLS = [
  { name: 'Python', color: 'bg-blue-500/15 text-blue-400 border-blue-500/30' },
  { name: 'PyTorch', color: 'bg-orange-500/15 text-orange-400 border-orange-500/30' },
  { name: 'LLM (SFT)', color: 'bg-pink-500/15 text-pink-400 border-pink-500/30' },
  { name: 'React 19', color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30' },
  { name: 'TypeScript', color: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
  { name: 'Node.js', color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' },
  { name: 'FastAPI', color: 'bg-purple-500/15 text-purple-400 border-purple-500/30' },
];

export function HeroSection({
  activeLens,
  onSelectLens,
  onOpenProjectById,
}: HeroSectionProps) {
  return (
    <section id="top" className="devport-cosmic-bg relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 transition-colors duration-300">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column: Headline, Bio, Tech Pills & Action Buttons */}
          <div className="flex flex-col lg:col-span-7">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold text-cyan-300 backdrop-blur-md shadow-xs w-fit">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span>Available for full-time & AI opportunities</span>
            </div>

            {/* Main Greeting & Name */}
            <p className="mt-6 text-xl font-medium text-[var(--text-muted)] sm:text-2xl">
              Hey there! I’m
            </p>
            <h1 className="mt-1 font-display text-[clamp(2.7rem,5.5vw,4.6rem)] font-extrabold leading-[1.06] tracking-tight text-[var(--text-primary)]">
              {PROFILE.fullName}
            </h1>

            {/* Gradient Dynamic Role Headline */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xl font-bold sm:text-2xl md:text-3xl text-[var(--text-primary)]">
                I’m an
              </span>
              <span className="gradient-text-primary text-xl font-extrabold sm:text-2xl md:text-3xl tracking-tight">
                AI & LLM Post-Training Engineer
              </span>
              <span className="hidden sm:inline text-pink-500 animate-pulse font-mono font-bold text-2xl">
                |
              </span>
            </div>

            {/* Bio Description */}
            <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Specialized in LLM benchmark evaluation, Supervised Fine-Tuning (SFT) workflows at Ethara AI, and building robust, production-ready full-stack applications with React, Node.js, and FastAPI.
            </p>

            {/* Colorful Skill Pills (Matching Image 1) */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {TECH_PILLS.map((pill) => (
                <span
                  key={pill.name}
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold backdrop-blur-xs transition-transform hover:scale-105 ${pill.color}`}
                >
                  {pill.name}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl gradient-btn-primary px-7 py-3 text-sm font-bold shadow-lg"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/10 dark:border-white/10 bg-white/5 dark:bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition-colors"
              >
                <MessageSquare className="h-4 w-4 text-pink-400" aria-hidden="true" />
                <span>Let's Talk</span>
              </a>
            </div>

            {/* Social Links Row */}
            <div className="mt-8 flex items-center gap-4 text-xs font-medium text-[var(--text-muted)]">
              <span>Follow me:</span>
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--text-secondary)] hover:border-pink-500 hover:text-pink-400 transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--text-secondary)] hover:border-cyan-400 hover:text-cyan-400 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Nasir"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--text-secondary)] hover:border-purple-400 hover:text-purple-400 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Circular Portrait with Glowing Gradient Ring & Floating Widgets (DevPort Image 1) */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative flex items-center justify-center w-full max-w-[420px] aspect-square">
              
              {/* Outer Ambient Glow Aura */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400/25 via-pink-500/25 to-purple-600/30 blur-3xl"
              />

              {/* Central Glowing Gradient Ring Container */}
              <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-cyan-400 via-pink-500 to-purple-600 shadow-[0_0_60px_rgba(217,70,239,0.35)]">
                <div className="h-64 w-64 sm:h-72 sm:w-72 md:h-80 md:w-80 rounded-full overflow-hidden bg-slate-900 border-4 border-[var(--bg-canvas)]">
                  <img
                    src={PROFILE_IMAGE_PATH}
                    alt={`Portrait of ${PROFILE.fullName}`}
                    className="h-full w-full object-cover object-top scale-105"
                  />
                </div>
              </div>

              {/* Floating Element 1 (Top-Right): Syntax Highlighted Code Card */}
              <div
                aria-hidden="true"
                className="absolute -top-3 right-0 sm:right-2 z-20 hidden sm:block rounded-xl border border-white/10 bg-[#0E1528]/90 p-3.5 shadow-2xl backdrop-blur-xl max-w-[210px]"
              >
                <div className="flex items-center gap-1.5 pb-2 border-b border-white/5">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-[9px] text-slate-400 ml-1">engineer.ts</span>
                </div>
                <pre className="mt-2 font-mono text-[10px] leading-tight text-slate-300">
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-cyan-300">engineer</span> = &#123;{'\n'}
                  {'  '}name: <span className="text-emerald-300">"Nasir"</span>,{'\n'}
                  {'  '}role: <span className="text-pink-300">"LLM Expert"</span>,{'\n'}
                  {'  '}passion: <span className="text-yellow-300">"AI Systems"</span>{'\n'}
                  &#125;;
                </pre>
              </div>

              {/* Floating Element 2 (Top-Left): Small Emerald Check Circle Badge */}
              <div
                aria-hidden="true"
                className="absolute top-8 left-2 sm:left-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.5)] border-2 border-white/20 animate-bounce duration-1000"
              >
                <Check className="h-5 w-5 stroke-[2.5]" />
              </div>

              {/* Floating Element 3 (Bottom-Left Star Badge) */}
              <div
                aria-hidden="true"
                className="absolute bottom-16 left-0 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.5)] border-2 border-white/20"
              >
                <Star className="h-4 w-4 fill-white" />
              </div>

              {/* Floating Element 4 (Right Accent Sparkle Badge) */}
              <div
                aria-hidden="true"
                className="absolute right-0 top-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-lg border border-white/20"
              >
                <Sparkles className="h-4 w-4" />
              </div>

              {/* Floating Stat Card 1 (Bottom Right): 17+ GitHub Repos */}
              <div className="absolute -bottom-2 right-4 z-20 rounded-xl border border-white/10 bg-[#0E1528]/90 px-4 py-2.5 shadow-2xl backdrop-blur-xl">
                <p className="font-display text-lg font-extrabold text-white">17+</p>
                <p className="font-mono text-[10px] text-slate-400">GitHub Repos</p>
              </div>

              {/* Floating Stat Card 2 (Bottom Left): 8.53 CGPA */}
              <div className="absolute -bottom-4 left-6 z-20 rounded-xl border border-white/10 bg-[#0E1528]/90 px-4 py-2.5 shadow-2xl backdrop-blur-xl">
                <p className="font-display text-lg font-extrabold gradient-text-primary">8.53</p>
                <p className="font-mono text-[10px] text-slate-400">B.Tech CGPA · 2x Topper</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
