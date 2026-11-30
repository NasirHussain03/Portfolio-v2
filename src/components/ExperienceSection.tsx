import { Briefcase, Sparkles } from 'lucide-react';
import { EXPERIENCES, type RoleLensId } from '../data/portfolioData';
import { isExperienceHighlighted } from '../utils/portfolioLogic';

interface ExperienceSectionProps {
  activeLensId: RoleLensId;
}

export function ExperienceSection({ activeLensId }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden py-20 lg:py-28 bg-[var(--bg-section-alt)] transition-colors duration-300"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left sticky editorial intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-950/30 px-3.5 py-1 text-xs font-semibold text-pink-300 backdrop-blur-md">
                <Briefcase className="h-3.5 w-3.5 text-pink-400" />
                <span>Career Journey</span>
              </div>

              <h2
                id="experience-heading"
                className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Work <span className="gradient-text-primary">Experience</span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                Direct hands-on experience improving foundation model accuracy across Supervised
                Fine-Tuning (SFT), multi-hop reasoning datasets, golden trajectories, and
                hallucination safety audits.
              </p>

              <div className="mt-8 devport-glass-card rounded-2xl border border-white/10 p-5 shadow-lg">
                <p className="text-xs font-bold text-pink-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Core AI workflow impact
                </p>
                <ul className="mt-3.5 space-y-2 text-sm text-[var(--text-secondary)]">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    <span>Benchmark evaluation across multiple LLMs</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                    <span>Multi-hop prompt engineering & golden paths</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                    <span>Supervised Fine-Tuning (SFT) example synthesis</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>Safety, bias & policy compliance auditing</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right elevated experience cards */}
          <div className="lg:col-span-8">
            <div className="space-y-6">
              {EXPERIENCES.map((item, idx) => {
                const highlighted = isExperienceHighlighted(item, activeLensId);
                return (
                  <article
                    key={item.id}
                    className={`devport-glass-card rounded-2xl border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                      highlighted
                        ? 'border-pink-500/60 shadow-[0_10px_30px_rgba(236,72,153,0.2)]'
                        : 'border-white/10 hover:border-pink-500/40 hover:shadow-xl'
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 font-mono text-sm font-bold tabular-nums text-pink-400 border border-pink-500/30 shadow-xs">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                            {item.role}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                            <span className="text-cyan-400 font-semibold">{item.company}</span>
                            <span className="mx-2 text-slate-500" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-normal text-[var(--text-muted)]">
                              {item.location}
                            </span>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:text-right">
                        <span className="font-mono text-xs tabular-nums text-slate-400 bg-white/5 border border-white/5 px-2.5 py-1 rounded-md whitespace-nowrap">
                          {item.period}
                        </span>
                        {highlighted && (
                          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-2.5 py-0.5 text-[11px] font-bold text-pink-400 whitespace-nowrap">
                            ★ Direct Match
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-500"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                      Focus: <span className="text-slate-300">{item.focusAreas.join(' · ')}</span>
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
