import { motion, useSpring, useTransform } from 'framer-motion';

const CODE_SNIPPETS = [
  {
    id: 'springboot',
    position: 'top-[8%] left-[4%] md:left-[6%]',
    anim: 'java-drift-1',
    depth: 16,
    mobileVisible: true,
    lines: [
      { type: 'annotation', text: '@SpringBootApplication' },
      { type: 'keyword', text: 'public class ', rest: 'PortfolioApi {' },
    ],
  },
  {
    id: 'rest-controller',
    position: 'top-[12%] right-[4%] md:right-[8%]',
    anim: 'java-drift-2',
    depth: -20,
    mobileVisible: true,
    lines: [
      { type: 'annotation', text: '@RestController' },
      { type: 'annotation', text: '@RequestMapping("/api/v1/bookings")' },
    ],
  },
  {
    id: 'list-generics',
    position: 'top-[38%] right-[2%] md:right-[14%]',
    anim: 'java-drift-3',
    depth: 24,
    mobileVisible: false,
    lines: [
      { type: 'type', text: 'List<String> ', rest: 'routes = List.of("Madurai", "Chennai");' },
      { type: 'type', text: 'Optional<Seat> ', rest: 'findAvailable(Long busId);' },
    ],
  },
  {
    id: 'try-catch',
    position: 'bottom-[14%] left-[5%] md:left-[12%]',
    anim: 'java-drift-2',
    depth: -16,
    mobileVisible: true,
    lines: [
      { type: 'keyword', text: 'try ', rest: '{ return ResponseEntity.ok(service.reserve(dto)); }' },
      { type: 'keyword', text: 'catch ', rest: '(BookingException ex) { log.error(ex); }' },
    ],
  },
  {
    id: 'jpa-entity',
    position: 'bottom-[10%] right-[5%] md:right-[10%]',
    anim: 'java-drift-1',
    depth: 20,
    mobileVisible: false,
    lines: [
      { type: 'annotation', text: '@Entity @Table(name = "reservations")' },
      { type: 'keyword', text: 'public record ', rest: 'BookingDto(Long id, String status) {}' },
    ],
  },
  {
    id: 'firebase-auth',
    position: 'top-[54%] left-[3%] md:left-[42%]',
    anim: 'java-drift-3',
    depth: -14,
    mobileVisible: false,
    lines: [
      { type: 'type', text: 'FirebaseToken ', rest: 'token = FirebaseAuth.getInstance()' },
      { type: 'plain', text: '    .verifyIdToken(bearerToken);' },
    ],
  },
];

function TokenLine({ line }) {
  if (line.type === 'annotation') {
    return (
      <div className="text-amber-600 dark:text-emerald-400/[0.12]">
        {line.text}
      </div>
    );
  }
  if (line.type === 'keyword') {
    return (
      <div>
        <span className="text-indigo-600 dark:text-emerald-400/[0.12]">{line.text}</span>
        <span className="text-slate-700 dark:text-emerald-300/[0.10]">{line.rest}</span>
      </div>
    );
  }
  if (line.type === 'type') {
    return (
      <div>
        <span className="text-sky-600 dark:text-emerald-300/[0.11]">{line.text}</span>
        <span className="text-slate-700 dark:text-emerald-200/[0.09]">{line.rest}</span>
      </div>
    );
  }
  return <div className="text-slate-600 dark:text-[#9CA8A5]/[0.10]">{line.text}</div>;
}

function ParallaxSnippet({ snippet, springX, springY, canParallax }) {
  const x = useTransform(springX, (value) => value * snippet.depth);
  const y = useTransform(springY, (value) => value * snippet.depth);

  return (
    <motion.div
      style={canParallax ? { x, y } : undefined}
      className={`absolute ${snippet.position} ${
        snippet.mobileVisible ? 'block' : 'hidden md:block'
      }`}
    >
      <div
        className={`rounded-xl border border-indigo-500/15 bg-white/40 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed backdrop-blur-[1px] dark:border-emerald-400/[0.09] dark:bg-[#111716]/40 sm:text-xs ${snippet.anim}`}
      >
        {snippet.lines.map((line, idx) => (
          <TokenLine key={idx} line={line} />
        ))}
      </div>
    </motion.div>
  );
}

export default function JavaCodeBackground({
  pointerX,
  pointerY,
  canParallax = false,
}) {
  const springX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const springY = useSpring(pointerY, { stiffness: 90, damping: 20 });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle radial edge fade so foreground content always stays crisp */}
      <div className="absolute inset-0 opacity-[0.22] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_95%)] dark:opacity-100">
        {CODE_SNIPPETS.map((snippet) => (
          <ParallaxSnippet
            key={snippet.id}
            snippet={snippet}
            springX={springX}
            springY={springY}
            canParallax={canParallax}
          />
        ))}
      </div>
    </div>
  );
}
