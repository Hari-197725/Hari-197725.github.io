import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import { SocialIconLinks } from './components/SocialLinks';
import { PROFILE } from './data/portfolioData';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];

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
        setActiveSection('contact');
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
      <div className="relative min-h-screen text-slate-900 dark:text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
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
          <ContactSection />
        </main>

        <footer className="border-t border-slate-200/80 bg-white/70 py-7 backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-950/70">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-slate-500 dark:text-slate-400 sm:px-6 sm:text-sm">
            <p>
              &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Tailwind CSS &amp; Framer Motion.
            </p>
            <div className="flex items-center gap-4">
              <SocialIconLinks size="sm" />
              <a
                href="#home"
                className="font-semibold text-slate-700 transition hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                Back to top ↑
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
