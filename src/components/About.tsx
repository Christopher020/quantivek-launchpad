import { Rocket, Layers, Award, Globe } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { ScrollAnimation } from "./ScrollAnimation";

const stats = [
  { icon: Rocket, value: "5", label: "Live client & product launches" },
  { icon: Layers, value: "8", label: "Service lines under one roof" },
  { icon: Award, value: "3rd", label: "BoazSpring pitch award, 2026" },
  { icon: Globe, value: "Global", label: "Lagos HQ, clients anywhere" },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <ScrollAnimation direction="right">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">About Quantivek</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
              We build the software that runs your business —{" "}
              <span className="gradient-text">and keep it running.</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Quantivek Global Limited is a Lagos-headquartered software and IT infrastructure company serving businesses and founders in Nigeria and beyond. We combine product engineering with hands-on cloud and DevOps, so what we build is deployed, secured and supported — not just designed and handed over.
              </p>
              <p>
                From websites and mobile apps to business systems, SaaS products and full IT infrastructure — server rooms, networks, CCTV, access control and Starlink — we deliver technology that works in the real world.
              </p>
              <p className="text-sm">
                {COMPANY.name} · RC {COMPANY.rcNumber}
              </p>
            </div>
          </ScrollAnimation>

          {/* Stats Grid */}
          <ScrollAnimation direction="left" delay={0.2}>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-card rounded-2xl p-6 sm:p-8 border border-border text-center card-hover"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
