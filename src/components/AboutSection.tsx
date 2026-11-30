import { ArrowRight, Award, CheckCircle2, Download, Sparkles, Zap } from 'lucide-react';
import {
  PROFILE,
  PROFILE_IMAGE_PATH,
  RESUME_ASSET_PATH,
  RESUME_DOWNLOAD_FILENAME,
} from '../data/portfolioData';

interface SkillBar {
  name: string;
  percentage: number;
  gradientClass: string;
}

const SKILL_BARS: SkillBar[] = [
  {
    name: 'LLM Post-Training & SFT',
    percentage: 95,
    gradientClass: 'from-pink-500 via-purple-500 to-indigo-500',
  },
  {
    name: 'PyTorch & Deep Learning',
    percentage: 90,
    gradientClass: 'from-purple-500 via-pink-500 to-rose-500',
  },
  {
    name: 'Full-Stack Web (React & Node.js)',
    percentage: 88,
    gradientClass: 'from-cyan-400 via-teal-400 to-blue-500',
  },
  {
    name: 'Prompt Evaluation & Synthetic Data',
    percentage: 92,
    gradientClass: 'from-amber-400 via-orange-500 to-pink-500',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden py-20 lg:py-28 bg-[var(--bg-section-alt)] transition-colors duration-300"
    >
      {/* Background Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-pink-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
        {/* Section Header (Centered Pill + Heading + Subtitle, matching Image 2) */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-950/30 px-4 py-1.5 text-xs font-semibold text-pink-300 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-pink-400" />
            <span>About Me</span>
          </div>

          <h2
            id="about-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl"
          >
            Know More <span className="gradient-text-primary">About Me</span>
          </h2>

          <p className="mt-3.5 text-base leading-relaxed text-[var(--text-muted)]">
            A passionate engineer dedicated to LLM post-training, SFT pipelines, and high-performance intelligent web applications.
          </p>
        </div>

        {/* 2-Column Split: Squircle Portrait with Floating Cards (Left) & Bio + Skill Bars (Right) */}
        <div className="mt-16 grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          
          {/* Left Column: Squircle Photo with Floating Glass Badges */}
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5">
            {/* Ambient Backing Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-pink-500/20 via-purple-500/20 to-cyan-500/20 blur-xl"
            />

            {/* Squircle Photo Card Container */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0E1528] shadow-2xl">
              <img
                src={PROFILE_IMAGE_PATH}
                alt={`Portrait of ${PROFILE.fullName}`}
                className="h-[430px] w-full object-cover object-top filter brightness-105"
              />
            </div>

            {/* Floating Badge 1 (Top-Right): SFT Pipelines / Fast Delivery */}
            <div
              aria-hidden="true"
              className="absolute -top-5 -right-4 sm:-right-6 z-20 flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#0E1528]/95 px-4 py-3 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-500 to-rose-500 text-white shadow-md">
                <Zap className="h-5 w-5 fill-white" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white">SFT Pipelines</p>
                <p className="text-[11px] text-slate-400">Ethara AI Post-Training</p>
              </div>
            </div>

            {/* Floating Badge 2 (Bottom-Left): 2x Dept. Topper */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-4 sm:-left-6 z-20 flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#0E1528]/95 px-4 py-3 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-400 to-blue-500 text-white shadow-md">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white">2x Dept. Topper</p>
                <p className="text-[11px] text-slate-400">B.Tech CSE · 8.53 CGPA</p>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Headline, Paragraphs, Glowing Skill Bars & CTAs */}
          <div className="flex flex-col lg:col-span-7">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              I’m {PROFILE.fullName}, an{' '}
              <span className="gradient-text-pink-purple">AI & LLM Post-Training Engineer</span>
            </h3>

            <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Computer Science graduate specializing in AI evaluation, Supervised Fine-Tuning (SFT), and full-stack software development based in Gurgaon, India. At Ethara AI, I actively curate multi-hop golden evaluation trajectories, benchmark frontier LLMs, and build automated verification harnesses.
            </p>

            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
              I believe in writing clean, maintainable code, building rigorous evaluation frameworks, and staying ahead of modern AI methodologies. My focus is on turning complex model capabilities into dependable, intuitive digital applications.
            </p>

            {/* Visual Skill Progress Bars (DevPort Image 2 style) */}
            <div className="mt-8 space-y-5">
              {SKILL_BARS.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)]">
                    <span>{skill.name}</span>
                    <span className="font-mono tabular-nums text-pink-400 font-bold">
                      {skill.percentage}%
                    </span>
                  </div>
                  {/* Outer Bar Track */}
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800/80 p-0.5">
                    {/* Glowing Gradient Filled Bar */}
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.gradientClass} shadow-[0_0_12px_rgba(236,72,153,0.4)] transition-all duration-700`}
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons (Hire Me -> & Download CV) */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl gradient-btn-primary px-7 py-2.5 text-sm font-bold shadow-md"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={RESUME_ASSET_PATH}
                download={RESUME_DOWNLOAD_FILENAME}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/10 dark:border-white/10 bg-white/5 dark:bg-white/5 hover:bg-white/10 px-6 py-2.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition-colors shadow-xs"
              >
                <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
