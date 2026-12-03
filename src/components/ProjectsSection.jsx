import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Landmark, ListChecks, Terminal } from 'lucide-react';
import { FEATURED_PROJECT, PROJECTS } from '../data/portfolioData';

const PROJECT_ICONS = {
  'list-checks': ListChecks,
  landmark: Landmark,
  terminal: Terminal,
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

function FeaturedProjectShowcase({ isHighlighted }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [canSpotlight, setCanSpotlight] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setCanSpotlight(media.matches && !reduced.matches);
    };
    update();

    media.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  const handleMouseMove = (event) => {
    if (!canSpotlight || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      id={`project-${FEATURED_PROJECT.id}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (canSpotlight) setIsHovered(true);
      }}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className={`relative scroll-mt-24 overflow-hidden rounded-2xl border border-l-4 border-l-indigo-600 bg-white/85 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:border-l-[#10B981] dark:bg-[#111716] dark:hover:shadow-[0_12px_32px_rgba(16,185,129,0.09)] sm:p-8 ${
        isHighlighted
          ? 'border-indigo-400 ring-2 ring-indigo-500 shadow-2xl shadow-indigo-500/25 dark:border-emerald-400/70 dark:ring-emerald-500/50 dark:shadow-[0_0_24px_rgba(16,185,129,0.14)]'
          : 'border-slate-200/80 shadow-sm hover:border-indigo-300/80 dark:border-[#1E2926] dark:hover:border-emerald-500/40'
      }`}
    >
      {/* Mouse-tracking spotlight glow on desktop hover */}
      {canSpotlight && (
        <>
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--spotlight-bg), transparent 72%)',
            }}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-2xl p-[1px] transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--skills-border-a), var(--skills-border-b) 45%, transparent 72%)',
              WebkitMask:
                'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
        </>
      )}

      <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
        {/* Left Column: Overview & Scannable Highlights */}
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-emerald-400">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Featured Project · {FEATURED_PROJECT.status}
            </span>
            {isHighlighted && (
              <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase dark:bg-[#10B981] dark:text-[#05110D]">
                Skill Match
              </span>
            )}
          </div>

          <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-[#F4F7F6] sm:text-2xl">
            {FEATURED_PROJECT.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA8A5] sm:text-base">
            {FEATURED_PROJECT.summary}
          </p>

          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-[#9CA8A5]">
            {FEATURED_PROJECT.highlights.map((item) => (
              <li key={item.label} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600 dark:bg-emerald-400"
                />
                <span>
                  <strong className="font-semibold text-slate-900 dark:text-[#F4F7F6]">
                    {item.label}:
                  </strong>{' '}
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: System Architecture Panel + Source Code Button */}
        <div className="rounded-xl border border-slate-200/90 bg-slate-50/90 p-5 dark:border-[#1E2926] dark:bg-[#0B100F]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5 dark:border-[#1E2926]">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-indigo-600 uppercase dark:text-emerald-400">
              System Architecture
            </span>

            <a
              href={FEATURED_PROJECT.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-600 hover:text-white hover:shadow-md hover:shadow-indigo-500/20 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-[#F4F7F6] dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10 dark:hover:text-[#34D399] dark:hover:shadow-[0_0_16px_rgba(16,185,129,0.16)]"
            >
              Source Code
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-4 space-y-2.5">
            {FEATURED_PROJECT.architectureSpecs.map((spec) => (
              <div key={spec.label} className="flex items-baseline gap-3 text-xs leading-relaxed">
                <dt className="w-14 shrink-0 font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-[#647470]">
                  {spec.label}
                </dt>
                <dd className="font-medium text-slate-800 dark:text-[#F4F7F6]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-[#1E2926]">
            <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-[#647470]">
              Tech Stack
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {FEATURED_PROJECT.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-indigo-200/90 bg-indigo-50/90 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-2.5 font-mono text-[11px] text-slate-500 dark:text-[#647470]">
              + {FEATURED_PROJECT.extraTech}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection({ highlightedProjectIds = [] }) {
  const isFeaturedHighlighted = highlightedProjectIds.includes(FEATURED_PROJECT.id);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-y border-slate-200/70 bg-slate-100/60 py-20 transition-colors duration-300 dark:border-[#1E2926] dark:bg-[#090D0C]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-emerald-400">
            Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F4F7F6] sm:text-3xl"
          >
            Featured Projects
          </h2>
        </motion.div>

        {/* Flagship Two-Column Showcase */}
        <FeaturedProjectShowcase isHighlighted={isFeaturedHighlighted} />

        {/* Divider Label for Internship & Core Java Projects */}
        <div className="mt-10 mb-5 flex items-center gap-3">
          <span className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-[#647470]">
            Internship &amp; Core Java Projects
          </span>
          <span className="h-px flex-1 bg-slate-200/80 dark:bg-[#1E2926]" aria-hidden="true" />
        </div>

        {/* Internship Projects Grid */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 md:grid-cols-3"
        >
          {PROJECTS.map((project) => {
            const isHighlighted = highlightedProjectIds.includes(project.id);
            const ProjectIcon = PROJECT_ICONS[project.icon] || Terminal;

            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                variants={cardVariants}
                className={`flex h-full scroll-mt-24 flex-col rounded-2xl border bg-white/85 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 dark:bg-[#111716] dark:hover:shadow-[0_10px_24px_rgba(16,185,129,0.08)] ${
                  isHighlighted
                    ? 'border-indigo-400 ring-2 ring-indigo-500 shadow-2xl shadow-indigo-500/25 dark:border-emerald-400/70 dark:ring-emerald-500/50 dark:shadow-[0_0_24px_rgba(16,185,129,0.14)]'
                    : 'border-slate-200/80 shadow-sm hover:border-indigo-300/90 hover:shadow-md dark:border-[#1E2926] dark:hover:border-emerald-500/40'
                }`}
              >
                {/* Top Row: Icon Badge + Company Eyebrow */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-emerald-400">
                      <ProjectIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs leading-snug font-medium text-sky-600 dark:text-teal-400">
                      {project.context}
                    </span>
                  </div>
                  {isHighlighted && (
                    <span className="shrink-0 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase dark:bg-[#10B981] dark:text-[#05110D]">
                      Skill Match
                    </span>
                  )}
                </div>

                {/* Middle: Title & Concise Description */}
                <h3 className="mt-3.5 text-lg font-bold text-slate-900 dark:text-[#F4F7F6]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA8A5]">
                  {project.description}
                </p>

                {/* Bottom: Tech Pills + Action Row */}
                <div className="mt-auto pt-4">
                  <div className="flex flex-wrap gap-1.5 pb-4">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-[#9CA8A5]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200/80 pt-3.5 dark:border-[#1E2926]">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 hover:underline dark:text-[#34D399] dark:hover:text-emerald-300"
                      >
                        {link.label}
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
