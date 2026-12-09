import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ScrollAnimation } from "./ScrollAnimation";
import { MISSION } from "@/lib/identity";

// Short About band on the landing page; the full story lives on /about.
export function AboutTeaser() {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollAnimation className="grid items-center gap-10 rounded-3xl border border-border bg-card p-8 md:p-12 lg:grid-cols-[1.4fr_auto]">
          <div>
            <span className="eyebrow-pill">About Quantivek</span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-4xl">
              We build the software that runs your business — and keep it running.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{MISSION}</p>
          </div>
          <Link
            to="/about"
            className="group inline-flex items-center justify-center gap-2 self-start rounded-full bg-primary px-8 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-primary/90 lg:self-center"
          >
            Our story, mission & values
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollAnimation>
      </div>
    </section>
  );
}
