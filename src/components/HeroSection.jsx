import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import JavaCodeBackground from './JavaCodeBackground';
import { SocialIconLinks } from './SocialLinks';
import { PROFILE } from '../data/portfolioData';

const PRIMARY_STACK = [
  { name: 'Java 17', dotClass: 'bg-orange-500' },
  { name: 'Spring Boot', dotClass: 'bg-emerald-500' },
  { name: 'PostgreSQL', dotClass: 'bg-sky-500' },
  { name: 'Firebase Auth', dotClass: 'bg-amber-500' },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      <JavaCodeBackground />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Hero Intro */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 backdrop-blur-sm dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300 sm:text-sm">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Open to Java Backend Roles
          </div>

          <h1
            id="hero-heading"
            className="bg-gradient-to-r from-slate-900 via-indigo-800 to-indigo-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent dark:from-white dark:via-indigo-200 dark:to-indigo-400 sm:text-5xl lg:text-6xl"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-2 text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-200 sm:text-xl">
            {PROFILE.role}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          {/* Single-Line Action Row on Desktop, Clean Wrap on Small Screens */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold whitespace-nowrap text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              Contact Me
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <SocialIconLinks />
          </div>
        </motion.div>

        {/* Right Side: Balanced Profile Summary Card */}
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          aria-label="Profile Summary"
          className="rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35 lg:col-span-5"
        >
          <h2 className="border-b border-slate-200/80 pb-3 text-xs font-bold tracking-wider text-indigo-600 uppercase dark:border-slate-800 dark:text-indigo-400">
            Profile Summary
          </h2>

          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                TARGET ROLE
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {PROFILE.targetRole}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                CORE FOCUS
              </dt>
              <dd className="mt-1 text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200">
                {PROFILE.coreFocus}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                PRIMARY STACK
              </dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {PRIMARY_STACK.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-slate-50/90 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/85 dark:text-slate-200"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${tech.dotClass}`} aria-hidden="true" />
                    {tech.name}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}
