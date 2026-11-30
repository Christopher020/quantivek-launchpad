import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "./design/SectionHeading";

const steps = [
  { title: "Discovery", body: "A free 30-minute call to understand your business, customers and goals.", when: "Day 1" },
  { title: "Proposal", body: "A written scope, timeline and fixed price — before any work starts.", when: "Within 48 hours" },
  { title: "Design & build", body: "Regular updates and a live preview link you can check any time.", when: "Weekly demos" },
  { title: "Launch", body: "Deployment, domain, SSL, email and a handover session for your team.", when: "Go-live day" },
  { title: "Support", body: "Monthly care plans for hosting, backups, security updates and changes.", when: "Ongoing" },
];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="section-padding bg-lilac dark:bg-secondary/30">
      <div className="container mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="How we work"
            title="Clear steps. No surprises."
            lead="You get a written proposal and fixed price before any work starts — and a team that stays after launch."
            className="mb-0 md:mb-0"
          />
        </div>

        <ol ref={ref} className="relative space-y-10 pl-12">
          <div className="absolute bottom-2 left-[18px] top-2 w-px bg-accent/15" />
          <motion.div style={{ height }} className="absolute left-[18px] top-2 w-px origin-top bg-gradient-to-b from-accent to-sun" />
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="relative"
            >
              <span className="absolute -left-12 top-0 flex h-9 w-9 items-center justify-center rounded-full border-4 border-lilac bg-accent font-display text-sm font-bold text-white dark:border-background">
                {i + 1}
              </span>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">{step.when}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
