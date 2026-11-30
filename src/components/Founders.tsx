import { Lightbulb, Hammer, Rocket, TrendingUp, ArrowRight } from "lucide-react";
import { ScrollAnimation } from "./ScrollAnimation";

const journey = [
  { icon: Lightbulb, title: "Shape the idea", body: "Product strategy, scope and a clear build plan your investors can read." },
  { icon: Hammer, title: "Build the MVP", body: "A web or mobile product built fast, on a stack that won't need rewriting." },
  { icon: Rocket, title: "Launch", body: "Payments, hosting, app stores, analytics and go-live support." },
  { icon: TrendingUp, title: "Scale", body: "New features, performance, security and a team that grows with you." },
];

const offers = [
  { title: "MVP sprints", body: "A focused build to get your first version in front of customers and investors." },
  { title: "Technical partner", body: "Senior engineering embedded in your startup — architecture, code and DevOps — without hiring a full in-house team." },
  { title: "Product rescue", body: "Stuck with an unfinished build, a no-code prototype or a team that left? We audit, fix and finish it." },
  { title: "Tech audits", body: "An honest review of your code, infrastructure and costs, with a clear plan of what to fix first." },
];

export function Founders() {
  return (
    <section id="founders" className="section-padding">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <ScrollAnimation className="lg:col-span-2" direction="right">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">For founders</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
              You bring the idea. <span className="gradient-text">We help you bring it to life.</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Many great products never launch because the founder has no technical team. Quantivek works as your
              technical partner — from a rough idea to a live product with real users, and beyond.
            </p>
            <div className="rounded-2xl bg-accent/10 border border-accent/20 p-5 text-foreground mb-8">
              <strong>We've done it ourselves.</strong> We took our own idea, VndlyStack, from concept to a live,
              award-winning platform — and we bring that founder experience to your product.
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Talk to us about your idea
              <ArrowRight className="h-4 w-4" />
            </a>
          </ScrollAnimation>

          <div className="lg:col-span-3 space-y-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {journey.map((step, i) => (
                <ScrollAnimation key={step.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl bg-foreground text-background p-6 dark:bg-card dark:text-foreground dark:border dark:border-border">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-bold">
                        {i + 1}
                      </span>
                      <step.icon className="h-5 w-5 opacity-70" />
                    </div>
                    <h3 className="font-display text-lg font-semibold mb-1">{step.title}</h3>
                    <p className="text-sm opacity-75 leading-relaxed">{step.body}</p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {offers.map((offer, i) => (
                <ScrollAnimation key={offer.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-border border-l-4 border-l-accent bg-card p-6">
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">{offer.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{offer.body}</p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
