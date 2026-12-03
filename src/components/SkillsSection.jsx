import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowRight,
  Blocks,
  Box,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  GitFork,
  HardDrive,
  Layers,
  Leaf,
  Package,
  Repeat,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
  Wrench,
  X,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  coffee: Coffee,
  database: Database,
  leaf: Leaf,
  layers: Layers,
  blocks: Blocks,
  sparkles: Sparkles,
  webhook: Webhook,
  repeat: Repeat,
  'shield-check': ShieldCheck,
  'file-code': FileCode2,
  flame: Flame,
  box: Box,
  cpu: Cpu,
  braces: Braces,
  wrench: Wrench,
  'hard-drive': HardDrive,
  'arrow-left-right': ArrowLeftRight,
  'git-branch': GitBranch,
  'git-fork': GitFork,
  package: Package,
  'code-2': Code2,
  terminal: Terminal,
  send: Send,
};

const BRAND_STYLES = {
  'orange-red': {
    glow: 'rgba(249, 115, 22, 0.5)',
    iconColor: 'text-orange-500 dark:text-orange-400',
    badgeHover:
      'hover:border-orange-400/80 hover:bg-orange-50/90 hover:text-orange-700 dark:hover:border-orange-400/70 dark:hover:bg-orange-500/15 dark:hover:text-orange-300',
    badgeActive:
      'border-orange-500 bg-orange-50 text-orange-700 dark:border-orange-400 dark:bg-orange-500/20 dark:text-orange-200',
    popoverBorder: 'border-orange-300/70 dark:border-orange-500/40',
  },
  spring: {
    glow: 'rgba(34, 197, 94, 0.48)',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    badgeHover:
      'hover:border-emerald-400/80 hover:bg-emerald-50/90 hover:text-emerald-700 dark:hover:border-emerald-400/70 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300',
    badgeActive:
      'border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-200',
    popoverBorder: 'border-emerald-300/70 dark:border-emerald-500/40',
  },
  blue: {
    glow: 'rgba(59, 130, 246, 0.5)',
    iconColor: 'text-blue-600 dark:text-sky-400',
    badgeHover:
      'hover:border-blue-400/80 hover:bg-blue-50/90 hover:text-blue-700 dark:hover:border-sky-400/70 dark:hover:bg-sky-500/15 dark:hover:text-sky-300',
    badgeActive:
      'border-blue-500 bg-blue-50 text-blue-700 dark:border-sky-400 dark:bg-sky-500/20 dark:text-sky-200',
    popoverBorder: 'border-blue-300/70 dark:border-sky-500/40',
  },
  amber: {
    glow: 'rgba(245, 158, 11, 0.5)',
    iconColor: 'text-amber-600 dark:text-amber-400',
    badgeHover:
      'hover:border-amber-400/80 hover:bg-amber-50/90 hover:text-amber-800 dark:hover:border-amber-400/70 dark:hover:bg-amber-500/15 dark:hover:text-amber-300',
    badgeActive:
      'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-400 dark:bg-amber-500/20 dark:text-amber-200',
    popoverBorder: 'border-amber-300/70 dark:border-amber-500/40',
  },
  crimson: {
    glow: 'rgba(239, 68, 68, 0.48)',
    iconColor: 'text-rose-600 dark:text-rose-400',
    badgeHover:
      'hover:border-rose-400/80 hover:bg-rose-50/90 hover:text-rose-700 dark:hover:border-rose-400/70 dark:hover:bg-rose-500/15 dark:hover:text-rose-300',
    badgeActive:
      'border-rose-500 bg-rose-50 text-rose-700 dark:border-rose-400 dark:bg-rose-500/20 dark:text-rose-200',
    popoverBorder: 'border-rose-300/70 dark:border-rose-500/40',
  },
  cyan: {
    glow: 'rgba(6, 182, 212, 0.5)',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    badgeHover:
      'hover:border-cyan-400/80 hover:bg-cyan-50/90 hover:text-cyan-800 dark:hover:border-cyan-400/70 dark:hover:bg-cyan-500/15 dark:hover:text-cyan-300',
    badgeActive:
      'border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-400 dark:bg-cyan-500/20 dark:text-cyan-200',
    popoverBorder: 'border-cyan-300/70 dark:border-cyan-500/40',
  },
  emerald: {
    glow: 'rgba(16, 185, 129, 0.48)',
    iconColor: 'text-teal-600 dark:text-teal-400',
    badgeHover:
      'hover:border-teal-400/80 hover:bg-teal-50/90 hover:text-teal-700 dark:hover:border-teal-400/70 dark:hover:bg-teal-500/15 dark:hover:text-teal-300',
    badgeActive:
      'border-teal-500 bg-teal-50 text-teal-700 dark:border-teal-400 dark:bg-teal-500/20 dark:text-teal-200',
    popoverBorder: 'border-teal-300/70 dark:border-teal-500/40',
  },
  indigo: {
    glow: 'rgba(99, 102, 241, 0.5)',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    badgeHover:
      'hover:border-indigo-400/80 hover:bg-indigo-50/90 hover:text-indigo-700 dark:hover:border-indigo-400/70 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300',
    badgeActive:
      'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-indigo-200',
    popoverBorder: 'border-indigo-300/70 dark:border-indigo-500/40',
  },
  purple: {
    glow: 'rgba(139, 92, 246, 0.5)',
    iconColor: 'text-violet-600 dark:text-violet-400',
    badgeHover:
      'hover:border-violet-400/80 hover:bg-violet-50/90 hover:text-violet-700 dark:hover:border-violet-400/70 dark:hover:bg-violet-500/15 dark:hover:text-violet-300',
    badgeActive:
      'border-violet-500 bg-violet-50 text-violet-700 dark:border-violet-400 dark:bg-violet-500/20 dark:text-violet-200',
    popoverBorder: 'border-violet-300/70 dark:border-violet-500/40',
  },
  orange: {
    glow: 'rgba(251, 146, 60, 0.5)',
    iconColor: 'text-orange-600 dark:text-orange-400',
    badgeHover:
      'hover:border-orange-400/80 hover:bg-orange-50/90 hover:text-orange-700 dark:hover:border-orange-400/70 dark:hover:bg-orange-500/15 dark:hover:text-orange-300',
    badgeActive:
      'border-orange-500 bg-orange-50 text-orange-700 dark:border-orange-400 dark:bg-orange-500/20 dark:text-orange-200',
    popoverBorder: 'border-orange-300/70 dark:border-orange-500/40',
  },
  slate: {
    glow: 'rgba(148, 163, 184, 0.45)',
    iconColor: 'text-slate-600 dark:text-slate-300',
    badgeHover:
      'hover:border-slate-400/80 hover:bg-slate-100 hover:text-slate-900 dark:hover:border-slate-400/70 dark:hover:bg-slate-700/60 dark:hover:text-white',
    badgeActive:
      'border-slate-500 bg-slate-100 text-slate-900 dark:border-slate-400 dark:bg-slate-700/70 dark:text-white',
    popoverBorder: 'border-slate-300/80 dark:border-slate-600/60',
  },
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

function SkillCategoryCard({
  category,
  activeSkill,
  onToggleSkill,
  onClosePopover,
  onViewProjects,
  canTilt,
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });

  const isCardActive = activeSkill?.categoryTitle === category.title;
  const selectedSkill = isCardActive ? activeSkill.skill : null;
  const selectedBrand = selectedSkill
    ? BRAND_STYLES[selectedSkill.brand] || BRAND_STYLES.indigo
    : null;
  const SelectedIcon = selectedSkill
    ? ICON_MAP[selectedSkill.icon] || Code2
    : null;

  const handleMouseMove = (event) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    cardRef.current.style.setProperty('--spot-x', `${x}px`);
    cardRef.current.style.setProperty('--spot-y', `${y}px`);

    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    rotateYRaw.set(px * 7);
    rotateXRaw.set(-py * 7);
  };

  const handleMouseEnter = () => {
    if (canTilt) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div variants={cardVariants} style={{ perspective: canTilt ? 900 : undefined }}>
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          canTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        whileHover={canTilt ? { y: -4 } : undefined}
        transition={{ duration: 0.2 }}
        className={`group relative flex h-full flex-col rounded-2xl border border-slate-200/85 bg-white/85 p-6 shadow-sm backdrop-blur-sm transition-colors duration-200 dark:border-[#1E2926] dark:bg-[#111716] dark:hover:border-emerald-500/40 ${
          isCardActive
            ? 'z-20 border-indigo-300/90 shadow-lg dark:border-emerald-500/40 dark:shadow-black/50'
            : ''
        }`}
      >
        {/* Cursor-tracking radial spotlight background */}
        {canTilt && (
          <>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--spotlight-bg), transparent 72%)',
              }}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-2xl p-[1px] transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(220px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--skills-border-a), var(--skills-border-b) 45%, transparent 72%)',
                WebkitMask:
                  'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />
          </>
        )}

        <div className="relative z-10 flex items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F6]">
            {category.title}
          </h3>
          <span className="font-mono text-[11px] text-slate-400 dark:text-[#647470]">
            {category.items.length}
          </span>
        </div>

        {/* Interactive Skill Badges */}
        <div className="relative z-10 mt-4 flex flex-wrap gap-2">
          {category.items.map((skill) => {
            const brand = BRAND_STYLES[skill.brand] || BRAND_STYLES.indigo;
            const IconComponent = ICON_MAP[skill.icon] || Code2;
            const isSelected = selectedSkill?.name === skill.name;

            return (
              <button
                key={skill.name}
                type="button"
                data-skill-trigger="true"
                data-active={isSelected}
                aria-expanded={isSelected}
                onClick={() => onToggleSkill(category.title, skill)}
                style={{ '--badge-glow': brand.glow }}
                className={`skill-badge group/badge inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:focus-visible:outline-emerald-400 ${
                  isSelected
                    ? brand.badgeActive
                    : `border-slate-200 bg-slate-50/90 text-slate-700 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-[#F4F7F6] ${brand.badgeHover}`
                }`}
              >
                <IconComponent
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/badge:scale-110 group-hover/badge:-rotate-6 ${brand.iconColor}`}
                />
                <span>{skill.name}</span>
              </button>
            );
          })}
        </div>

        {/* Glassmorphism Skill Detail Popover (constrained cleanly inside card for 0 overflow at 375px) */}
        <AnimatePresence>
          {selectedSkill && selectedBrand && SelectedIcon && (
            <motion.div
              key={selectedSkill.name}
              data-skill-popover="true"
              role="dialog"
              aria-label={`${selectedSkill.name} details`}
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={`relative z-20 mt-4 rounded-xl border bg-white/95 p-3.5 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:bg-[#111716]/95 dark:shadow-black/60 ${selectedBrand.popoverBorder}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 dark:bg-[#141D1B]">
                    <SelectedIcon
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 ${selectedBrand.iconColor}`}
                    />
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-[#F4F7F6]">
                    {selectedSkill.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClosePopover}
                  aria-label="Close skill details"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:text-[#647470] dark:hover:bg-[#141D1B] dark:hover:text-[#F4F7F6]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#9CA8A5]">
                {selectedSkill.summary}
              </p>

              {selectedSkill.projectIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onClosePopover();
                    onViewProjects(selectedSkill.projectIds);
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700 dark:bg-[#10B981] dark:font-bold dark:text-[#05110D] dark:hover:bg-[#34D399]"
                >
                  <span>
                    {selectedSkill.projectIds.length === 1
                      ? 'View Related Project'
                      : `View Related Projects (${selectedSkill.projectIds.length})`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </motion.div>
  );
}

export default function SkillsSection({ onViewProjects }) {
  const [activeSkill, setActiveSkill] = useState(null);
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateCanTilt = () => {
      setCanTilt(media.matches && !reduced.matches);
    };
    updateCanTilt();

    media.addEventListener('change', updateCanTilt);
    reduced.addEventListener('change', updateCanTilt);
    return () => {
      media.removeEventListener('change', updateCanTilt);
      reduced.removeEventListener('change', updateCanTilt);
    };
  }, []);

  useEffect(() => {
    if (!activeSkill) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveSkill(null);
      }
    };

    const handlePointerDown = (event) => {
      const target = event.target;
      if (
        target instanceof Element &&
        (target.closest('[data-skill-popover="true"]') ||
          target.closest('[data-skill-trigger="true"]'))
      ) {
        return;
      }
      setActiveSkill(null);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [activeSkill]);

  const handleToggleSkill = (categoryTitle, skill) => {
    setActiveSkill((prev) =>
      prev?.skill.name === skill.name ? null : { categoryTitle, skill }
    );
  };

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-emerald-400">
            Technical Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F4F7F6] sm:text-3xl"
          >
            Core technologies and engineering toolkit
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-[#9CA8A5]">
            Click any skill badge to see how I&apos;ve applied it and jump straight to related projects.
          </p>
        </motion.div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SKILL_CATEGORIES.map((category) => (
            <SkillCategoryCard
              key={category.title}
              category={category}
              activeSkill={activeSkill}
              onToggleSkill={handleToggleSkill}
              onClosePopover={() => setActiveSkill(null)}
              onViewProjects={onViewProjects}
              canTilt={canTilt}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
