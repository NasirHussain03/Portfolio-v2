import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectDiagram } from './ProjectDiagram';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B0F]/75 p-4 sm:p-6 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        initial={{ opacity: 0.85, scale: 0.985, y: 6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div>
            <p className="text-xs font-medium text-[var(--text-muted)]">
              <span>{project.categoryLabel}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-muted)]">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectDiagram type={project.diagramType} />
        </div>

        {/* Specification row */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[var(--border-hairline)] py-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-xs text-[var(--text-muted)]">{metric.label}</p>
              <p className="mt-0.5 font-mono text-sm font-medium text-[var(--text-primary)]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.summary}
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
              Architecture & Implementation
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.architectureHighlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
              Key Engineering Decisions
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.engineeringDecisions.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-primary)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-4">
            <p className="text-xs font-medium text-[var(--text-muted)]">Technologies</p>
            <p className="mt-1 font-mono text-xs text-[var(--text-primary)]">
              {project.stack.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#A53DFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8C2BE8] transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View GitHub Repository</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:border-[#A53DFF] hover:text-[#A53DFF] dark:hover:text-[#C084FC] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center rounded-lg px-4 py-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}
