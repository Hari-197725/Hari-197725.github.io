import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GitHubLogo } from './SocialLinks';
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
      className="border-y border-slate-200/70 bg-slate-100/60 py-20 transition-colors duration-300 dark:border-slate-800/70 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
            Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            Selected backend and Java engineering work
          </h2>
        </motion.div>

        {/* Featured Project */}
        <motion.article
          id={`project-${FEATURED_PROJECT.id}`}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className={`mb-6 scroll-mt-24 rounded-2xl border border-l-4 border-l-indigo-600 bg-white/85 p-6 backdrop-blur-sm transition-all duration-500 dark:border-l-indigo-400 dark:bg-slate-900/80 sm:p-8 ${
            isFeaturedHighlighted
              ? 'border-indigo-400 ring-2 ring-indigo-500 shadow-2xl shadow-indigo-500/25 dark:border-indigo-400 dark:ring-indigo-400 dark:shadow-indigo-400/20'
              : 'border-slate-200/80 shadow-sm dark:border-slate-800'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                  Featured Project · {FEATURED_PROJECT.status}
                </span>
                {isFeaturedHighlighted && (
                  <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase dark:bg-indigo-500">
                    Skill Match
                  </span>
                )}
              </div>
              <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {FEATURED_PROJECT.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {FEATURED_PROJECT.repoUrl ? (
                <a
                  href={FEATURED_PROJECT.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                >
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Repository
                </a>
              ) : (
                <span
                  title="Placeholder: add repository URL in src/data/portfolioData.js"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400"
                >
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Repo Link (Add URL)
                </span>
              )}

              <a
                href={FEATURED_PROJECT.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 shadow-sm transition duration-200 hover:scale-110 hover:border-indigo-400 hover:text-indigo-600 hover:shadow-md hover:shadow-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
              >
                <GitHubLogo className="h-4 w-4" />
              </a>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {FEATURED_PROJECT.summary}
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {FEATURED_PROJECT.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {FEATURED_PROJECT.tech.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300"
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
                className={`flex scroll-mt-24 flex-col rounded-2xl border bg-white/85 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-0.5 dark:bg-slate-900/80 ${
                  isHighlighted
                    ? 'border-indigo-400 ring-2 ring-indigo-500 shadow-2xl shadow-indigo-500/25 dark:border-indigo-400 dark:ring-indigo-400 dark:shadow-indigo-400/20'
                    : 'border-slate-200/80 shadow-sm hover:border-indigo-300/80 hover:shadow-md dark:border-slate-800 dark:hover:border-indigo-500/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-sky-600 dark:text-sky-400">
                    {project.context}
                  </span>
                  {isHighlighted && (
                    <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase dark:bg-indigo-500">
                      Skill Match
                    </span>
                  )}
                </div>
                <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      View Repository
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      title="Placeholder: add repository URL in src/data/portfolioData.js"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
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
