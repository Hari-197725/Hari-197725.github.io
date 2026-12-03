import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-emerald-400">
            Experience &amp; Education
          </p>
          <h2
            id="experience-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F4F7F6] sm:text-3xl"
          >
            Professional internships and academic background
          </h2>
        </motion.div>

        <div className="relative space-y-6 pl-7 before:absolute before:top-2 before:bottom-2 before:left-2.5 before:w-0.5 before:bg-slate-200 dark:before:bg-[#1E2926] sm:pl-9 sm:before:left-3">
          {TIMELINE_ITEMS.map((item, idx) => {
            const isExperience = item.type === 'Experience';
            return (
              <motion.article
                key={`${item.title}-${item.organization}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 top-6 flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-slate-50 dark:ring-[#090D0C] sm:-left-9 sm:h-6 sm:w-6 ${
                    isExperience
                      ? 'bg-indigo-600 text-white dark:bg-[#10B981] dark:text-[#05110D]'
                      : 'bg-sky-600 text-white dark:border dark:border-teal-500/35 dark:bg-[#141D1B] dark:text-teal-300'
                  }`}
                >
                  {isExperience ? (
                    <Briefcase className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  ) : (
                    <GraduationCap className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  )}
                </span>

                <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm backdrop-blur-sm transition-colors duration-200 dark:border-[#1E2926] dark:bg-[#111716] dark:hover:border-emerald-500/40 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${
                        isExperience
                          ? 'bg-indigo-50 text-indigo-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                          : 'bg-sky-50 text-sky-700 dark:bg-teal-500/15 dark:text-teal-300'
                      }`}
                    >
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-[#647470]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold text-slate-900 dark:text-[#F4F7F6]">
                    {item.title} — {item.organization}
                  </h3>

                  {item.grade && (
                    <p className="mt-1 font-mono text-xs font-medium text-slate-600 dark:text-[#9CA8A5] sm:text-sm">
                      {item.grade}
                    </p>
                  )}

                  {item.bullets.length > 0 && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA8A5]">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
