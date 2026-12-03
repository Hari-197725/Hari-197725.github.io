import { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Layered & Pattern-Driven',
    description:
      'Applying DTO, Builder, Repository, and Mapper patterns with global exception handling and Jakarta Bean Validation.',
  },
  {
    icon: Database,
    title: 'SQL & NoSQL Persistence',
    description:
      'Schema modeling with PostgreSQL, Spring Data JPA, and Hibernate ORM alongside Google Cloud Firestore and Firebase Admin SDK.',
  },
];

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-y border-slate-200/70 py-20 transition-colors duration-300 dark:border-[#27272A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Full-Width Top Header & Bold Lead Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 border-b border-slate-200/80 pb-8 dark:border-[#27272A]"
        >
          <p className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-[#71717A]">
            About Me
          </p>
          <h2
            id="about-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#FAFAFA] sm:text-3xl"
          >
            Backend engineering focused on clarity and reliability
          </h2>
          <p className="mt-4 max-w-4xl text-lg font-medium leading-snug text-slate-800 md:text-xl dark:text-[#FAFAFA]">
            Backend Software Developer focused on Java 17, Spring Boot, and PostgreSQL systems.
          </p>
        </motion.div>

        {/* Asymmetric Two-Column Split */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] lg:gap-14">
          {/* Left Column: Frameless Portrait Crop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.04 }}
            className="group mx-auto w-48 sm:w-56 md:mx-0 md:w-full"
          >
            <div className="aspect-[4/4.3] w-full overflow-hidden rounded-2xl shadow-lg shadow-slate-900/10 dark:shadow-black/50">
              {!imgError ? (
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  onError={() => setImgError(true)}
                  className="h-full w-full scale-115 object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.2]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-200 font-mono text-4xl font-bold tracking-wider text-slate-700 dark:bg-[#18181B] dark:text-[#FAFAFA]">
                  {PROFILE.initials}
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Open Bio + Minimalist Bullet Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#A1A1AA]">
              {PROFILE.aboutParagraphs.slice(1).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-7 space-y-4">
              {HIGHLIGHTS.map((item) => {
                const IconComponent = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-3">
                    <IconComponent
                      className="mt-1 h-4 w-4 shrink-0 text-indigo-600 dark:text-[#FAFAFA]"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#A1A1AA]">
                      <strong className="font-semibold text-slate-900 dark:text-[#FAFAFA]">
                        {item.title}
                      </strong>{' '}
                      — {item.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
