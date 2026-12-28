import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  GraduationCap,
  Lightbulb,
  MessageCircle,
  Package,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "./design/SectionHeading";
import { Underline } from "./design/Scribble";
import { VERTICALS, formatTierPrice } from "@/lib/packages";
import { cn } from "@/lib/utils";

// Prices come from the package list so the homepage can never drift from /packages.
function tier(verticalSlug: string, tierId: string) {
  const t = VERTICALS.find((v) => v.slug === verticalSlug)?.tiers.find((x) => x.id === tierId);
  if (!t) throw new Error(`Unknown package tier ${verticalSlug}/${tierId}`);
  return t;
}

type Cta = { label: string; href: string; external?: boolean; route?: boolean };

type Problem = {
  id: string;
  icon: LucideIcon;
  label: string;
  solution: string;
  points: string[];
  price: { value: string; note: string };
  primary: Cta;
  secondary?: Cta;
};

const commerce = tier("fashion", "commerce");
const lookbook = tier("fashion", "lookbook");
const mvp = tier("startups", "mvp");
const audit = tier("startups", "audit");
const admissions = tier("education", "admissions");
const network = tier("infrastructure", "network");

const problems: Problem[] = [
  {
    id: "dms",
    icon: MessageCircle,
    label: "Customers can only order through my DMs",
    solution: "Your own online store",
    points: [
      "One link with all your products, prices and sizes",
      "Customers pay online — money goes straight to your bank",
      "You're notified the moment an order comes in",
    ],
    price: { value: "Free to start", note: "Growth plan free for 3 months for the first 100 stores on VndlyStack" },
    primary: { label: "Get my store set up free", href: "https://beta.vndlystack.com", external: true },
    secondary: { label: `Prefer a fully custom store? From ${formatTierPrice(commerce).replace(/^from /, "")}`, href: "/packages/fashion", route: true },
  },
  {
    id: "website",
    icon: Globe,
    label: "My website is outdated — or I don't have one",
    solution: "A fast, modern website that brings enquiries",
    points: [
      "Mobile-first design that loads fast and looks credible",
      "WhatsApp button and enquiry forms built in",
      "Set up on Google so local customers can find you",
    ],
    price: { value: `From ${formatTierPrice(lookbook).replace("from ", "")}`, note: `Typical delivery: ${lookbook.delivery}` },
    primary: { label: "Book a free 30-minute call", href: "/#contact" },
    secondary: { label: "See all packages", href: "/packages", route: true },
  },
  {
    id: "stock",
    icon: Package,
    label: "My stock and sales never balance",
    solution: "One system for stock, sales and staff",
    points: [
      "Every sale updates stock automatically",
      "Daily sales and stock reports you can trust",
      "Staff accounts, so you know who did what",
    ],
    price: { value: "Ready to use: QVEK", note: "Our own system, already set up for shops, pharmacies, laundries, workshops and more" },
    primary: { label: "See QVEK", href: "/qvek", route: true },
    secondary: { label: "Need something custom? Book a free call", href: "/#contact" },
  },
  {
    id: "idea",
    icon: Lightbulb,
    label: "I have an app idea but no tech team",
    solution: "From idea to a launched product",
    points: [
      "We scope the smallest version that proves your idea",
      "Web or mobile app, built and deployed for real users",
      "You own the code, servers and every account",
    ],
    price: {
      value: `MVP Sprint ${formatTierPrice(mvp)}`,
      note: `${mvp.delivery}. Not sure yet? Start with a Technical Audit at ${formatTierPrice(audit)}.`,
    },
    primary: { label: "Talk to us about your idea", href: "/#contact" },
    secondary: { label: "How we work with founders", href: "/founders", route: true },
  },
  {
    id: "school",
    icon: GraduationCap,
    label: "My school runs on paper and bank alerts",
    solution: "Online admissions and fee collection",
    points: [
      "Parents and students apply online",
      "Fees paid online and matched to the right student",
      "Records you can search in seconds",
    ],
    price: { value: formatTierPrice(admissions), note: `Typical delivery: ${admissions.delivery}` },
    primary: { label: "Book a free 30-minute call", href: "/#contact" },
    secondary: { label: "See school packages", href: "/packages/education", route: true },
  },
  {
    id: "network",
    icon: Wifi,
    label: "Our office internet and network keep failing",
    solution: "A network designed to stay up",
    points: [
      "Structured cabling and enterprise WiFi",
      "Starlink or backup links where you need them",
      "Monitoring, so problems are fixed before you notice",
    ],
    price: { value: formatTierPrice(network).replace(/^from/, "From"), note: `Typical delivery: ${network.delivery}` },
    primary: { label: "Book a site visit", href: "/#contact" },
    secondary: { label: "See infrastructure packages", href: "/packages/infrastructure", route: true },
  },
];

function CtaLink({ cta, variant }: { cta: Cta; variant: "primary" | "secondary" }) {
  const className =
    variant === "primary"
      ? "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90 transition-transform hover:-translate-y-0.5"
      : "group inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline";
  const Icon = cta.external ? ArrowUpRight : ArrowRight;
  const icon = <Icon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />;
  if (cta.route) {
    return (
      <Link to={cta.href} className={className}>
        {cta.label}
        {icon}
      </Link>
    );
  }
  return (
    <a
      href={cta.href}
      className={className}
      {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {cta.label}
      {icon}
    </a>
  );
}

export function Problems() {
  const [activeId, setActiveId] = useState(problems[0].id);
  const active = problems.find((p) => p.id === activeId) ?? problems[0];
  const panelRef = useRef<HTMLDivElement>(null);

  // On phones the answer sits below the list, so bring it into view after a tap.
  const choose = (id: string) => {
    setActiveId(id);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      window.setTimeout(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    }
  };

  return (
    <section id="problems" className="section-padding bg-lilac dark:bg-secondary/30">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pick your problem"
          title={
            <>
              What's slowing your business down? <Underline>We'll show you the fix.</Underline>
            </>
          }
          lead="Tap the one that sounds most like you. You'll see what we'd build, what it costs and how to start."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          <div role="tablist" aria-label="Common business problems" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {problems.map((p) => {
              const selected = p.id === activeId;
              return (
                <button
                  key={p.id}
                  role="tab"
                  id={`problem-tab-${p.id}`}
                  aria-selected={selected}
                  aria-controls="problem-panel"
                  onClick={() => choose(p.id)}
                  className={cn(
                    "group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300",
                    selected
                      ? "border-accent bg-card shadow-[var(--shadow-card)]"
                      : "border-accent/10 bg-card/60 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-card",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                      selected ? "bg-accent text-white" : "bg-accent/10 text-accent group-hover:bg-accent/15",
                    )}
                  >
                    <p.icon className="h-5 w-5" />
                  </span>
                  <span className={cn("font-medium leading-snug", selected ? "text-foreground" : "text-foreground/80")}>
                    “{p.label}”
                  </span>
                  <ArrowRight
                    className={cn(
                      "ml-auto hidden h-4 w-4 shrink-0 transition-all lg:block",
                      selected ? "translate-x-0 text-accent opacity-100" : "-translate-x-1 opacity-0",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div ref={panelRef} className="scroll-mt-24 lg:sticky lg:top-28 lg:self-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id="problem-panel"
                role="tabpanel"
                aria-labelledby={`problem-tab-${active.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl bg-ink p-7 text-white sm:p-9"
              >
                <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/40 blur-[90px]" />
                <div className="relative">
                  <p className="font-mono text-xs uppercase tracking-widest text-sun">The fix</p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-tight sm:text-3xl">{active.solution}</h3>

                  <ul className="mt-6 space-y-3">
                    {active.points.map((point) => (
                      <li key={point} className="flex gap-3 text-white/85">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-5">
                    <p className="font-display text-xl font-bold text-sun">{active.price.value}</p>
                    <p className="mt-1 text-sm text-white/65">{active.price.note}</p>
                  </div>

                  <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
                    <CtaLink cta={active.primary} variant="primary" />
                    {active.secondary && <CtaLink cta={active.secondary} variant="secondary" />}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
