import { useState, type FormEvent } from 'react';
import {
  ArrowDownToLine,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  RESUME_ASSET_PATH,
  RESUME_DOWNLOAD_FILENAME,
  type RoleLens,
} from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormInput,
} from '../utils/portfolioLogic';
import { ProfilePortrait } from './ProfilePortrait';

interface ResumeAndContactSectionProps {
  activeLens: RoleLens;
}

const OPPORTUNITY_TYPES = [
  'AI / LLM Post-Training Role',
  'AI Engineer',
  'Data Engineer',
  'Full-Stack Software Engineer',
  'Machine Learning / Computer Vision',
  'AI Trainer / Data Annotation Specialist',
  'Freelance / Technical Collaboration',
];

export function ResumeAndContactSection({ activeLens }: ResumeAndContactSectionProps) {
  const [resumeView, setResumeView] = useState<'summary' | 'pdf'>('summary');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    email: '',
    roleType: OPPORTUNITY_TYPES[0],
    message: '',
  });
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [submittedDraft, setSubmittedDraft] = useState<{
    mailtoHref: string;
    senderName: string;
    roleType: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formState);
    if (!validation.isValid) {
      setFormErrors(validation.errors);
      setSubmittedDraft(null);
      return;
    }

    setFormErrors({});
    setSubmittedDraft({
      mailtoHref: buildMailtoHref(PROFILE.email, formState),
      senderName: formState.name.trim(),
      roleType: formState.roleType,
    });
  };

  const handleResetForm = () => {
    setFormState({
      name: '',
      email: '',
      roleType: OPPORTUNITY_TYPES[0],
      message: '',
    });
    setFormErrors({});
    setSubmittedDraft(null);
  };

  return (
    <>
      {/* Resume Download & Interactive Preview Hub */}
      <section
        id="resume"
        aria-labelledby="resume-heading"
        className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-24 transition-colors duration-200"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC]">
                Curriculum Vitae
              </p>
              <h2
                id="resume-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Resume & Technical Brief
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                Download the complete one-page PDF resume or preview the structured summary tailored
                to your hiring track.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Resume viewer mode"
                className="flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={resumeView === 'summary'}
                  onClick={() => setResumeView('summary')}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    resumeView === 'summary'
                      ? 'bg-[#A53DFF] text-white shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Structured Summary
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={resumeView === 'pdf'}
                  onClick={() => setResumeView('pdf')}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    resumeView === 'pdf'
                      ? 'bg-[#A53DFF] text-white shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Full Resume Sheet
                </button>
              </div>

              <a
                href={RESUME_ASSET_PATH}
                download={RESUME_DOWNLOAD_FILENAME}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#A53DFF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#8C2BE8] transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
            {resumeView === 'summary' ? (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left column: Recruiter fit brief */}
                <div className="flex flex-col justify-between lg:col-span-5 lg:border-r lg:border-[var(--border-hairline)] lg:pr-8">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                      <FileText
                        className="h-4 w-4 text-[#A53DFF] dark:text-[#C084FC]"
                        aria-hidden="true"
                      />
                      <span>MD_Nasir_Hussain_Resume.pdf</span>
                      <span aria-hidden="true">·</span>
                      <span>1 Page · ATS Friendly</span>
                    </div>

                    <div className="mt-5 flex items-center gap-4">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                        <ProfilePortrait variant="avatar" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] truncate">
                          {PROFILE.fullName}
                        </h3>
                        <p className="mt-0.5 text-sm text-[var(--text-muted)] truncate">
                          {PROFILE.title} · {PROFILE.location}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-[var(--border-hairline)] pt-5">
                      <p className="text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC]">
                        Why Nasir fits {activeLens.label}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {activeLens.recruiterPitch}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                    <a
                      href={RESUME_ASSET_PATH}
                      download={RESUME_DOWNLOAD_FILENAME}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#A53DFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8C2BE8] transition-colors whitespace-nowrap shrink-0"
                    >
                      <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                      <span>Save Resume PDF</span>
                    </a>
                    <a
                      href={RESUME_ASSET_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:border-[#A53DFF] hover:text-[#A53DFF] dark:hover:text-[#C084FC] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open Official PDF</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Right column: Structured ATS snapshot */}
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      Experience Snapshot
                    </p>
                    <div className="mt-3 divide-y divide-[var(--border-hairline)]/60">
                      {EXPERIENCES.map((exp) => (
                        <div
                          key={exp.id}
                          className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-baseline"
                        >
                          <p className="text-sm font-semibold text-[var(--text-primary)]">
                            {exp.role}{' '}
                            <span className="font-normal text-[var(--text-muted)]">
                              — {exp.company}
                            </span>
                          </p>
                          <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                            {exp.period}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      Featured Technical Projects
                    </p>
                    <div className="mt-3 divide-y divide-[var(--border-hairline)]/60">
                      {PROJECTS.slice(0, 3).map((proj) => (
                        <div
                          key={proj.id}
                          className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-baseline"
                        >
                          <p className="text-sm font-semibold text-[var(--text-primary)]">
                            {proj.title}
                          </p>
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {proj.stack.slice(0, 4).join(' · ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-2 border-t border-[var(--border-hairline)] pt-4 sm:flex-row sm:items-baseline">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {PROFILE.degree} · {PROFILE.university}
                    </p>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#A53DFF] dark:text-[#C084FC]">
                      CGPA {PROFILE.cgpa}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div data-testid="full-resume-sheet" className="mx-auto max-w-3xl">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                  <p className="text-xs text-[var(--text-muted)]">
                    Verified 1-page resume transcript ·{' '}
                    <span className="font-mono text-[var(--text-primary)]">
                      {RESUME_DOWNLOAD_FILENAME}
                    </span>
                  </p>
                  <div className="flex items-center gap-4 text-xs font-semibold">
                    <a
                      href={RESUME_ASSET_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#A53DFF] dark:text-[#C084FC] hover:underline underline-offset-4"
                    >
                      <span>Open Original PDF</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={RESUME_ASSET_PATH}
                      download={RESUME_DOWNLOAD_FILENAME}
                      className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[#A53DFF]"
                    >
                      <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>

                {/* Authentic Paper CV Layout */}
                <div className="space-y-6 text-sm text-[var(--text-secondary)]">
                  <div className="border-b border-[var(--border-hairline)] pb-4 text-center">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                      {PROFILE.fullName}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#A53DFF] dark:text-[#C084FC]">
                      {PROFILE.title}
                    </p>
                    <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                      {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold text-[var(--text-primary)] border-b border-[var(--border-hairline)] pb-1.5">
                      Professional Summary
                    </h4>
                    <p className="mt-2.5 leading-relaxed text-[var(--text-secondary)]">
                      Motivated and detail-oriented Computer Science and Engineering graduate with
                      hands-on experience in full-stack web development and artificial intelligence
                      (LLM post-training). Proficient in Python, Java, JavaScript, and modern web
                      frameworks, with a proven track record of building secure, scalable
                      applications and real-time detection systems. Recognized as a Department
                      Topper for consecutive academic years.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold text-[var(--text-primary)] border-b border-[var(--border-hairline)] pb-1.5">
                      Internships & Work Experience
                    </h4>
                    <div className="mt-3 space-y-4">
                      {EXPERIENCES.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="font-semibold text-[var(--text-primary)]">
                              {exp.role} ·{' '}
                              <span className="font-normal text-[var(--text-muted)]">
                                {exp.company}
                              </span>
                            </p>
                            <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                              {exp.period}
                            </span>
                          </div>
                          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {exp.highlights.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold text-[var(--text-primary)] border-b border-[var(--border-hairline)] pb-1.5">
                      Education & Honors
                    </h4>
                    <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-[var(--text-primary)]">
                        {PROFILE.degree} — {PROFILE.university}
                      </p>
                      <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                        {PROFILE.graduationPeriod} · CGPA {PROFILE.cgpa}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {PROFILE.awardDetail}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section — Signature Brooklyn Elevated White Card */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-[var(--border-hairline)] bg-[var(--bg-section-alt)] py-20 lg:py-24 transition-colors duration-200"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left contact details with violet icon tiles */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <h2
                    id="contact-heading"
                    className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
                  >
                    Let’s discuss your next role or project
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Open to AI / LLM Post-Training, Machine Learning, Data Annotation, and
                    Full-Stack Software Engineering opportunities.
                  </p>

                  <div className="mt-7 space-y-4">
                    <div className="flex items-center gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-section-alt)] p-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#A53DFF] text-white">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[var(--text-muted)]">My Email</p>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="block truncate font-mono text-xs font-medium text-[var(--text-primary)] hover:text-[#A53DFF] dark:hover:text-[#C084FC]"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#A53DFF] hover:text-[#A53DFF] transition-colors"
                      >
                        {copiedEmail ? (
                          <Check className="h-4 w-4 text-[#A53DFF]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-section-alt)] p-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[#A53DFF] dark:text-[#C084FC]">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs text-[var(--text-muted)]">Call Me</p>
                        <a
                          href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                          className="font-mono text-xs font-medium tabular-nums text-[var(--text-primary)] hover:text-[#A53DFF]"
                        >
                          {PROFILE.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-section-alt)] p-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[#A53DFF] dark:text-[#C084FC]">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs text-[var(--text-muted)]">Location</p>
                        <p className="text-xs font-medium text-[var(--text-primary)]">
                          {PROFILE.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-section-alt)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[#A53DFF] hover:text-[#A53DFF] dark:hover:text-[#C084FC] transition-colors"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-section-alt)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[#A53DFF] hover:text-[#A53DFF] dark:hover:text-[#C084FC] transition-colors"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              {/* Right interactive inquiry composer with validation */}
              <div className="lg:col-span-7">
                {submittedDraft ? (
                  <div
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-section-alt)] p-6 sm:p-8 space-y-5"
                    data-testid="contact-confirmation"
                  >
                    <p className="text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC]">
                      Inquiry ready
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      Thanks, {submittedDraft.senderName}. Your message is prepared.
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      Click below to launch your default email client pre-addressed to{' '}
                      <span className="font-mono text-[var(--text-primary)]">{PROFILE.email}</span>{' '}
                      for{' '}
                      <span className="font-semibold text-[var(--text-primary)]">
                        {submittedDraft.roleType}
                      </span>
                      .
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={submittedDraft.mailtoHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#A53DFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8C2BE8] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[#A53DFF] transition-colors whitespace-nowrap shrink-0"
                      >
                        Draft Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <p className="text-sm text-[var(--text-muted)]">
                      Share your opportunity details below to compose a clean message directly to{' '}
                      <span className="font-medium text-[var(--text-primary)]">
                        {PROFILE.email}
                      </span>
                      .
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[var(--text-secondary)]"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="e.g. Ananya Verma"
                          className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#A53DFF] focus:outline-none"
                        />
                        {formErrors.name && (
                          <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                            {formErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[var(--text-secondary)]"
                        >
                          Work Email *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="you@company.com"
                          className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#A53DFF] focus:outline-none"
                        />
                        {formErrors.email && (
                          <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                            {formErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-role"
                        className="block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        Role or Opportunity Type
                      </label>
                      <select
                        id="contact-role"
                        name="roleType"
                        value={formState.roleType}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, roleType: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[#A53DFF] focus:outline-none"
                      >
                        {OPPORTUNITY_TYPES.map((roleOption) => (
                          <option key={roleOption} value={roleOption}>
                            {roleOption}
                          </option>
                        ))}
                      </select>
                      {formErrors.roleType && (
                        <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {formErrors.roleType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Share role scope, team focus, or interview timeline..."
                        className="mt-1.5 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#A53DFF] focus:outline-none"
                      />
                      {formErrors.message && (
                        <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {formErrors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#A53DFF] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#8C2BE8] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Submit Inquiry</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
