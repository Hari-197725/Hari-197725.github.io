import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Check, Download, Mail, Phone } from 'lucide-react';
import JavaCodeBackground from './JavaCodeBackground';
import { SocialIconLinks } from './SocialLinks';
import { PROFILE } from '../data/portfolioData';

const PRIMARY_STACK = [
  { name: 'Java 17', dotClass: 'bg-orange-500' },
  { name: 'Spring Boot', dotClass: 'bg-emerald-500' },
  { name: 'PostgreSQL', dotClass: 'bg-sky-500' },
  { name: 'Firebase Auth', dotClass: 'bg-amber-500' },
];

  async function copyTextToClipboard(text) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  function CopyContactButton({ icon: Icon, label, value, accent = 'indigo' }) {
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [copied, setCopied] = useState(false);
    const [shiftX, setShiftX] = useState(0);

    const tooltipRef = useRef(null);
    const timerRef = useRef(null);

    const showTooltip = isHovered || isFocused || copied;

    useEffect(() => {
      return () => {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
      };
    }, []);

    useLayoutEffect(() => {
      if (!showTooltip || !tooltipRef.current) {
        setShiftX(0);
        return;
      }

      const margin = 12;
      const rect = tooltipRef.current.getBoundingClientRect();
      let delta = 0;

      if (rect.left < margin) {
        delta = margin - rect.left;
      } else if (rect.right > window.innerWidth - margin) {
        delta = window.innerWidth - margin - rect.right;
      }

      if (delta !== 0) {
        setShiftX((prev) => prev + delta);
      }
    }, [showTooltip, copied]);

    const handleCopy = async () => {
      try {
        await copyTextToClipboard(value);
        setCopied(true);
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => {
          setCopied(false);
        }, 2000);
      } catch {
        setCopied(false);
      }
    };

    const accentClasses =
      accent === 'sky'
        ? 'hover:border-sky-400 hover:text-sky-600 hover:shadow-sky-500/20 focus-visible:outline-sky-500 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10 dark:hover:text-[#34D399] dark:hover:shadow-[0_0_16px_rgba(16,185,129,0.16)] dark:focus-visible:outline-emerald-400'
        : 'hover:border-indigo-400 hover:text-indigo-600 hover:shadow-indigo-500/20 focus-visible:outline-indigo-500 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10 dark:hover:text-[#34D399] dark:hover:shadow-[0_0_16px_rgba(16,185,129,0.16)] dark:focus-visible:outline-emerald-400';

    return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => {
        if (window.matchMedia('(hover: hover)').matches) {
          setIsHovered(true);
        }
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        type="button"
        onClick={handleCopy}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        aria-label={`${label}: ${value} (click to copy)`}
        className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200/90 bg-white/85 text-slate-700 shadow-sm backdrop-blur-sm transition duration-200 hover:scale-110 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-[#F4F7F6] ${accentClasses}`}
      >
        {copied ? (
          <Check className="h-5 w-5 text-emerald-500 dark:text-emerald-400" aria-hidden="true" />
        ) : (
          <Icon className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      <AnimatePresence>
        {showTooltip && (
          <div
            ref={tooltipRef}
            style={{ transform: `translateX(calc(-50% + ${shiftX}px))` }}
            className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2.5"
          >
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium whitespace-nowrap shadow-lg backdrop-blur-md ${
                copied
                  ? 'border-emerald-500/60 bg-emerald-600 text-white shadow-emerald-600/25 dark:border-emerald-400/50 dark:bg-[#10B981] dark:text-[#05110D]'
                  : 'border-slate-200/90 bg-white/95 text-slate-800 shadow-slate-900/10 dark:border-[#1E2926] dark:bg-[#111716]/95 dark:text-[#F4F7F6] dark:shadow-black/60'
              }`}
            >
              {copied ? 'Copied ✓' : value}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function useInteractiveDesktop() {
  const [canInteract, setCanInteract] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setCanInteract(media.matches && !reduced.matches);
    };
    update();

    media.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  return canInteract;
}

function ProfileSummaryCard({ canTilt }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });

  const handleMouseMove = (event) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    cardRef.current.style.setProperty('--spot-x', `${x}px`);
    cardRef.current.style.setProperty('--spot-y', `${y}px`);

    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    rotateYRaw.set(px * 6);
    rotateXRaw.set(-py * 6);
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
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: canTilt ? 900 : undefined }}
      className="relative lg:col-span-5"
    >
      {/* Soft ambient glow pulse behind the card */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.4, 0.78, 0.4], scale: [0.98, 1.02, 0.98] }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-sky-400/15 to-violet-500/20 blur-xl dark:from-emerald-500/[0.10] dark:via-teal-400/[0.06] dark:to-emerald-400/[0.08]"
      />

      <motion.aside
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
        aria-label="Profile Summary"
        className="relative overflow-hidden rounded-2xl border border-slate-200/85 bg-white/85 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-md transition-colors duration-200 dark:border-[#1E2926] dark:bg-[#111716] dark:shadow-black/50 dark:hover:border-emerald-500/40"
      >
        {/* Subtle animated border shimmer */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion ? undefined : { opacity: [0.35, 0.85, 0.35] }
          }
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 rounded-2xl p-[1px]"
          style={{
            background:
              'linear-gradient(125deg, var(--summary-shimmer-a), var(--summary-shimmer-b) 45%, var(--summary-shimmer-c))',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Cursor-tracking spotlight glow on desktop hover */}
        {canTilt && (
          <>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(300px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--spotlight-bg), transparent 72%)',
              }}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-2xl p-[1px] transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--spotlight-border-a), var(--spotlight-border-b) 45%, transparent 72%)',
                WebkitMask:
                  'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />
          </>
        )}

        <div className="relative z-10">
          <h2 className="border-b border-slate-200/80 pb-3 text-xs font-bold tracking-wider text-indigo-600 uppercase dark:border-[#1E2926] dark:text-emerald-400">
            Profile Summary
          </h2>

          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-[#647470]">
                TARGET ROLE
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900 dark:text-[#F4F7F6]">
                {PROFILE.targetRole}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-[#647470]">
                CORE FOCUS
              </dt>
              <dd className="mt-1 text-sm font-medium leading-relaxed text-slate-800 dark:text-[#9CA8A5]">
                {PROFILE.coreFocus}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-[#647470]">
                PRIMARY STACK
              </dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {PRIMARY_STACK.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-slate-50/90 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-[#F4F7F6]"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${tech.dotClass}`} aria-hidden="true" />
                    {tech.name}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </motion.aside>
    </motion.div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef(null);
  const canInteractive = useInteractiveDesktop();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const handleSectionMouseMove = (event) => {
    if (!canInteractive || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleSectionMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      <JavaCodeBackground
        pointerX={pointerX}
        pointerY={pointerY}
        canParallax={canInteractive}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left Hero Intro */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 backdrop-blur-sm dark:border-[#1E2926] dark:bg-[#141D1B] dark:text-emerald-300 sm:text-sm">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Open to Java Backend Roles
          </div>

          <h1
            id="hero-heading"
            className="bg-gradient-to-r from-slate-900 via-indigo-800 to-indigo-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent dark:from-white dark:via-emerald-50 dark:to-emerald-300 sm:text-5xl lg:text-6xl"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-2 text-lg font-semibold tracking-tight text-slate-800 dark:text-[#F4F7F6] sm:text-xl">
            {PROFILE.role}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-[#9CA8A5] sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          {/* Single-Line Action Row on Desktop, Clean Wrap on Small Screens */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href={PROFILE.resumeUrl}
              download="Hariharan_Resume.pdf"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold whitespace-nowrap text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:px-5 dark:bg-[#10B981] dark:font-bold dark:text-[#05110D] dark:shadow-[0_0_20px_rgba(16,185,129,0.25)] dark:hover:bg-[#34D399] dark:hover:shadow-[0_0_26px_rgba(52,211,153,0.4)] dark:focus-visible:outline-emerald-400"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              Resume
            </a>

            <SocialIconLinks />

            <CopyContactButton
              icon={Mail}
              label="Email"
              value={PROFILE.email}
              accent="indigo"
            />

            <CopyContactButton
              icon={Phone}
              label="Phone"
              value={PROFILE.phone}
              accent="sky"
            />
          </div>
        </motion.div>

        {/* Right Side: Animated Profile Summary Card */}
        <ProfileSummaryCard canTilt={canInteractive} />
      </div>
    </section>
  );
}
