export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top-right indigo/violet gradient blur orb */}
      <div className="orb-animate-1 absolute -top-36 -right-32 h-[28rem] w-[28rem] rounded-full bg-indigo-400/25 blur-3xl transition-colors duration-500 sm:h-[36rem] sm:w-[36rem] dark:bg-indigo-600/20" />

      {/* Mid-left sky/cyan gradient blur orb */}
      <div className="orb-animate-2 absolute top-[38%] -left-36 h-[24rem] w-[24rem] rounded-full bg-sky-400/20 blur-3xl transition-colors duration-500 sm:h-[32rem] sm:w-[32rem] dark:bg-sky-500/15" />

      {/* Bottom-right violet/indigo subtle glow */}
      <div className="orb-animate-1 absolute -bottom-36 right-[12%] h-[22rem] w-[22rem] rounded-full bg-violet-400/20 blur-3xl transition-colors duration-500 sm:h-[28rem] sm:w-[28rem] dark:bg-violet-600/15" />
    </div>
  );
}
