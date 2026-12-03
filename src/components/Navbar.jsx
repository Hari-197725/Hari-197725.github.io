import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
];

export default function Navbar({ activeSection, isDark, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/75 backdrop-blur-xl transition-colors duration-300 dark:border-[#1E2926] dark:bg-[#090D0C]/80 dark:backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="flex h-[70px] w-full items-center justify-between gap-4 px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:px-10"
      >
        {/* Left: Circular Profile Photo */}
        <a
          href="#home"
          aria-label={`${PROFILE.name} — Home`}
          className="flex shrink-0 items-center justify-self-start rounded-full ring-2 ring-indigo-500/40 transition hover:scale-105 hover:ring-indigo-500 dark:ring-emerald-500/35 dark:hover:ring-emerald-400/75"
        >
          <span className="h-10 w-10 overflow-hidden rounded-full bg-slate-900 shadow-sm dark:bg-[#111716]">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </span>
        </a>

        {/* Center: Desktop Links with Framer Motion layoutId active indicator */}
        <div className="hidden items-center justify-self-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${isActive
                  ? 'text-indigo-600 dark:text-emerald-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-[#9CA8A5] dark:hover:text-[#F4F7F6]'
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-indigo-50 ring-1 ring-indigo-200/70 dark:bg-emerald-500/15 dark:ring-emerald-500/30"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right: Icon-Only Light/Dark Toggle + Mobile Hamburger */}
        <div className="flex shrink-0 items-center justify-self-end gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            aria-pressed={isDark}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-[#F4F7F6] dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10 dark:hover:text-[#34D399] dark:focus-visible:outline-emerald-400"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="inline-flex items-center justify-center"
                >
                  <Sun className="h-4 w-4 text-amber-400 dark:text-current" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="inline-flex items-center justify-center"
                >
                  <Moon className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition hover:border-indigo-300 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-[#F4F7F6] dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10 dark:hover:text-[#34D399] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu with AnimatePresence */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-[#1E2926] dark:bg-[#090D0C]/95 md:hidden"
          >
            <div className="flex w-full flex-col gap-1 px-6 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-emerald-500/15 dark:text-emerald-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-[#9CA8A5] dark:hover:bg-[#141D1B] dark:hover:text-[#F4F7F6]'
                      }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
