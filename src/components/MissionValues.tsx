import { Compass, Eye, Target, ShieldCheck, Handshake, MessageSquare, Globe2 } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "./design/SectionHeading";
import { CORE_VALUES, MISSION, VISION } from "@/lib/identity";

const valueIcons = [Target, ShieldCheck, Handshake, MessageSquare, Globe2];

export function MissionVision() {
  const items = [
    { icon: Compass, label: "Our mission", text: MISSION },
    { icon: Eye, label: "Our vision", text: VISION },
  ];
  return (
    <section id="mission" className="section-padding">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why we exist"
          title="Practical technology for everyday problems."
          align="center"
        />
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item, i) => (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-10"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white">
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-sm font-bold uppercase tracking-[0.16em] text-brand-light">{item.label}</h3>
              <p className="mt-3 font-display text-xl font-medium leading-relaxed text-foreground md:text-2xl">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CoreValues() {
  return (
    <section id="values" className="section-padding bg-lilac">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core values"
          title="How we work, every time."
          lead="Five commitments that shape every product we build and every project we take on."
          align="center"
        />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_VALUES.map((v, i) => {
            const Icon = valueIcons[i];
            return (
              <motion.li
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-7 transition-colors hover:border-brand-light/50"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-brand-light transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-3xl font-bold text-white/10">0{i + 1}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground">{v.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{v.body}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
