import { ArrowRight, ExternalLink, Github } from 'lucide-react';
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
  { id: 'ai-cv', label: 'AI & Computer Vision' },
  { id: 'full-stack', label: 'Full-Stack Systems' },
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
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Clean Centered Editorial Header (Brooklyn Portfolio Style) */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="projects-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Portfolio
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
            Selected AI pipelines, computer vision systems, and full-stack platforms from{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#A53DFF] dark:text-[#C084FC] hover:underline underline-offset-4"
            >
              github.com/{PROFILE.githubHandle}
            </a>
            .
          </p>

          {/* Interactive Category Filter Control */}
          <div className="mt-7 flex flex-col items-center gap-2">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center justify-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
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
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#A53DFF] text-white shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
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

        {/* Clean Project Card Grid */}
        {projects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              No projects match this category filter.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="mt-4 inline-flex items-center rounded-md bg-[#A53DFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#8C2BE8] transition-colors"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div
            data-testid="projects-grid"
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
          >
            {projects.map((project) => {
              const isLensMatch =
                activeLensId !== 'all' && project.relevantRoles.includes(activeLensId);

              return (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] lg:col-span-6 ${
                    isLensMatch
                      ? 'border-[#A53DFF]/55 dark:border-[#C084FC]/55'
                      : 'border-[var(--border-hairline)] hover:border-[#A53DFF]/40'
                  }`}
                >
                  <div>
                    {/* Visual Diagram Header */}
                    <div className="p-5 pb-0">
                      <ProjectDiagram type={project.diagramType} compact={!project.featured} />
                    </div>

                    <div className="p-6">
                      {/* Clean unboxed category kicker */}
                      <div className="flex items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="truncate font-semibold text-[#A53DFF] dark:text-[#C084FC]">
                            {project.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums shrink-0">{project.year}</span>
                          {isLensMatch && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-[var(--text-primary)] shrink-0">
                                Role match
                              </span>
                            </>
                          )}
                        </div>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#A53DFF] dark:text-[#C084FC] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>

                      <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                        {project.stack.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Clean Action Footer (Brooklyn Case Study Button Style) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] px-6 py-4">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      aria-label={`Inspect architecture for ${project.title}`}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#A53DFF] px-4 py-2 text-xs font-semibold text-[#A53DFF] dark:text-[#C084FC] dark:border-[#C084FC]/60 hover:bg-[#A53DFF] hover:text-white dark:hover:bg-[#A53DFF] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Case Study</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View GitHub source for ${project.title}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-10 text-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#A53DFF] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#8C2BE8] transition-colors whitespace-nowrap"
          >
            <span>More Projects on GitHub</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
