import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { ThemeMode } from '../utils/theme';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#achievements' },
  { label: 'Resume', href: '#resume' },
];

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 h-18 bg-[var(--bg-surface)]/95 backdrop-blur-md border-b border-[var(--border-hairline)] transition-colors duration-200">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Circular violet monogram + crisp brand wordmark (matching reference) */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A53DFF] font-display text-base font-bold text-white shadow-xs transition-transform duration-150 group-hover:scale-105"
          >
            N
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
            {PROFILE.brandName}
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#A53DFF] dark:hover:text-[#C084FC] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle + primary violet Contact CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#A53DFF] hover:text-[#A53DFF] dark:hover:text-[#C084FC] transition-colors duration-150 shrink-0"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#A53DFF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#8C2BE8] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#A53DFF] transition-colors duration-150"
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
          className="md:hidden border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-4 shadow-md"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-[var(--text-primary)] hover:text-[#A53DFF] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#A53DFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8C2BE8] transition-colors"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
