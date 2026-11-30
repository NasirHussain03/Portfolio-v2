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
import { AboutSection } from './components/AboutSection';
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
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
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

        <AboutSection />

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

      {/* DevPort Sleek Cosmic Footer */}
      <footer className="border-t border-white/10 bg-[#070A14] py-12 text-xs text-slate-400">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <a href="#top" className="inline-flex items-center gap-3 text-white group">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-pink-500 to-purple-600 font-display text-sm font-extrabold text-white shadow-md transition-transform duration-200 group-hover:scale-105"
            >
              NH
            </span>
            <div className="flex flex-col">
              <span className="font-display text-base font-bold tracking-tight">
                {PROFILE.fullName}
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                AI & Full-Stack Engineer
              </span>
            </div>
          </a>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#about"
              className="hover:text-pink-400 transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              className="hover:text-pink-400 transition-colors"
            >
              Projects
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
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

          <p className="text-slate-500">
            © {new Date().getFullYear()} {PROFILE.fullName}. Built with React & Vite.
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
