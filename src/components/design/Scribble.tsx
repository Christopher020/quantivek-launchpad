import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Hand-drawn loop around a word, drawn in on load (VndlyStack scribble motif). */
export function Scribble({ children, className, delay = 0.9 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("relative inline-block px-2", className)}>
      <svg
        aria-hidden
        viewBox="0 0 220 60"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)] overflow-visible"
      >
        <motion.path
          d="M12 34C8 18 60 6 118 7c56 1 98 10 96 25-2 16-56 24-112 23C46 54 6 47 12 30c4-10 30-18 60-21"
          fill="none"
          stroke="hsl(var(--sun))"
          strokeWidth="2.4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay, ease: "easeInOut" }}
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

/** Hand-drawn underline. */
export function Underline({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("relative inline-block", className)}>
      <span className="relative z-10">{children}</span>
      <svg aria-hidden viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full overflow-visible">
        <motion.path
          d="M2 10C40 3 90 3 128 7c26 3 48 5 70-1"
          fill="none"
          stroke="hsl(var(--sun))"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />
      </svg>
    </span>
  );
}
