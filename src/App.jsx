import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Download, Mail, Phone } from 'lucide-react';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import { SocialIconLinks } from './components/SocialLinks';
import { PROFILE } from './data/portfolioData';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience'];

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') !== 'light';
    } catch {
      return true;
    }
  });

  const [activeSection, setActiveSection] = useState('home');
  const [highlightedProjectIds, setHighlightedProjectIds] = useState([]);
  const highlightTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleViewRelatedProjects = (projectIds) => {
    if (!projectIds || projectIds.length === 0) return;

    setHighlightedProjectIds(projectIds);
    if (highlightTimerRef.current) {
      clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = setTimeout(() => {
      setHighlightedProjectIds([]);
    }, 2800);

    const targetEl =
      document.getElementById(`project-${projectIds[0]}`) ||
      document.getElementById('projects');
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const updateActive = () => {
      const scrollPos = window.scrollY + 140;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;

      if (atBottom) {
        setActiveSection('experience');
        return;
      }

      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-900 dark:text-[#F4F7F6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white dark:focus:bg-[#10B981] dark:focus:text-[#05110D]"
        >
          Skip to main content
        </a>

        <AmbientBackground />

        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection onViewProjects={handleViewRelatedProjects} />
          <ProjectsSection highlightedProjectIds={highlightedProjectIds} />
          <ExperienceSection />
        </main>

        <footer className="border-t border-slate-200/80 bg-white/75 py-5 backdrop-blur-sm dark:border-[#1E2926] dark:bg-[#090D0C] dark:text-[#647470]">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-600 sm:px-6 lg:flex-row lg:gap-6 dark:text-[#647470]">
            <p className="text-center font-medium lg:text-left">
              &copy; {new Date().getFullYear()} {PROFILE.name}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-1.5 font-medium text-slate-700 transition hover:text-indigo-600 dark:text-[#9CA8A5] dark:hover:text-[#34D399]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-indigo-600 transition dark:text-[#647470] dark:group-hover:text-[#34D399]" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="group inline-flex items-center gap-1.5 font-medium text-slate-700 transition hover:text-indigo-600 dark:text-[#9CA8A5] dark:hover:text-[#34D399]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-sky-600 transition dark:text-[#647470] dark:group-hover:text-[#34D399]" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              <SocialIconLinks size="sm" />
              <a
                href={PROFILE.resumeUrl}
                download="Hariharan_Resume.pdf"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/90 px-3 text-xs font-semibold whitespace-nowrap text-indigo-700 transition hover:border-indigo-400 hover:bg-indigo-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-[#F4F7F6] dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10 dark:hover:text-[#34D399] dark:focus-visible:outline-emerald-400"
              >
                <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Resume
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
