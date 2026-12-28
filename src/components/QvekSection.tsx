import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { QVEK_URL } from "@/lib/qvek";
import { QvekShowcase } from "./QvekShowcase";
import { SectionHeading } from "./design/SectionHeading";

export function QvekSection() {
  return (
    <section id="qvek" className="section-padding relative overflow-hidden bg-ink text-white">
      <div className="absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-primary/30 blur-[150px]" aria-hidden />
      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Our product: QVEK"
          title={<>Tell it what you run. <span className="text-sun">It becomes the system for it.</span></>}
          lead="QVEK is for owners who still run the business from a notebook, WhatsApp chats and memory. Choose your kind of business, and the right words, steps and tools are already in place."
        />
        <QvekShowcase />
        <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link to="/qvek" className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-primary/90">
            Who it's for and what it solves
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <a href={QVEK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline">
            Visit QVEK <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
