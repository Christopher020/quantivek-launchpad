import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const proofPoints = [
  "Websites, mobile apps & business software",
  "Technical partner for startup founders",
  "Built, hosted and supported by one team",
];

const facts = [
  { value: "5", label: "Live client & product launches" },
  { value: "End to end", label: "Web, mobile & IT in one team" },
  { value: "3rd", label: "BoazSpring pitch award, 2026" },
  { value: "Global", label: "Lagos HQ, clients anywhere" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 px-6">
      {/* Background depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--accent)/0.14),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--accent)/0.06),transparent_50%)]" />

      <div className="relative z-10 container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-accent/30 bg-accent/5 rounded-full text-xs font-medium text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Software & IT partner for growing businesses and founders
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-bold tracking-tight text-foreground text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] max-w-5xl"
        >
          Software that helps businesses{" "}
          <span className="gradient-text">sell more, run smarter</span> and grow.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed"
        >
          We design, build and run websites, mobile apps, online stores and business systems — and we're the
          technical partner founders need to turn an idea into a live product.
        </motion.p>

        <motion.ul
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3"
        >
          {proofPoints.map((point) => (
            <li key={point} className="flex items-center gap-2 text-sm text-foreground/80">
              <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
              {point}
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-accent text-accent-foreground font-semibold shadow-[var(--shadow-glow)] transition-all hover:opacity-90"
          >
            Book a free 30-minute call
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#work"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-border text-foreground font-semibold transition-colors hover:bg-secondary"
          >
            See our work
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-border bg-border"
        >
          {facts.map((fact) => (
            <div key={fact.label} className="bg-background p-6">
              <div className="font-display text-2xl md:text-3xl font-bold text-foreground">{fact.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{fact.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
