import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  Phone,
} from 'lucide-react';
import { GitHubLogo, LinkedInLogo } from './SocialLinks';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copiedKey, setCopiedKey] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopiedKey(null);
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const baseCardClasses =
    'group flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white/85 p-5 shadow-sm backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-400/80 hover:shadow-lg hover:shadow-indigo-500/15 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-indigo-400/60 dark:hover:shadow-indigo-500/20';

  const copyBtnClasses =
    'inline-flex h-7 items-center gap-1 rounded-lg border border-slate-200/90 bg-slate-50/90 px-2.5 text-[11px] font-semibold text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300';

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
          <h2
            id="contact-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
          >
            Contact
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Open to entry-level Java &amp; Spring Boot Backend Developer opportunities. Feel free to reach out directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className={baseCardClasses}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-600 transition duration-200 group-hover:scale-105 group-hover:shadow-md group-hover:shadow-indigo-500/25 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-400">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>

              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copy email address"
                className={copyBtnClasses}
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                EMAIL
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block break-all text-[13px] leading-snug font-bold text-slate-900 transition hover:text-indigo-600 xl:text-sm dark:text-slate-100 dark:hover:text-indigo-400"
              >
                {PROFILE.email}
              </a>
            </div>

            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Direct Inbox
            </p>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className={baseCardClasses}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200/80 bg-sky-50 text-sky-600 transition duration-200 group-hover:scale-105 group-hover:shadow-md group-hover:shadow-sky-500/25 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>

              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                aria-label="Copy phone number"
                className={copyBtnClasses}
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                PHONE
              </p>
              <a
                href={PROFILE.phoneHref}
                className="mt-1 block text-base font-bold text-slate-900 transition hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
              >
                {PROFILE.phone}
              </a>
            </div>

            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Madurai, Tamil Nadu
            </p>
          </motion.div>

          {/* LinkedIn Card (Entire Card Clickable) */}
          <motion.a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className={`${baseCardClasses} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200/80 bg-sky-50 text-sky-600 transition duration-200 group-hover:scale-105 group-hover:shadow-md group-hover:shadow-sky-500/25 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-400">
                <LinkedInLogo className="h-5 w-5" />
              </span>

              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-600 dark:text-slate-500 dark:group-hover:text-sky-400">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                LINKEDIN
              </p>
              <p className="mt-1 text-base font-bold text-slate-900 transition group-hover:text-sky-600 dark:text-slate-100 dark:group-hover:text-sky-400">
                LinkedIn
              </p>
            </div>

            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Professional Profile
            </p>
          </motion.a>

          {/* GitHub Card (Entire Card Clickable) */}
          <motion.a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className={`${baseCardClasses} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-600 transition duration-200 group-hover:scale-105 group-hover:shadow-md group-hover:shadow-indigo-500/25 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-400">
                <GitHubLogo className="h-5 w-5" />
              </span>

              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600 dark:text-slate-500 dark:group-hover:text-indigo-400">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                GITHUB
              </p>
              <p className="mt-1 text-base font-bold text-slate-900 transition group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400">
                GitHub
              </p>
            </div>

            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Code &amp; Repositories
            </p>
          </motion.a>
        </div>

        {/* Dedicated Resume Download Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-indigo-200/85 bg-white/90 p-6 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-500/10 backdrop-blur-md transition duration-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/15 sm:flex-row sm:items-center dark:border-indigo-500/30 dark:bg-slate-900/85 dark:shadow-indigo-500/10 dark:ring-indigo-400/10 dark:hover:border-indigo-400/50"
        >
          <div className="flex items-start gap-4 sm:items-center">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 shadow-sm dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-400">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Need a printable resume copy?
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Download my full resume in PDF format directly.
              </p>
            </div>
          </div>

          <a
            href={PROFILE.resumeUrl}
            download="Hariharan_Resume.pdf"
            className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 sm:w-auto dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
