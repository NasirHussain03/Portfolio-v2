import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownToLine,
  Award,
  BadgeCheck,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Trophy,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  PROFILE,
  SKILL_GROUPS,
  type CertificationCategory,
  type CertificationItem,
  type RoleLensId,
} from '../data/portfolioData';
import { isSkillGroupHighlighted } from '../utils/portfolioLogic';

interface SkillsAndAchievementsSectionProps {
  activeLensId: RoleLensId;
}

const CERT_TABS: { id: CertificationCategory; label: string }[] = [
  { id: 'all', label: 'All Credentials' },
  { id: 'ai-cloud', label: 'AI & Cloud' },
  { id: 'software-ai', label: 'Engineering & Agents' },
  { id: 'honors', label: 'Honors & Growth' },
];

export function SkillsAndAchievementsSection({
  activeLensId,
}: SkillsAndAchievementsSectionProps) {
  const [certFilter, setCertFilter] = useState<CertificationCategory>('all');
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);

  const visibleCertifications =
    certFilter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === certFilter);

  const meritCert = CERTIFICATIONS.find((c) => c.id === 'knowledge-is-strength-merit');

  useEffect(() => {
    if (!previewCert) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewCert(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [previewCert]);

  return (
    <>
      {/* Technical Skills Section */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-24 transition-colors duration-200"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC]">
              Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Skills & Core Competencies
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
              From PyTorch inference and LLM post-training frameworks to full-stack web APIs and
              cloud deployments.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {SKILL_GROUPS.map((group, index) => {
              const highlighted = isSkillGroupHighlighted(group, activeLensId);
              const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              const isTwoColItems = index >= 3;

              return (
                <div
                  key={group.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 shadow-[var(--shadow-card)] transition-colors duration-150 ${spanClass} ${
                    highlighted
                      ? 'border-[#A53DFF]/55 bg-[var(--bg-highlight)]/60 dark:border-[#C084FC]/55'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[#A53DFF]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] font-mono text-xs font-bold tabular-nums text-[#A53DFF] dark:text-[#C084FC]">
                          0{index + 1}
                        </span>
                        <h3 className="font-display text-base font-bold text-[var(--text-primary)] truncate">
                          {group.title}
                        </h3>
                      </div>
                      {highlighted && (
                        <span className="font-mono text-[11px] font-semibold text-[#A53DFF] dark:text-[#C084FC] shrink-0">
                          Priority
                        </span>
                      )}
                    </div>
                    <ul
                      className={`mt-4 text-sm text-[var(--text-secondary)] ${
                        isTwoColItems
                          ? 'grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2'
                          : 'space-y-2'
                      }`}
                    >
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center justify-between border-b border-[var(--border-hairline)]/60 pb-1.5 last:border-b-0 last:pb-0"
                        >
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dedicated Achievements, Education & Verified Certifications Section */}
      <section
        id="achievements"
        aria-labelledby="achievements-heading"
        className="border-t border-[var(--border-hairline)] bg-[var(--bg-section-alt)] py-20 lg:py-24 transition-colors duration-200"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC]">
              Achievements & Credentials
            </p>
            <h2
              id="achievements-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Education, Honors & Certifications
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
              Academic excellence, national merit recognition, and {CERTIFICATIONS.length} verified
              certifications across Oracle, AWS Academy, GeeksforGeeks, ECA Australia, and
              LetsUpgrade.
            </p>
          </div>

          {/* Top 2-Column Honors Spotlight: B.Tech CSE + National Merit Rank #189 */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Academic Degree & 2x Dept Topper */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 shadow-[var(--shadow-card)] lg:col-span-6">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--text-muted)]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[#A53DFF] dark:text-[#C084FC]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>Undergraduate Degree</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{PROFILE.graduationPeriod}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {PROFILE.degree}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                  {PROFILE.university}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-section-alt)] p-4">
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Cumulative GPA</p>
                    <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[var(--text-primary)]">
                      {PROFILE.cgpa}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Academic Standing</p>
                    <p className="mt-1 font-display text-base font-bold text-[#A53DFF] dark:text-[#C084FC]">
                      {PROFILE.award}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3 border-t border-[var(--border-hairline)] pt-5">
                <Award
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#A53DFF] dark:text-[#C084FC]"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {PROFILE.awardDetail}
                </p>
              </div>
            </div>

            {/* National Level Merit Achievement Spotlight */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 shadow-[var(--shadow-card)] lg:col-span-6">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--text-muted)]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[#A53DFF] dark:text-[#C084FC]">
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>National Merit Recognition</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">Aug 3, 2025</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  Rank #189 among 16,212 Contestants
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                  “Knowledge is Strength” National Level Online Scholarship Test
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Placed in the top 1.2% nationally in the scholarship competition organized by
                  Aaryajanani Trust and sponsored by ValueLabs (Arjun Rao, Chairman & Founder).
                </p>
              </div>

              {meritCert && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                      <img
                        src={meritCert.assetUrl}
                        alt="Certificate of Merit preview"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      Official Certificate of Merit
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(meritCert)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#A53DFF] px-4 py-2 text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC] dark:border-[#C084FC]/60 hover:bg-[#A53DFF] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview Certificate</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Verified Certifications Catalog with Interactive Filter Tabs */}
          <div className="mt-14">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  Verified Certifications ({CERTIFICATIONS.length})
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Inspect or download any original certificate directly from the credential ledger.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter certifications by category"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
              >
                {CERT_TABS.map((tab) => {
                  const isSelected = certFilter === tab.id;
                  const count =
                    tab.id === 'all'
                      ? CERTIFICATIONS.length
                      : CERTIFICATIONS.filter((c) => c.category === tab.id).length;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setCertFilter(tab.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        isSelected
                          ? 'bg-[#A53DFF] text-white shadow-xs'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab.label} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              data-testid="certifications-grid"
              className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleCertifications.map((cert) => (
                <article
                  key={cert.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-[#A53DFF]/45"
                >
                  <div>
                    {/* Visual certificate preview thumbnail for every credential */}
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      aria-label={`Preview ${cert.title}`}
                      className="mb-4 flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-white p-1.5 shadow-xs transition-colors group-hover:border-[#A53DFF]/40"
                    >
                      <img
                        src={cert.previewImageUrl}
                        alt={cert.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>

                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span className="truncate font-semibold text-[#A53DFF] dark:text-[#C084FC]">
                        {cert.issuer}
                      </span>
                      <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
                        {cert.date}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                      {cert.title}
                    </h4>

                    <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                      {cert.highlight ? `${cert.highlight} · ` : ''}
                      {cert.domain}
                    </p>

                    {cert.credentialId && (
                      <p className="mt-2.5 font-mono text-[11px] text-[var(--text-muted)] truncate">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-[#A53DFF] dark:text-[#C084FC] hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>

                    <div className="flex items-center gap-3">
                      {cert.assetType === 'pdf' && (
                        <a
                          href={cert.assetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open PDF for ${cert.title}`}
                          className="inline-flex min-h-[36px] items-center gap-1 text-[var(--text-secondary)] hover:text-[#A53DFF] dark:hover:text-[#C084FC] transition-colors whitespace-nowrap"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>PDF</span>
                        </a>
                      )}
                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1 text-[var(--text-secondary)] hover:text-[#A53DFF] dark:hover:text-[#C084FC] transition-colors whitespace-nowrap"
                        >
                          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Verify</span>
                        </a>
                      )}
                      <a
                        href={cert.assetUrl}
                        download
                        aria-label={`Download ${cert.title}`}
                        className="inline-flex min-h-[36px] items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
                      >
                        <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Save</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Certificate Previews */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0F14]/80 p-4 sm:p-6 backdrop-blur-xs"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setPreviewCert(null);
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0.85, scale: 0.985, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC]">
                  {previewCert.issuer} · {previewCert.date}
                </p>
                <h3
                  id="cert-lightbox-title"
                  className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]"
                >
                  {previewCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[#A53DFF] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-center overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-white p-2">
              <img
                src={previewCert.previewImageUrl}
                alt={previewCert.title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[var(--text-muted)]">
                {previewCert.highlight ? `${previewCert.highlight} · ` : ''}
                {previewCert.domain}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {previewCert.assetType === 'pdf' && (
                  <a
                    href={previewCert.assetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[#A53DFF] transition-colors whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Original PDF</span>
                  </a>
                )}
                {previewCert.verifyUrl && (
                  <a
                    href={previewCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[#A53DFF] transition-colors whitespace-nowrap"
                  >
                    <span>External Verification</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={previewCert.assetUrl}
                  download
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#A53DFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#8C2BE8] transition-colors whitespace-nowrap"
                >
                  <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Certificate</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
