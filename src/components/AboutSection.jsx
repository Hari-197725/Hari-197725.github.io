import { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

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

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] lg:gap-12">
          {/* Left Column: Clean Profile Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.04 }}
            className="relative mx-auto w-48 sm:w-56 md:w-full"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-500/25 via-sky-400/20 to-violet-500/25 blur-2xl dark:from-indigo-500/30 dark:via-sky-500/20 dark:to-violet-500/25"
            />

            <div className="group relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-indigo-600 to-sky-500 shadow-xl shadow-indigo-950/10 ring-1 ring-white/40 dark:border-slate-700/80 dark:shadow-black/45 dark:ring-white/10">
              {!imgError ? (
                <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-105">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    onError={() => setImgError(true)}
                    className="h-full w-full scale-115 object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex h-full w-full items-center justify-center font-mono text-4xl font-bold tracking-wider text-white transition-transform duration-300 ease-out group-hover:scale-105">
                  {PROFILE.initials}
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Bio & Engineering Highlights */}
          <div className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-4 rounded-2xl border border-slate-200/80 bg-white/80 p-6 text-sm leading-relaxed text-slate-600 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-300 sm:p-8 sm:text-base"
            >
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="mb-2.5 inline-flex rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                  Layered &amp; Pattern-Driven
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                  Applying DTO, Builder, Repository, and Mapper patterns with global exception handling and Jakarta Bean Validation.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="mb-2.5 inline-flex rounded-lg bg-sky-50 p-2 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
                  <Database className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                  SQL &amp; NoSQL Persistence
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                  Schema modeling with PostgreSQL, Spring Data JPA, and Hibernate ORM alongside Google Cloud Firestore and Firebase Admin SDK.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
