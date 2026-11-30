import { useState } from 'react';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { ThemeMode } from '../utils/theme';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 h-20 bg-[var(--bg-canvas)]/85 backdrop-blur-xl border-b border-[var(--border-hairline)] transition-colors duration-200">
      <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-6 px-6 lg:px-8">
        {/* Brand / Logo */}
        <a
          href="#top"
          className="inline-flex items-center gap-3.5 whitespace-nowrap shrink-0 group"
        >
          <span
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-pink-500 to-purple-600 font-display text-base font-extrabold text-white shadow-[0_0_20px_rgba(217,70,239,0.35)] transition-transform duration-200 group-hover:scale-105"
          >
            NH
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
              {PROFILE.fullName}
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)] -mt-0.5">
              AI & Full-Stack Engineer
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap py-1 transition-colors duration-150 hover:text-pink-500 dark:hover:text-pink-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA + Theme Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--text-primary)] hover:border-pink-500/50 hover:text-pink-500 transition-colors duration-150 shadow-xs"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl gradient-btn-primary px-5 py-2.5 text-xs font-bold tracking-wide uppercase transition-all duration-200 whitespace-nowrap shadow-md"
          >
            <span>Hire Me</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden items-center justify-center h-10 w-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-pink-500 transition-colors duration-150"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-2xl px-6 py-5 shadow-2xl"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[var(--text-secondary)] hover:text-pink-500 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl gradient-btn-primary py-3 text-sm font-bold tracking-wide uppercase shadow-md"
            >
              <span>Hire Me</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
