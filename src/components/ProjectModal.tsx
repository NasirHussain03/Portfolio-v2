import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Sparkles, X } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-md"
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
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-[#0E1528] p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
              <span className="rounded-full bg-cyan-950/40 border border-cyan-500/30 px-2.5 py-0.5">
                {project.categoryLabel}
              </span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="font-mono tabular-nums text-slate-400">{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-slate-300">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-white hover:border-pink-500 hover:text-pink-400 transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 rounded-2xl overflow-hidden border border-white/5 bg-[#090D1A] p-4">
          <ProjectDiagram type={project.diagramType} />
        </div>

        {/* Specification row */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-xs text-slate-400">{metric.label}</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-pink-400">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-display text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-pink-400" />
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {project.summary}
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              Architecture & Implementation
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-300">
              {project.architectureHighlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">
              Key Engineering Decisions
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-300">
              {project.engineeringDecisions.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-500" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/10 pt-4">
            <p className="text-xs font-semibold text-slate-400">Technologies</p>
            <p className="mt-1 font-mono text-xs text-cyan-300">
              {project.stack.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl gradient-btn-primary px-5 py-2 text-xs font-bold shadow-md whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View GitHub Repository</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}
