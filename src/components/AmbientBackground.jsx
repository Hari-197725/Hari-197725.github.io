export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top-right gradient blur orb (indigo in light, soft emerald in dark) */}
      <div className="orb-animate-1 absolute -top-36 -right-32 h-[28rem] w-[28rem] rounded-full bg-indigo-400/25 blur-3xl transition-colors duration-500 sm:h-[36rem] sm:w-[36rem] dark:bg-emerald-500/[0.08]" />

      {/* Mid-left gradient blur orb (sky in light, deep teal in dark) */}
      <div className="orb-animate-2 absolute top-[38%] -left-36 h-[24rem] w-[24rem] rounded-full bg-sky-400/20 blur-3xl transition-colors duration-500 sm:h-[32rem] sm:w-[32rem] dark:bg-teal-500/[0.06]" />

      {/* Bottom-right subtle glow (violet in light, soft emerald in dark) */}
      <div className="orb-animate-1 absolute -bottom-36 right-[12%] h-[22rem] w-[22rem] rounded-full bg-violet-400/20 blur-3xl transition-colors duration-500 sm:h-[28rem] sm:w-[28rem] dark:bg-emerald-500/[0.08]" />
    </div>
  );
}
