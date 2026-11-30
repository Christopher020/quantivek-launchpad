import { Store, Banknote, MessageCircle, Layers, Award } from "lucide-react";
import { ScrollAnimation } from "./ScrollAnimation";

const features = [
  { icon: Store, title: "Your store, your brand", body: "A storefront with your products, logo and checkout — not a marketplace listing." },
  { icon: Banknote, title: "Direct payouts", body: "Payments are split at checkout, so vendors are paid straight into their own bank account." },
  { icon: MessageCircle, title: "WhatsApp order alerts", body: "Vendors get a WhatsApp notification the moment a new order comes in." },
  { icon: Layers, title: "Built to scale", body: "Multi-tenant architecture with isolated store data on our own cloud infrastructure." },
];

export function VndlyStackSection() {
  return (
    <section id="product" className="relative overflow-hidden section-padding bg-[hsl(262_60%_10%)] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(270_100%_50%/0.35),transparent_55%)]" />
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollAnimation direction="right">
            <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">Our product · VndlyStack</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-6">
              Your own online store, <span className="text-purple-300">paid straight to your bank.</span>
            </h2>
            <p className="text-lg text-white/75 leading-relaxed mb-8">
              VndlyStack is our e-commerce platform. Any vendor can launch a branded online store in minutes — and it
              proves we build software to the same standard we sell.
            </p>
            <div className="flex items-start gap-4 rounded-2xl border border-amber-400/40 bg-amber-400/10 p-5 mb-8">
              <Award className="h-8 w-8 text-amber-400 shrink-0" />
              <p className="text-white/85">
                <strong className="text-white">Award-winning product.</strong> VndlyStack placed 3rd at the BoazSpring
                Business Empowerment Conference pitch competition, October 2026.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {["Free", "Growth", "Pro"].map((plan) => (
                <span
                  key={plan}
                  className={`px-5 py-2 rounded-full text-sm font-semibold border ${
                    plan === "Growth" ? "bg-accent border-accent text-white" : "border-white/25 text-white/85"
                  }`}
                >
                  {plan} plan
                </span>
              ))}
            </div>
          </ScrollAnimation>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <ScrollAnimation key={f.title} delay={i * 0.08} direction="left">
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <div className="h-11 w-11 rounded-xl bg-accent flex items-center justify-center mb-4">
                    <f.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-1">{f.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{f.body}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
