import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { SignalLines } from "./design/SignalLines";

// Dark banner used at the top of inner pages (About, Founders).
export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: ReactNode; lead?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-36 text-white md:pb-24 md:pt-44">
      <div className="bg-grid absolute inset-0 opacity-70" />
      <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-primary/40 blur-[160px]" />
      <SignalLines className="opacity-70" />
      <div className="container relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow-pill-dark">
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 font-display text-4xl font-bold leading-[1.06] tracking-[-0.02em] sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        {lead && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl"
          >
            {lead}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  );
}
