import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import JavaCodeBackground from './JavaCodeBackground';
import { SocialIconLinks } from './SocialLinks';
import { PROFILE } from '../data/portfolioData';

const FLOATING_PILLS = [
  {
    label: 'Java 17',
    dotClass: 'bg-orange-500',
    positionClass: '-left-4 top-3 sm:-left-8 sm:top-4',
    yRange: [0, -6, 0],
    duration: 4.2,
    delay: 0,
  },
  {
    label: 'Spring Boot',
    dotClass: 'bg-emerald-500',
    positionClass: '-right-4 top-10 sm:-right-8 sm:top-12',
    yRange: [0, 6, 0],
    duration: 4.8,
    delay: 0.4,
  },
  {
    label: 'PostgreSQL',
    dotClass: 'bg-sky-500',
    positionClass: '-left-4 bottom-10 sm:-left-8 sm:bottom-12',
    yRange: [0, 5, 0],
    duration: 4.5,
    delay: 0.2,
  },
  {
    label: 'Firebase Auth',
    dotClass: 'bg-amber-500',
    positionClass: '-right-4 bottom-3 sm:-right-7 sm:bottom-4',
    yRange: [0, -5, 0],
    duration: 5.1,
    delay: 0.6,
  },
];

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-24"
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

        {/* Right Side: Profile Photo + Floating Tech Pills + Compact Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          className="flex flex-col items-center lg:col-span-5"
        >
          {/* Photo Frame with Ambient Glow & Floating Tech Pills */}
          <div className="relative mx-auto w-52 sm:w-60 lg:w-64">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-500/30 via-sky-400/25 to-violet-500/30 blur-2xl dark:from-indigo-500/35 dark:via-sky-500/25 dark:to-violet-500/30"
            />

            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-indigo-600 to-sky-500 shadow-2xl shadow-indigo-950/10 ring-1 ring-white/40 dark:border-slate-700/80 dark:shadow-black/50 dark:ring-white/10">
              {!imgError ? (
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  onError={() => setImgError(true)}
                  className="h-full w-full scale-115 object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-mono text-4xl font-bold tracking-wider text-white">
                  {PROFILE.initials}
                </div>
              )}
            </div>

            {FLOATING_PILLS.map((pill) => (
              <motion.div
                key={pill.label}
                aria-hidden="true"
                animate={{ y: pill.yRange }}
                transition={{
                  duration: pill.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: pill.delay,
                }}
                className={`pointer-events-none absolute z-10 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/85 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-slate-800 shadow-lg shadow-slate-900/10 backdrop-blur-md dark:border-slate-700/80 dark:bg-slate-900/85 dark:text-slate-100 dark:shadow-black/40 sm:px-3 sm:py-1.5 sm:text-xs ${pill.positionClass}`}
              >
                <span className={`h-2 w-2 rounded-full ${pill.dotClass}`} />
                {pill.label}
              </motion.div>
            ))}
          </div>

          {/* Compact Profile Summary Card */}
          <aside
            aria-label="Profile Summary"
            className="mt-6 w-full max-w-md rounded-2xl border border-slate-200/85 bg-white/80 p-5 shadow-xl shadow-slate-900/5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/35"
          >
            <h2 className="border-b border-slate-200/80 pb-2.5 text-xs font-bold tracking-wider text-indigo-600 uppercase dark:border-slate-800 dark:text-indigo-400">
              Profile Summary
            </h2>

            <dl className="mt-3.5 space-y-3">
              <div>
                <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  TARGET ROLE
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {PROFILE.targetRole}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  CORE FOCUS
                </dt>
                <dd className="mt-0.5 text-sm font-medium leading-snug text-slate-800 dark:text-slate-200">
                  {PROFILE.coreFocus}
                </dd>
              </div>
            </dl>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
