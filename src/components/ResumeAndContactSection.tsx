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
  MessageSquare,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  EXPERIENCES,
  PROFILE,
  PROFILE_IMAGE_PATH,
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
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard write failures in non-secure or restricted contexts
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formState);
    setFormErrors(validation.errors);

    if (validation.isValid) {
      const mailtoHref = buildMailtoHref(PROFILE.email, formState);
      setSubmittedDraft({
        mailtoHref,
        senderName: formState.name.trim(),
        roleType: formState.roleType,
      });
    }
  };

  const handleResetForm = () => {
    setSubmittedDraft(null);
    setFormState({
      name: '',
      email: '',
      roleType: OPPORTUNITY_TYPES[0],
      message: '',
    });
    setFormErrors({});
  };

  return (
    <>
      {/* Resume Download & Interactive Preview Hub */}
      <section
        id="resume"
        aria-labelledby="resume-heading"
        className="relative overflow-hidden py-20 lg:py-28 bg-[var(--bg-canvas)] transition-colors duration-300"
      >
        <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/30 px-3.5 py-1 text-xs font-semibold text-cyan-300 backdrop-blur-md">
                <FileText className="h-3.5 w-3.5 text-cyan-400" />
                <span>Curriculum Vitae</span>
              </div>

              <h2
                id="resume-heading"
                className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl"
              >
                Resume & Technical <span className="gradient-text-primary">Brief</span>
              </h2>

              <p className="mt-3.5 text-base leading-relaxed text-[var(--text-muted)]">
                Download the verified ATS-ready PDF resume or preview the structured summary tailored to your hiring track.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Resume viewer mode"
                className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[var(--bg-surface)]/80 p-1.5 backdrop-blur-md"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={resumeView === 'summary'}
                  onClick={() => setResumeView('summary')}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                    resumeView === 'summary'
                      ? 'gradient-btn-primary shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5'
                  }`}
                >
                  Structured Summary
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={resumeView === 'pdf'}
                  onClick={() => setResumeView('pdf')}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                    resumeView === 'pdf'
                      ? 'gradient-btn-primary shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5'
                  }`}
                >
                  Full Resume Sheet
                </button>
              </div>

              <a
                href={RESUME_ASSET_PATH}
                download={RESUME_DOWNLOAD_FILENAME}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl gradient-btn-primary px-5 py-2 text-sm font-bold shadow-md whitespace-nowrap shrink-0"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          <div className="mt-10 devport-glass-card rounded-2xl border border-white/10 p-6 sm:p-8 shadow-xl">
            {resumeView === 'summary' ? (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left column: Recruiter fit brief */}
                <div className="flex flex-col justify-between lg:col-span-5 lg:border-r lg:border-white/10 lg:pr-8">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                      <FileText
                        className="h-4 w-4 text-pink-400"
                        aria-hidden="true"
                      />
                      <span>MD_Nasir_Hussain_Resume.pdf</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-cyan-400">1 Page · ATS Friendly</span>
                    </div>

                    <div className="mt-5 flex items-center gap-4">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-slate-900 shadow-md">
                        <img
                          src={PROFILE_IMAGE_PATH}
                          alt={PROFILE.fullName}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl font-bold text-white truncate">
                          {PROFILE.fullName}
                        </h3>
                        <p className="mt-0.5 text-sm text-slate-400 truncate">
                          {PROFILE.title} · {PROFILE.location}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-5">
                      <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">
                        Why Nasir fits {activeLens.label}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {activeLens.recruiterPitch}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <a
                      href={RESUME_ASSET_PATH}
                      download={RESUME_DOWNLOAD_FILENAME}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl gradient-btn-primary px-5 py-2 text-sm font-bold shadow-md whitespace-nowrap shrink-0"
                    >
                      <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                      <span>Save Resume PDF</span>
                    </a>

                    <a
                      href={RESUME_ASSET_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>Open in Browser</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Right column: Highlights */}
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <h4 className="font-mono text-xs font-semibold text-cyan-400 uppercase tracking-wider border-b border-white/10 pb-2">
                      Core Technical Focus
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {activeLens.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold text-pink-400 uppercase tracking-wider border-b border-white/10 pb-2">
                      Internships & Work Experience
                    </h4>
                    <div className="mt-3 space-y-4">
                      {EXPERIENCES.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="font-semibold text-white">
                              {exp.role} ·{' '}
                              <span className="font-normal text-slate-400">
                                {exp.company}
                              </span>
                            </p>
                            <span className="font-mono text-xs tabular-nums text-slate-400">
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
                    <h4 className="font-mono text-xs font-semibold text-purple-400 uppercase tracking-wider border-b border-white/10 pb-2">
                      Education & Honors
                    </h4>
                    <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-white">
                        {PROFILE.degree} — {PROFILE.university}
                      </p>
                      <span className="font-mono text-xs tabular-nums text-pink-400 font-bold">
                        {PROFILE.graduationPeriod} · CGPA {PROFILE.cgpa}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {PROFILE.awardDetail}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-white">
                  <iframe
                    src={`${RESUME_ASSET_PATH}#view=FitH`}
                    title="Resume PDF Preview"
                    className="h-[750px] w-full"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative overflow-hidden py-20 lg:py-28 bg-[var(--bg-section-alt)] transition-colors duration-300"
      >
        <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
          <div className="devport-glass-card rounded-3xl border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left contact details */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-950/30 px-3.5 py-1 text-xs font-semibold text-pink-300 backdrop-blur-md">
                    <MessageSquare className="h-3.5 w-3.5 text-pink-400" />
                    <span>Get In Touch</span>
                  </div>

                  <h2
                    id="contact-heading"
                    className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
                  >
                    Let’s Discuss Your Next <span className="gradient-text-primary">Role or Project</span>
                  </h2>

                  <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Open to AI / LLM Post-Training, Machine Learning, Computer Vision, and Full-Stack Software Engineering opportunities.
                  </p>

                  <div className="mt-8 space-y-4">
                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-xs">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-md">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-400">My Email</p>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="block truncate font-mono text-xs font-medium text-white hover:text-pink-400 transition-colors"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:border-pink-500 hover:text-pink-400 transition-colors"
                      >
                        {copiedEmail ? (
                          <Check className="h-4 w-4 text-pink-400" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-xs">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-md">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-400">Phone</p>
                        <a
                          href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                          className="font-mono text-xs font-medium tabular-nums text-white hover:text-cyan-400 transition-colors"
                        >
                          {PROFILE.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-xs">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-md">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-400">Location</p>
                        <p className="text-xs font-medium text-white">
                          {PROFILE.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 hover:border-pink-500 hover:text-white transition-colors"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Profile</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 hover:border-cyan-400 hover:text-white transition-colors"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>

              {/* Right interactive inquiry composer */}
              <div className="lg:col-span-7">
                {submittedDraft ? (
                  <div
                    className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 space-y-5"
                    data-testid="contact-confirmation"
                  >
                    <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-950/30 px-3.5 py-1 text-xs font-semibold text-pink-300">
                      <Sparkles className="h-3.5 w-3.5 text-pink-400" />
                      <span>Inquiry Ready</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white">
                      Thanks, {submittedDraft.senderName}. Your message is prepared.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      Click below to launch your default email client pre-addressed to{' '}
                      <span className="font-mono text-cyan-400">{PROFILE.email}</span> for{' '}
                      <span className="font-semibold text-pink-400">
                        {submittedDraft.roleType}
                      </span>
                      .
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={submittedDraft.mailtoHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl gradient-btn-primary px-6 py-2.5 text-sm font-bold shadow-lg whitespace-nowrap shrink-0"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                      >
                        Draft Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <p className="text-sm text-slate-400">
                      Share your opportunity details below to compose a direct message to{' '}
                      <span className="font-semibold text-cyan-400">
                        {PROFILE.email}
                      </span>
                      .
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-300"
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
                          placeholder="e.g. Recruiter / Hiring Lead"
                          className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500"
                        />
                        {formErrors.name && (
                          <p role="alert" className="mt-1.5 text-xs text-rose-400">
                            {formErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-slate-300"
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
                          className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500"
                        />
                        {formErrors.email && (
                          <p role="alert" className="mt-1.5 text-xs text-rose-400">
                            {formErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-role"
                        className="block text-xs font-semibold text-slate-300"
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
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0E1528] px-4 py-2.5 text-sm text-white focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500"
                      >
                        {OPPORTUNITY_TYPES.map((roleOption) => (
                          <option key={roleOption} value={roleOption} className="bg-[#0E1528] text-white">
                            {roleOption}
                          </option>
                        ))}
                      </select>
                      {formErrors.roleType && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-400">
                          {formErrors.roleType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-300"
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
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500"
                      />
                      {formErrors.message && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-400">
                          {formErrors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl gradient-btn-primary px-7 py-3 text-sm font-bold shadow-lg whitespace-nowrap shrink-0"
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
