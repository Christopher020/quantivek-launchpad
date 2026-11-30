import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { COMPANY } from "@/lib/company";
import { ScrollAnimation } from "./ScrollAnimation";
import { SectionHeading } from "./design/SectionHeading";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 30;
    const id = window.setInterval(() => {
      frame += 1;
      setN(Math.round((to * frame) / total));
      if (frame >= total) window.clearInterval(id);
    }, 30);
    return () => window.clearInterval(id);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

const stats = [
  { node: <CountUp to={5} />, label: "Live client & product launches" },
  { node: <CountUp to={8} />, label: "Service lines under one roof" },
  { node: <CountUp to={3} suffix="rd" />, label: "BoazSpring pitch award, 2026" },
  { node: "Global", label: "Lagos HQ, clients anywhere" },
];

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <SectionHeading
            eyebrow="About Quantivek"
            title="We build the software that runs your business — and keep it running."
            className="mb-6 md:mb-6"
          />
          <ScrollAnimation className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              {COMPANY.name} is a Lagos-headquartered software and IT infrastructure company serving businesses and
              founders in Nigeria and beyond. We combine product engineering with hands-on cloud and DevOps, so what we
              build is deployed, secured and supported — not just designed and handed over.
            </p>
            <p>
              From websites and mobile apps to business systems, SaaS products and full IT infrastructure, we deliver
              technology that works in the real world.
            </p>
            <p className="pt-2 font-mono text-xs uppercase tracking-widest text-foreground/60">
              {COMPANY.name} · RC {COMPANY.rcNumber}
            </p>
          </ScrollAnimation>
        </div>

        <ScrollAnimation direction="left" delay={0.15}>
          <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-border">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`p-8 ${i % 2 === 0 ? "border-r border-border" : ""} ${i < 2 ? "border-b border-border" : ""} ${
                  i === 0 ? "bg-ink text-white" : ""
                }`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className={`font-display text-4xl font-bold sm:text-5xl ${i === 0 ? "text-sun" : "text-foreground"}`}>{s.node}</dd>
                <dd className={`mt-2 text-sm ${i === 0 ? "text-white/70" : "text-muted-foreground"}`}>{s.label}</dd>
              </div>
            ))}
          </dl>
        </ScrollAnimation>
      </div>
    </section>
  );
}
