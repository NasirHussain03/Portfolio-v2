import { ArrowRight, ExternalLink, FolderKanban, Github } from 'lucide-react';
import {
  PROFILE,
  type ProjectCategory,
  type ProjectItem,
  type RoleLensId,
} from '../data/portfolioData';
import { ProjectDiagram } from './ProjectDiagram';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  activeCategory: ProjectCategory;
  activeLensId: RoleLensId;
  onSelectCategory: (category: ProjectCategory) => void;
  onOpenProject: (project: ProjectItem) => void;
}

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-cv', label: 'AI & Vision' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'automation', label: 'Automation & Tools' },
];

export function ProjectsSection({
  projects,
  activeCategory,
  activeLensId,
  onSelectCategory,
  onOpenProject,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden py-20 lg:py-28 bg-[var(--bg-canvas)] transition-colors duration-300"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-600/10 blur-3xl"
      />

      <div className="mx-auto max-w-[1240px] px-6 lg:px-8">
        {/* Section Header (Centered Pill + Heading + Subtitle, matching Image 3) */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-950/30 px-4 py-1.5 text-xs font-semibold text-purple-300 backdrop-blur-md">
            <FolderKanban className="h-3.5 w-3.5 text-purple-400" />
            <span>Portfolio</span>
          </div>

          <h2
            id="projects-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl"
          >
            Featured <span className="gradient-text-primary">Projects</span>
          </h2>

          <p className="mt-3.5 text-base leading-relaxed text-[var(--text-muted)]">
            A collection of my recent work showcasing AI engineering, computer vision, and full-stack development.
          </p>

          {/* Interactive Category Filter Pills */}
          <div className="mt-8 flex flex-col items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-white/10 dark:border-white/10 bg-[var(--bg-surface)]/80 p-1.5 backdrop-blur-md"
            >
              {CATEGORY_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectCategory(tab.id)}
                    className={`rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                      isSelected
                        ? 'gradient-btn-primary shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
              Showing {projects.length} {projects.length === 1 ? 'project' : 'projects'}
              {activeLensId !== 'all' ? ' · Prioritized for active lens' : ''}
            </p>
          </div>
        </div>

        {/* 3-Column Glassmorphic Project Card Grid (DevPort Image 3) */}
        {projects.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-white/10 bg-[var(--bg-surface)] p-12 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              No projects match this category filter.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="mt-4 inline-flex items-center rounded-xl gradient-btn-primary px-5 py-2 text-xs font-semibold"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div
            data-testid="projects-grid"
            className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project) => {
              const isLensMatch =
                activeLensId !== 'all' && project.relevantRoles.includes(activeLensId);

              return (
                <article
                  key={project.id}
                  className={`group devport-glass-card flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 ${
                    isLensMatch
                      ? 'border-pink-500/60 shadow-[0_10px_30px_rgba(236,72,153,0.2)]'
                      : 'border-white/10 hover:border-pink-500/40 hover:shadow-[0_15px_35px_rgba(236,72,153,0.15)]'
                  }`}
                >
                  <div>
                    {/* Top Visual Diagram / Preview Banner */}
                    <div className="relative h-44 w-full overflow-hidden bg-[#0A0E1A] p-4 flex items-center justify-center border-b border-white/5 group-hover:bg-[#0E1528] transition-colors">
                      <div className="w-full max-w-[95%] transition-transform duration-300 group-hover:scale-[1.02]">
                        <ProjectDiagram type={project.diagramType} compact={true} />
                      </div>

                      {/* Year pill */}
                      <span className="absolute top-3 right-3 rounded-md bg-black/60 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-300 backdrop-blur-xs">
                        {project.year}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 sm:p-6">
                      {/* Tech / Category Badge Pills */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300">
                          {project.categoryLabel}
                        </span>
                        {project.stack.slice(0, 2).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {isLensMatch && (
                          <span className="rounded-full border border-pink-500/30 bg-pink-500/10 px-2 py-0.5 text-[10px] font-bold text-pink-300">
                            ★ Match
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="mt-3.5 font-display text-lg font-bold tracking-tight text-[var(--text-primary)] group-hover:text-pink-400 transition-colors line-clamp-1">
                        {project.title}
                      </h3>

                      {/* Concise Description */}
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5 bg-black/20">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-pink-400 transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Source code for ${project.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors"
                        title="GitHub Repo"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Live demo for ${project.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors"
                          title="Live Demo"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom CTA to GitHub */}
        <div className="mt-14 text-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl gradient-btn-primary px-7 py-2.5 text-sm font-bold shadow-lg"
          >
            <span>More Projects on GitHub</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
