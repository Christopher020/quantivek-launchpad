import { ArrowUpRight, Award, Banknote, Layers, MessageCircle, Store } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollAnimation } from "./ScrollAnimation";
import { Wave } from "./design/Wave";
import { Scribble } from "./design/Scribble";

const VNDLYSTACK_URL = "https://beta.vndlystack.com";

const features = [
  { icon: Store, title: "Your store, your brand", body: "A storefront with your products, logo and checkout — not a marketplace listing." },
  { icon: Banknote, title: "Direct payouts", body: "Payments are split at checkout, so vendors are paid straight into their own bank account." },
  { icon: MessageCircle, title: "WhatsApp order alerts", body: "Vendors get notified the moment a new order comes in." },
  { icon: Layers, title: "Built to scale", body: "Multi-tenant architecture with isolated store data on our own cloud." },
];

export function VndlyStackSection() {
  return (
    <section id="product" className="relative">
      <Wave fromClass="bg-background" toClass="fill-[#833AE1]" backClass="fill-[#B79AF4]" />
      <div className="relative overflow-hidden bg-[#833AE1] pb-24 pt-6 text-white md:pb-28">
        <div className="grain absolute inset-0 opacity-40" />
        <div className="container relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ScrollAnimation direction="right">
            <span className="eyebrow-pill-dark">Our product · VndlyStack</span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-4xl md:text-5xl">
              Your own online store, paid straight to your <Scribble delay={0.2}>bank.</Scribble>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              VndlyStack is the e-commerce platform we built for people who sell on Instagram, WhatsApp and X. Any
              vendor can launch a branded store in minutes — proof that we build software to the standard we sell.
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-sun/40 bg-[#1A0B3B]/30 p-5">
              <Award className="h-8 w-8 shrink-0 text-sun" />
              <p className="text-white/90">
                <strong className="text-white">Award-winning.</strong> 3rd place at the BoazSpring Business Empowerment
                Conference pitch competition, October 2026.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={VNDLYSTACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-[#1A0B3B] transition-transform hover:-translate-y-0.5"
              >
                Visit VndlyStack
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <span className="text-sm text-white/70">Free, Growth & Pro plans</span>
            </div>
          </ScrollAnimation>

          <div className="relative grid gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30, rotate: i % 2 ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-3xl bg-[#1D0A3E] p-6 shadow-[0_30px_60px_-20px_rgba(14,6,32,0.6)] ${i % 2 ? "sm:translate-y-8" : ""}`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#833AE1]">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{f.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Wave fromClass="bg-[#833AE1]" toClass="fill-background" backClass="fill-[#B79AF4]" flip />
    </section>
  );
}
