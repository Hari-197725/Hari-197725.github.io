import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { GitHubLogo, LinkedInLogo } from './SocialLinks';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-slate-200/70 bg-slate-100/60 py-20 transition-colors duration-300 dark:border-slate-800/70 dark:bg-slate-900/40"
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
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            Let&apos;s connect
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Open to entry-level Java &amp; Spring Boot Backend Developer opportunities. Feel free to reach out directly.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                <Mail className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                Email
              </div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 block break-all text-sm font-semibold text-slate-900 transition hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
              >
                {PROFILE.email}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Email
                </>
              )}
            </button>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                <Phone className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                Phone
              </div>
              <a
                href={PROFILE.phoneHref}
                className="mt-2 block text-sm font-semibold text-slate-900 transition hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
              >
                {PROFILE.phone}
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              {PROFILE.location}
            </p>
          </motion.div>

          {/* LinkedIn */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div>
              <div className="font-mono text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                LinkedIn
              </div>
              <div className="mt-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 shadow-sm transition duration-200 hover:scale-110 hover:border-sky-400 hover:text-sky-600 hover:shadow-lg hover:shadow-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300 dark:hover:shadow-sky-400/20"
                >
                  <LinkedInLogo className="h-6 w-6" />
                </a>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Professional Profile
            </p>
          </motion.div>

          {/* GitHub */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div>
              <div className="font-mono text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                GitHub
              </div>
              <div className="mt-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 shadow-sm transition duration-200 hover:scale-110 hover:border-indigo-400 hover:text-indigo-600 hover:shadow-lg hover:shadow-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300 dark:hover:shadow-indigo-400/20"
                >
                  <GitHubLogo className="h-6 w-6" />
                </a>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Code &amp; Repositories
            </p>
          </motion.div>
        </div>

        {/* Resume Download Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/85 p-6 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80"
        >
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Need a printable resume copy?
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Download my full resume in PDF format directly.
            </p>
          </div>

          <a
            href={PROFILE.resumeUrl}
            download="Hariharan_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
