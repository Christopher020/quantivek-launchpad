import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { SignalLines } from "./design/SignalLines";
import { Scribble } from "./design/Scribble";

const facts = [
  { value: "5", label: "Live launches" },
  { value: "End-to-end", label: "Web, mobile & IT" },
  { value: "3rd", label: "BoazSpring pitch award" },
];

// A "launch log" that plays through a project from idea to live. Each line
// completes in turn, then the whole run loops.
const steps = [
  "Discovery call booked",
  "Scope & fixed price agreed",
  "Designs approved",
  "Web + iOS + Android built",
  "Payments & WhatsApp alerts live",
  "Deployed to production",
];

function LaunchLog() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(reduce ? steps.length : 0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setDone((d) => (d >= steps.length + 2 ? 0 : d + 1));
    }, 900);
    return () => window.clearInterval(id);
  }, [reduce]);

  const progress = Math.min(done, steps.length) / steps.length;

  return (
    <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-white/20" />
          <span className="h-3 w-3 rounded-full bg-white/20" />
          <span className="h-3 w-3 rounded-full bg-white/20" />
        </div>
        <span className="font-mono text-xs text-white/50">quantivek ~ launch</span>
      </div>

      <ul className="space-y-3 font-mono text-sm">
        {steps.map((step, i) => {
          const isDone = i < done;
          const isActive = i === done;
          return (
            <li
              key={step}
              className={`flex items-center gap-3 transition-colors duration-300 ${
                isDone ? "text-white" : isActive ? "text-white/80" : "text-white/30"
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                  isDone ? "bg-accent" : "border border-white/20"
                }`}
              >
                {isDone ? (
                  <Check className="h-3 w-3 text-white" strokeWidth={3} />
                ) : isActive ? (
                  <Loader2 className="h-3 w-3 animate-spin text-sun" />
                ) : null}
              </span>
              {step}
            </li>
          );
        })}
      </ul>

      <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent to-sun"
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
      <div className="mt-3 flex items-center justify-between font-mono text-xs">
        <span className="text-white/50">idea → live product</span>
        <span className={progress === 1 ? "text-sun" : "text-white/50"}>
          {progress === 1 ? "● live" : `${Math.round(progress * 100)}%`}
        </span>
      </div>

      <div className="absolute -bottom-6 -left-6 hidden animate-float rounded-2xl bg-sun px-4 py-3 text-ink shadow-xl motion-reduce:animate-none sm:block">
        <div className="text-[11px] font-semibold uppercase tracking-wider opacity-70">Proposal in</div>
        <div className="font-display text-xl font-bold leading-none">48 hours</div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-32 text-white md:pb-24 md:pt-40">
      <div className="grain absolute inset-0 opacity-60" />
      <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/30 blur-[140px]" />
      <div className="absolute -bottom-40 -left-20 h-[380px] w-[380px] rounded-full bg-sun/10 blur-[120px]" />
      <SignalLines />

      <div className="container relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow-pill-dark"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sun" />
            Software & IT partner · Lagos HQ, clients worldwide
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
          >
            Software that helps businesses{" "}
            <span className="bg-gradient-to-r from-[hsl(270_100%_78%)] to-[hsl(290_90%_80%)] bg-clip-text text-transparent">
              sell more, run smarter
            </span>{" "}
            and <Scribble>grow.</Scribble>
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
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-sun px-8 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5"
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
                <dd className="mt-1 text-xs text-white/55 sm:text-sm">{f.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <LaunchLog />
        </motion.div>
      </div>
    </section>
  );
}
