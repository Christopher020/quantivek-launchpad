import { ArrowRight, Hammer, Lightbulb, Rocket, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollAnimation } from "./ScrollAnimation";
import { SectionHeading } from "./design/SectionHeading";
import { SignalLines } from "./design/SignalLines";
import { Wave } from "./design/Wave";

const journey = [
  { icon: Lightbulb, title: "Shape the idea", body: "Product strategy, scope and a build plan your investors can read." },
  { icon: Hammer, title: "Build the MVP", body: "Web or mobile, built fast on a stack that won't need rewriting." },
  { icon: Rocket, title: "Launch", body: "Payments, hosting, app stores, analytics and go-live support." },
  { icon: TrendingUp, title: "Scale", body: "New features, performance, security and a team that grows with you." },
];

const offers = [
  { title: "MVP sprints", body: "A focused build to get your first version in front of customers and investors." },
  { title: "Technical partner", body: "Senior engineering embedded in your startup — architecture, code and DevOps — without a full in-house team." },
  { title: "Product rescue", body: "Unfinished build, no-code prototype or a team that left? We audit, fix and finish it." },
  { title: "Tech audits", body: "An honest review of your code, infrastructure and costs, with a clear plan of what to fix first." },
];

export function Founders({ hideTopWave = false }: { hideTopWave?: boolean }) {
  return (
    <section id="founders" className="relative">
      {!hideTopWave && <Wave fromClass="bg-background" toClass="fill-ink" backClass="fill-accent/30" />}
      <div className={`relative overflow-hidden bg-ink pb-24 text-white md:pb-32 ${hideTopWave ? "border-t border-white/10 pt-20 md:pt-24" : "pt-8"}`}>
        <SignalLines className="opacity-60" />
        <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="How we help"
            title={
              <>
                You have the idea. <span className="text-sun">We'll be the team that builds it.</span>
              </>
            }
            lead="Many great products never launch because the founder has no technical team. We work as your technical partner — from a rough idea to a live product with real users, and beyond."
          />

          {/* journey with a line that draws itself across the steps */}
          <div className="relative">
            <svg aria-hidden viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute left-0 top-6 hidden h-10 w-full md:block">
              <motion.path
                d="M20 20 C 180 0, 320 40, 500 20 S 820 0, 980 20"
                fill="none"
                stroke="hsl(var(--sun))"
                strokeWidth="2"
                strokeDasharray="6 8"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
              />
            </svg>
            <ol className="relative grid gap-6 md:grid-cols-4">
              {journey.map((step, i) => (
                <ScrollAnimation key={step.title} delay={i * 0.12}>
                  <li>
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent shadow-[0_10px_30px_-8px_hsl(var(--accent))]">
                      <step.icon className="h-6 w-6" />
                    </span>
                    <p className="mt-5 font-mono text-xs uppercase tracking-widest text-sun">Step 0{i + 1}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{step.body}</p>
                  </li>
                </ScrollAnimation>
              ))}
            </ol>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map((o, i) => (
              <ScrollAnimation key={o.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-sun/40 hover:bg-white/[0.07]">
                  <h3 className="font-display text-lg font-semibold">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{o.body}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>

          <ScrollAnimation className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-primary p-8 md:flex-row md:items-center">
            <p className="max-w-2xl text-lg">
              <strong className="font-display">We've done it ourselves.</strong> We took our own idea, VndlyStack, from
              concept to a live, award-winning platform — and we bring that founder experience to your product.
            </p>
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Talk to us about your idea
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </ScrollAnimation>
        </div>
      </div>
      <Wave fromClass="bg-ink" toClass="fill-background" flip />
    </section>
  );
}
