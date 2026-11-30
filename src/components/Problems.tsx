import { AlertCircle, ArrowRight } from "lucide-react";
import { ScrollAnimation } from "./ScrollAnimation";

const problems = [
  {
    title: "Orders only come through DMs",
    body: "Customers have to message you on Instagram or WhatsApp to buy — and orders get missed after hours.",
  },
  {
    title: "Your website isn't working for you",
    body: "It's slow, outdated, hard to update — or you don't have one at all.",
  },
  {
    title: "The business runs on spreadsheets",
    body: "Sales, stock and staff are tracked across Excel sheets and chat groups, and nothing adds up.",
  },
  {
    title: "You have an idea but no tech team",
    body: "You know what you want to build, but not who can build it properly and keep it running.",
  },
];

export function Problems() {
  return (
    <section id="problems" className="py-20 md:py-24 border-y border-border bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation className="max-w-3xl mb-12">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Sound familiar?</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3">
            If any of these sound like you, <span className="gradient-text">we should talk.</span>
          </h2>
        </ScrollAnimation>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map((p, i) => (
            <ScrollAnimation key={p.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <AlertCircle className="h-6 w-6 text-accent mb-4" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation className="mt-10">
          <a href="#contact" className="inline-flex items-center gap-2 font-semibold text-accent hover:gap-3 transition-all">
            Tell us what you're dealing with
            <ArrowRight className="h-4 w-4" />
          </a>
        </ScrollAnimation>
      </div>
    </section>
  );
}
