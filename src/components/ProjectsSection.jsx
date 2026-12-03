import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { FEATURED_PROJECT, PROJECTS } from '../data/portfolioData';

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

        {/* Featured Project */}
        <motion.article
          id={`project-${FEATURED_PROJECT.id}`}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className={`mb-6 scroll-mt-24 rounded-2xl border border-l-4 border-l-indigo-600 bg-white/85 p-6 backdrop-blur-sm transition-all duration-500 dark:border-l-[#10B981] dark:bg-[#111716] sm:p-8 ${
            isFeaturedHighlighted
              ? 'border-indigo-400 ring-2 ring-indigo-500 shadow-2xl shadow-indigo-500/25 dark:border-emerald-400/70 dark:ring-emerald-500/50 dark:shadow-[0_0_24px_rgba(16,185,129,0.14)]'
              : 'border-slate-200/80 shadow-sm dark:border-[#1E2926] dark:hover:border-emerald-500/40'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-emerald-400">
                  Featured Project · {FEATURED_PROJECT.status}
                </span>
                {isFeaturedHighlighted && (
                  <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase dark:bg-[#10B981] dark:text-[#05110D]">
                    Skill Match
                  </span>
                )}
              </div>
              <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-[#F4F7F6] sm:text-2xl">
                {FEATURED_PROJECT.title}
              </h3>
            </div>

            <a
              href={FEATURED_PROJECT.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-600 hover:text-white hover:shadow-md hover:shadow-indigo-500/20 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-[#F4F7F6] dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10 dark:hover:text-[#34D399] dark:hover:shadow-[0_0_16px_rgba(16,185,129,0.16)]"
            >
              Source Code
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#9CA8A5] sm:text-base">
            {FEATURED_PROJECT.summary}
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-[#9CA8A5]">
            {FEATURED_PROJECT.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {FEATURED_PROJECT.tech.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.article>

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
            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                variants={cardVariants}
                className={`flex scroll-mt-24 flex-col rounded-2xl border bg-white/85 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-0.5 dark:bg-[#111716] ${
                  isHighlighted
                    ? 'border-indigo-400 ring-2 ring-indigo-500 shadow-2xl shadow-indigo-500/25 dark:border-emerald-400/70 dark:ring-emerald-500/50 dark:shadow-[0_0_24px_rgba(16,185,129,0.14)]'
                    : 'border-slate-200/80 shadow-sm hover:border-indigo-300/80 hover:shadow-md dark:border-[#1E2926] dark:hover:border-emerald-500/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-sky-600 dark:text-teal-400">
                    {project.context}
                  </span>
                  {isHighlighted && (
                    <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase dark:bg-[#10B981] dark:text-[#05110D]">
                      Skill Match
                    </span>
                  )}
                </div>
                <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-[#F4F7F6]">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-[#9CA8A5]">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-[#9CA8A5]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-3 dark:border-[#1E2926]">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-[#34D399]"
                    >
                      View Repository
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      title="Placeholder: add repository URL in src/data/portfolioData.js"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-[#647470]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Add Repository Link (Placeholder)
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
