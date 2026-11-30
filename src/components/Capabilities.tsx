import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Camera,
  Cloud,
  Code,
  Globe,
  Lock,
  Monitor,
  Network,
  Satellite,
  Server,
  Smartphone,
  Zap,
} from "lucide-react";
import { SectionHeading } from "./design/SectionHeading";
import { cn } from "@/lib/utils";

// Slugs match the existing /services/:slug detail pages.
const groups = {
  software: {
    label: "Software",
    blurb: "Websites, apps and systems your customers and staff use every day.",
    items: [
      { icon: Globe, title: "Websites & web apps", slug: "web-applications", body: "Fast, modern sites and web apps that load quickly, rank on Google and turn visitors into customers." },
      { icon: Smartphone, title: "Mobile apps", slug: "mobile-apps", body: "iOS and Android apps, native or cross-platform, that people actually keep on their phones." },
      { icon: Code, title: "Custom software & SaaS", slug: "custom-software", body: "Business systems, portals and SaaS products built around how your business really works." },
      { icon: Zap, title: "APIs & integrations", slug: "api-development", body: "Payments, WhatsApp, accounting and the tools you already use — connected properly." },
      { icon: Cloud, title: "Cloud & DevOps", slug: "cloud-solutions", body: "Hosting, CI/CD, backups and monitoring, so what we build stays fast, secure and online." },
    ],
  },
  infrastructure: {
    label: "IT infrastructure",
    blurb: "The physical and network setup your business runs on — designed, installed and supported.",
    items: [
      { icon: Server, title: "Server rooms", slug: "server-room-setup", body: "Racks, structured cabling, UPS, cooling and remote monitoring." },
      { icon: Network, title: "Networks & WiFi", slug: "network-wifi", body: "LAN/WAN and enterprise WiFi for offices of every size." },
      { icon: Camera, title: "CCTV & surveillance", slug: "cctv-surveillance", body: "IP cameras, full-coverage design and remote viewing." },
      { icon: Lock, title: "Access control", slug: "access-control", body: "Biometric, card and PIN entry to secure your premises." },
      { icon: Monitor, title: "Computer labs", slug: "computer-lab-setup", body: "Workstations, networking and software for schools and CBT centres." },
      { icon: Satellite, title: "Starlink installation", slug: "starlink-installation", body: "Residential and commercial Starlink with mesh WiFi." },
    ],
  },
} as const;

type GroupKey = keyof typeof groups;

export function Capabilities() {
  const [active, setActive] = useState<GroupKey>("software");
  const group = groups[active];

  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What we build"
            title="One team for everything your business runs on."
            lead={group.blurb}
            className="mb-0 md:mb-0"
          />
          <div role="tablist" aria-label="Service groups" className="inline-flex shrink-0 self-start rounded-full border border-border bg-secondary/60 p-1 lg:self-end">
            {(Object.keys(groups) as GroupKey[]).map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={active === key}
                onClick={() => setActive(key)}
                className={cn(
                  "relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                  active === key ? "text-white" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === key && (
                  <motion.span layoutId="cap-tab" className="absolute inset-0 rounded-full bg-ink dark:bg-accent" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                )}
                <span className="relative">{groups[key].label}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
          >
            {group.items.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="group relative flex flex-col bg-background p-8 transition-colors hover:bg-lilac dark:hover:bg-secondary/40"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-accent group-hover:text-white">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{item.body}</p>
              </Link>
            ))}
            {active === "software" && (
              <a href="#founders" className="group flex flex-col justify-between bg-ink p-8 text-white">
                <span className="eyebrow-pill-dark self-start">New idea?</span>
                <div>
                  <h3 className="mt-6 font-display text-xl font-semibold">Building a startup?</h3>
                  <p className="mt-2 text-white/70">See how we take founders from idea to launched product.</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-semibold text-sun">
                    For founders <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
