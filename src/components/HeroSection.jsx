import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import HeroScene from './HeroScene';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection({ isDark }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      <HeroScene isDark={isDark} />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Hero Intro */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/90 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 backdrop-blur-sm dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-indigo-500 dark:bg-sky-400" />
            {PROFILE.role} · {PROFILE.headlineStack}
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={PROFILE.resumeUrl}
              download="Hariharan_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-100 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-slate-400">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium transition hover:text-indigo-600 dark:hover:text-indigo-300"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              {PROFILE.githubDisplay}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-medium transition hover:text-indigo-600 dark:hover:text-indigo-300"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              {PROFILE.linkedinDisplay}
            </a>
          </div>
        </motion.div>

        {/* Right Glassmorphic Profile Overview Card */}
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          aria-label="Quick Profile Overview"
          className="rounded-2xl border border-slate-200/80 bg-white/75 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/70 dark:shadow-black/30 lg:col-span-5"
        >
          <div className="mb-4 flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800">
            <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              profile.summary
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
              Madurai, IN
            </span>
          </div>

          <dl className="space-y-4">
            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Target Role
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {PROFILE.targetRole}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Primary Stack
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {PROFILE.headlineStack}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Auth &amp; API Docs
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                Firebase Auth · Swagger / OpenAPI
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Location
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {PROFILE.location}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Languages
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {PROFILE.languages.join(', ')}
              </dd>
            </div>
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}
