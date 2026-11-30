import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownToLine,
  Award,
  BadgeCheck,
  Cpu,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Sparkles,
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
        className="relative overflow-hidden py-20 lg:py-28 bg-[var(--bg-canvas)] transition-colors duration-300"
      >
        <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/30 px-3.5 py-1 text-xs font-semibold text-cyan-300 backdrop-blur-md">
              <Cpu className="h-3.5 w-3.5 text-cyan-400" />
              <span>Technical Stack</span>
            </div>

            <h2
              id="skills-heading"
              className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl"
            >
              Skills & Core <span className="gradient-text-primary">Competencies</span>
            </h2>

            <p className="mt-3.5 text-base leading-relaxed text-[var(--text-muted)]">
              From PyTorch deep learning and LLM post-training workflows to modern full-stack web applications and cloud deployments.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {SKILL_GROUPS.map((group, index) => {
              const highlighted = isSkillGroupHighlighted(group, activeLensId);
              const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              const isTwoColItems = index >= 3;

              return (
                <div
                  key={group.id}
                  className={`devport-glass-card flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${spanClass} ${
                    highlighted
                      ? 'border-pink-500/60 shadow-[0_10px_30px_rgba(236,72,153,0.2)]'
                      : 'border-white/10 hover:border-pink-500/40 hover:shadow-xl'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 font-mono text-xs font-bold tabular-nums text-pink-400 border border-pink-500/30">
                          0{index + 1}
                        </span>
                        <h3 className="font-display text-base font-bold text-[var(--text-primary)] truncate">
                          {group.title}
                        </h3>
                      </div>
                      {highlighted && (
                        <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-pink-400 shrink-0">
                          Priority
                        </span>
                      )}
                    </div>
                    <ul
                      className={`mt-4 text-sm text-[var(--text-secondary)] ${
                        isTwoColItems
                          ? 'grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2'
                          : 'space-y-2.5'
                      }`}
                    >
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-center justify-between border-b border-white/5 pb-1.5 last:border-b-0 last:pb-0"
                        >
                          <span className="text-[13px]">{skill}</span>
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
        className="relative overflow-hidden py-20 lg:py-28 bg-[var(--bg-section-alt)] transition-colors duration-300"
      >
        <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-950/30 px-3.5 py-1 text-xs font-semibold text-pink-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-pink-400" />
              <span>Achievements & Credentials</span>
            </div>

            <h2
              id="achievements-heading"
              className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl"
            >
              Education, Honors & <span className="gradient-text-primary">Certifications</span>
            </h2>

            <p className="mt-3.5 text-base leading-relaxed text-[var(--text-muted)]">
              Academic excellence, national merit recognition, and {CERTIFICATIONS.length} verified credentials across Oracle, AWS Academy, GeeksforGeeks, ECA Australia, and LetsUpgrade.
            </p>
          </div>

          {/* Top 2-Column Honors Spotlight: B.Tech CSE + National Merit Rank #189 */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Academic Degree & 2x Dept Topper */}
            <div className="devport-glass-card flex flex-col justify-between rounded-2xl border border-white/10 p-7 shadow-xl lg:col-span-6">
              <div>
                <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 text-cyan-400 border border-cyan-400/30">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-white font-semibold">Undergraduate Degree</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{PROFILE.graduationPeriod}</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {PROFILE.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                  {PROFILE.university}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-black/30 p-4">
                  <div>
                    <p className="text-xs text-slate-400">Cumulative GPA</p>
                    <p className="mt-1 font-mono text-2xl font-extrabold tabular-nums gradient-text-primary">
                      {PROFILE.cgpa}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Academic Standing</p>
                    <p className="mt-1 font-display text-base font-bold text-pink-400">
                      {PROFILE.award}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3 border-t border-white/10 pt-5">
                <Award
                  className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400"
                  aria-hidden="true"
                />
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {PROFILE.awardDetail}
                </p>
              </div>
            </div>

            {/* National Level Merit Achievement Spotlight */}
            <div className="devport-glass-card flex flex-col justify-between rounded-2xl border border-white/10 p-7 shadow-xl lg:col-span-6">
              <div>
                <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 text-pink-400 border border-pink-500/30">
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-white font-semibold">National Merit Recognition</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">Aug 3, 2025</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  Rank #189 among 16,212 Contestants
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                  “Knowledge is Strength” National Level Online Scholarship Test
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Placed in the top 1.2% nationally in the scholarship competition organized by
                  Aaryajanani Trust and sponsored by ValueLabs (Arjun Rao, Chairman & Founder).
                </p>
              </div>

              {meritCert && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-slate-900">
                      <img
                        src={meritCert.assetUrl}
                        alt="Certificate of Merit preview"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-400">
                      Official Certificate of Merit
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(meritCert)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-cyan-400/50 bg-cyan-950/30 px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview Certificate</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Verified Certifications Catalog with Interactive Filter Tabs */}
          <div className="mt-16">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  Verified Certifications ({CERTIFICATIONS.length})
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Inspect or download any original certificate directly from the verified ledger.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter certifications by category"
                className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[var(--bg-surface)]/80 p-1.5 backdrop-blur-md"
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
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                        isSelected
                          ? 'gradient-btn-primary shadow-sm'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5'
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
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleCertifications.map((cert) => (
                <article
                  key={cert.id}
                  className="group devport-glass-card flex flex-col justify-between rounded-2xl border border-white/10 p-5 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-pink-500/40 hover:shadow-xl"
                >
                  <div>
                    {/* Visual certificate preview thumbnail */}
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      aria-label={`Preview ${cert.title}`}
                      className="mb-4 flex aspect-[16/11] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white p-2 shadow-xs transition-transform duration-300 group-hover:scale-[1.01]"
                    >
                      <img
                        src={cert.previewImageUrl}
                        alt={cert.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </button>

                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span className="truncate font-semibold text-cyan-400">
                        {cert.issuer}
                      </span>
                      <span className="font-mono tabular-nums whitespace-nowrap shrink-0 text-slate-400">
                        {cert.date}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-display text-base font-bold leading-snug text-[var(--text-primary)] group-hover:text-pink-400 transition-colors">
                      {cert.title}
                    </h4>

                    <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                      {cert.highlight ? `${cert.highlight} · ` : ''}
                      {cert.domain}
                    </p>

                    {cert.credentialId && (
                      <p className="mt-2 font-mono text-[11px] text-slate-400 truncate">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-cyan-400 hover:text-pink-400 transition-colors whitespace-nowrap"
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
                          className="inline-flex min-h-[36px] items-center gap-1 text-slate-300 hover:text-pink-400 transition-colors whitespace-nowrap"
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
                          className="inline-flex min-h-[36px] items-center gap-1 text-slate-300 hover:text-cyan-400 transition-colors whitespace-nowrap"
                        >
                          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Verify</span>
                        </a>
                      )}
                      <a
                        href={cert.assetUrl}
                        download
                        aria-label={`Download ${cert.title}`}
                        className="inline-flex min-h-[36px] items-center gap-1 text-slate-400 hover:text-white transition-colors whitespace-nowrap"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-md"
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
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0E1528] p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-semibold text-pink-400">
                  {previewCert.issuer} · {previewCert.date}
                </p>
                <h3
                  id="cert-lightbox-title"
                  className="mt-1 font-display text-xl font-bold text-white"
                >
                  {previewCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-white hover:border-pink-500 hover:text-pink-400 transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white p-2">
              <img
                src={previewCert.previewImageUrl}
                alt={previewCert.title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                {previewCert.highlight ? `${previewCert.highlight} · ` : ''}
                {previewCert.domain}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {previewCert.assetType === 'pdf' && (
                  <a
                    href={previewCert.assetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    <span>Open Original PDF</span>
                  </a>
                )}
                {previewCert.verifyUrl && (
                  <a
                    href={previewCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    <span>External Verification</span>
                    <ExternalLink className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={previewCert.assetUrl}
                  download
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl gradient-btn-primary px-4 py-2 text-xs font-semibold text-white whitespace-nowrap"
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
