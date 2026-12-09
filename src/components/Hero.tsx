import { motion } from "framer-motion";
import { ArrowRight, Globe, Smartphone, LayoutGrid, Cloud } from "lucide-react";
import { SignalLines } from "./design/SignalLines";
import { Scribble } from "./design/Scribble";

const facts = [
  { value: "5", label: "Live launches" },
  { value: "48 hrs", label: "To your proposal" },
  { value: "3rd", label: "BoazSpring pitch award" },
];

// Aventro-style feature tiles on the right of the hero.
const tiles = [
  { icon: Globe, title: "Websites & web apps", sub: "Fast, ranked, converting" },
  { icon: Smartphone, title: "iOS & Android apps", sub: "Apps people keep" },
  { icon: LayoutGrid, title: "Business systems", sub: "ERP, portals & SaaS" },
  { icon: Cloud, title: "Cloud & networks", sub: "DevOps, Starlink, Wi-Fi" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-32 text-white md:pb-28 md:pt-40">
      <div className="bg-grid absolute inset-0 opacity-70" />
      <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-primary/40 blur-[160px]" />
      <SignalLines />

      <div className="container relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow-pill-dark"
          >
            Software & IT partner · Lagos HQ, clients worldwide
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-[2.6rem] font-bold leading-[1.06] tracking-[-0.02em] sm:text-6xl lg:text-[4.25rem]"
          >
            Software that helps businesses{" "}
            <span className="text-brand-light">sell more, run smarter</span> and <Scribble>grow.</Scribble>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl"
          >
            Websites, mobile apps, online stores and business systems — designed, built and run by one team. And the
            technical partner founders need to turn an idea into a live product.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-white shadow-[0_10px_40px_-10px_hsl(270_99%_45%/0.8)] transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Book a free 30-minute call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition-colors hover:bg-white/10"
            >
              See our work
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8"
          >
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-xl font-bold text-white sm:text-2xl">{f.value}</dd>
                <dd className="mt-1 text-xs uppercase tracking-wider text-white/55 sm:text-[13px]">{f.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {tiles.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-8 text-center backdrop-blur-md transition-colors hover:border-brand-light/50 hover:bg-white/[0.08]"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white transition-transform group-hover:-translate-y-1">
                <t.icon className="h-6 w-6" />
              </span>
              <span className="font-semibold text-white">{t.title}</span>
              <span className="text-sm text-white/60">{t.sub}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
