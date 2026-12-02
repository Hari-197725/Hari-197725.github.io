import { motion } from 'framer-motion';
import { Database, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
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
            About Me
          </p>
          <h2
            id="about-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            Backend engineering focused on clarity and reliability
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="space-y-4 rounded-2xl border border-slate-200/80 bg-white/80 p-6 text-sm leading-relaxed text-slate-600 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-300 sm:p-8 sm:text-base lg:col-span-7"
          >
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          <div className="grid gap-4 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/75"
            >
              <div className="mb-3 inline-flex rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Layered &amp; Pattern-Driven
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                Applying DTO, Builder, Repository, and Mapper design patterns with global exception handling and Jakarta Bean Validation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/75"
            >
              <div className="mb-3 inline-flex rounded-lg bg-sky-50 p-2 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
                <Database className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                SQL &amp; NoSQL Persistence
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                Relational schema modeling with PostgreSQL, Spring Data JPA, and Hibernate ORM alongside Google Cloud Firestore and Firebase Admin SDK.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
