import { Sparkle } from "lucide-react";

const items = [
  "Business websites",
  "iOS & Android apps",
  "Online stores",
  "SaaS products",
  "Business systems",
  "MVPs for founders",
  "Cloud & DevOps",
  "Networks & Starlink",
  "WhatsApp integrations",
  "Payments",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-ink py-5 text-white">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-6 px-6 font-display text-lg font-medium text-white/80 md:text-xl">
            {item}
            <Sparkle className="h-4 w-4 text-sun" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}
