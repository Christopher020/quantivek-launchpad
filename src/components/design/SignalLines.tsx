import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// Flowing bezier strands: the "signal" motif behind dark sections. Each strand
// draws itself in, then drifts slowly. Purely decorative.
const strands = [
  { d: "M-40,520 C220,380 420,620 720,470 C1010,320 1180,520 1500,360", w: 1.6, o: 0.55, delay: 0 },
  { d: "M-40,560 C260,430 470,660 760,520 C1050,380 1220,580 1500,420", w: 1.1, o: 0.35, delay: 0.15 },
  { d: "M-40,600 C300,480 520,700 800,570 C1090,440 1260,640 1500,480", w: 0.8, o: 0.25, delay: 0.3 },
  { d: "M-40,180 C300,60 560,260 860,150 C1120,60 1300,200 1500,110", w: 1.2, o: 0.22, delay: 0.45 },
  { d: "M-40,220 C320,110 590,300 900,200 C1160,120 1320,250 1500,170", w: 0.7, o: 0.16, delay: 0.6 },
];

export function SignalLines({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    >
      <defs>
        <linearGradient id="signal-stroke" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="hsl(270 100% 70%)" stopOpacity="0" />
          <stop offset="35%" stopColor="hsl(270 100% 72%)" />
          <stop offset="70%" stopColor="hsl(44 100% 68%)" />
          <stop offset="100%" stopColor="hsl(44 100% 68%)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className={reduce ? undefined : "animate-drift"}>
        {strands.map((s) => (
          <motion.path
            key={s.d}
            d={s.d}
            fill="none"
            stroke="url(#signal-stroke)"
            strokeWidth={s.w}
            strokeOpacity={s.o}
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, delay: s.delay, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </g>
    </svg>
  );
}
