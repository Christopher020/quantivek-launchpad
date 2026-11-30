import { ArrowRight } from "lucide-react";
import { ScrollAnimation } from "./ScrollAnimation";
import { SectionHeading } from "./design/SectionHeading";
import { Underline } from "./design/Scribble";

const problems = [
  {
    title: "Orders only come through DMs",
    body: "Customers have to message you on Instagram or WhatsApp to buy — and orders slip through after hours.",
    fix: "Online store + WhatsApp alerts",
  },
  {
    title: "Your website isn't working for you",
    body: "It's slow, outdated, hard to update — or you don't have one at all.",
    fix: "Fast, modern website",
  },
  {
    title: "The business runs on spreadsheets",
    body: "Sales, stock and staff live across Excel sheets and chat groups, and nothing adds up.",
    fix: "One business system",
  },
  {
    title: "You have an idea but no tech team",
    body: "You know what you want to build, but not who can build it properly and keep it running.",
    fix: "Technical partner for founders",
  },
];

export function Problems() {
  return (
    <section id="problems" className="section-padding bg-lilac dark:bg-secondary/30">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Sound familiar?"
              title={
                <>
                  If any of these sound like you, <Underline>we should talk.</Underline>
                </>
              }
              lead="Most of our clients come to us with one of these four problems. Each has a clear fix."
              className="mb-8 md:mb-8"
            />
            <ScrollAnimation>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-white transition-transform hover:-translate-y-0.5 dark:bg-accent"
              >
                Tell us what you're dealing with
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </ScrollAnimation>
          </div>

          <ol className="space-y-4">
            {problems.map((p, i) => (
              <ScrollAnimation key={p.title} delay={i * 0.08}>
                <li className="group relative grid grid-cols-[auto_1fr] gap-5 rounded-3xl border border-accent/10 bg-card p-6 shadow-[0_1px_0_hsl(var(--accent)/0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[var(--shadow-card)] sm:p-8">
                  <span className="font-display text-4xl font-bold leading-none text-accent/25 transition-colors group-hover:text-accent">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">{p.title}</h3>
                    <p className="mt-2 text-muted-foreground leading-relaxed">{p.body}</p>
                    <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
                      <ArrowRight className="h-3.5 w-3.5" />
                      {p.fix}
                    </p>
                  </div>
                </li>
              </ScrollAnimation>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
