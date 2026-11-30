/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  PROFILE,
  PROJECTS,
  RESUME_ASSET_PATH,
  RESUME_DOWNLOAD_FILENAME,
  ROLE_LENSES,
  type ProjectCategory,
  type ProjectItem,
  type RoleLensId,
} from './data/portfolioData';
import { filterAndSortProjects, getRoleLensById } from './utils/portfolioLogic';
import {
  applyThemeToRoot,
  getNextTheme,
  resolveInitialTheme,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from './utils/theme';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsAndAchievementsSection } from './components/SkillsAndAchievementsSection';
import { ResumeAndContactSection } from './components/ResumeAndContactSection';
import { ProjectModal } from './components/ProjectModal';

function getInitialBrowserTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark =
      window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    return resolveInitialTheme(stored, prefersDark);
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialBrowserTheme);
  const [activeLensId, setActiveLensId] = useState<RoleLensId>('all');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    applyThemeToRoot(document.documentElement, theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => getNextTheme(prev));
  };

  const activeLens = useMemo(
    () => getRoleLensById(ROLE_LENSES, activeLensId),
    [activeLensId],
  );

  const visibleProjects = useMemo(
    () => filterAndSortProjects(PROJECTS, activeCategory, activeLensId),
    [activeCategory, activeLensId],
  );

  const handleOpenProjectById = (projectId: string) => {
    const found = PROJECTS.find((project) => project.id === projectId);
    if (found) {
      setSelectedProject(found);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#111317] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-[#F4F4F5] dark:focus:text-[#111317]"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content">
        <HeroSection
          activeLens={activeLens}
          onSelectLens={setActiveLensId}
          onOpenProjectById={handleOpenProjectById}
        />

        <ProjectsSection
          projects={visibleProjects}
          activeCategory={activeCategory}
          activeLensId={activeLensId}
          onSelectCategory={setActiveCategory}
          onOpenProject={setSelectedProject}
        />

        <ExperienceSection activeLensId={activeLensId} />

        <SkillsAndAchievementsSection activeLensId={activeLensId} />

        <ResumeAndContactSection activeLens={activeLens} />
      </main>

      {/* Brooklyn-Style Clean Dark Slate Footer */}
      <footer className="border-t border-white/10 bg-[#2B384C] dark:bg-[#090B10] py-10 text-xs text-[#CBD5E1]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <a href="#top" className="inline-flex items-center gap-2.5 text-white">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#A53DFF] font-display text-sm font-bold text-white"
            >
              N
            </span>
            <span className="font-display text-base font-bold tracking-tight">
              {PROFILE.fullName}
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={RESUME_ASSET_PATH}
              download={RESUME_DOWNLOAD_FILENAME}
              className="hover:text-white transition-colors"
            >
              Resume PDF
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-white transition-colors"
            >
              Email
            </a>
          </div>

          <p className="text-[#94A3B8]">
            © {new Date().getFullYear()} {PROFILE.fullName}
          </p>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
