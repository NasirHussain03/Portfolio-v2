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
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-section-alt)] py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left sticky editorial intro (Brooklyn Work Process rhythm) */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC]">
                Experience & Internships
              </p>
              <h2
                id="experience-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Work Experience
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                Direct hands-on experience improving foundation model accuracy across Supervised
                Fine-Tuning (SFT), multi-hop reasoning datasets, golden trajectories, and
                hallucination safety audits.
              </p>

              <div className="mt-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-xs">
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  Core AI workflow impact
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                  <li>Benchmark evaluation across multiple LLMs</li>
                  <li>Multi-hop prompt engineering & golden trajectories</li>
                  <li>Supervised Fine-Tuning (SFT) example synthesis</li>
                  <li>Safety, bias & policy compliance auditing</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right clean elevated experience cards with violet index squares */}
          <div className="lg:col-span-8">
            <div className="space-y-5">
              {EXPERIENCES.map((item, idx) => {
                const highlighted = isExperienceHighlighted(item, activeLensId);
                return (
                  <article
                    key={item.id}
                    className={`rounded-2xl border p-6 shadow-[var(--shadow-card)] transition-colors duration-150 sm:p-7 ${
                      highlighted
                        ? 'border-[#A53DFF]/55 bg-[var(--bg-highlight)]/60 dark:border-[#C084FC]/55'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[#A53DFF]/40'
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] font-mono text-xs font-bold tabular-nums text-[#A53DFF] dark:text-[#C084FC]">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                            <span>{item.company}</span>
                            <span
                              className="mx-2 text-[var(--border-strong)]"
                              aria-hidden="true"
                            >
                              ·
                            </span>
                            <span className="font-normal text-[var(--text-muted)]">
                              {item.location}
                            </span>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 sm:text-right">
                        <span className="font-mono text-xs tabular-nums text-[var(--text-muted)] whitespace-nowrap">
                          {item.period}
                        </span>
                        {highlighted && (
                          <span className="text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC] whitespace-nowrap">
                            · Direct match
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
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A53DFF] dark:bg-[#C084FC]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 border-t border-[var(--border-hairline)] pt-4 font-mono text-xs text-[var(--text-muted)]">
                      Focus: {item.focusAreas.join(' · ')}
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
