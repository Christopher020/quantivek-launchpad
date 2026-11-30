import { ScrollAnimation } from "./ScrollAnimation";

const steps = [
  { title: "Discovery", body: "A free 30-minute call to understand your business, customers and goals." },
  { title: "Proposal", body: "A written scope, timeline and fixed price within 48 hours." },
  { title: "Design & build", body: "Regular updates and a live preview link you can check at any time." },
  { title: "Launch", body: "Deployment, domain, SSL, email and a handover session for your team." },
  { title: "Support", body: "Monthly care plans for hosting, backups, security updates and changes." },
];

export function Process() {
  return (
    <section id="process" className="section-padding bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">How we work</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
            Clear steps. <span className="gradient-text">No surprises.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            You get a written proposal and fixed price before any work starts — and support after launch.
          </p>
        </ScrollAnimation>

        <ol className="grid md:grid-cols-5 gap-6 relative">
          <div className="hidden md:block absolute top-5 left-[10%] right-[10%] border-t border-dashed border-accent/40" />
          {steps.map((step, i) => (
            <ScrollAnimation key={step.title} delay={i * 0.08}>
              <li className="relative text-center md:text-left">
                <span className="relative z-10 mx-auto md:mx-0 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold">
                  {i + 1}
                </span>
                <h3 className="font-display text-lg font-semibold text-foreground mt-4 mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
              </li>
            </ScrollAnimation>
          ))}
        </ol>
      </div>
    </section>
  );
}
