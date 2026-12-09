import { useMemo, useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { SectionHeading } from "./design/SectionHeading";
import { cn } from "@/lib/utils";

// Descriptions written in the admin end with "Live at example.com." — turn that
// into a real link without needing a new database column.
function liveUrl(description: string | null): string | null {
  const m = description?.match(/Live at ((?:[a-z0-9-]+\.)+[a-z]{2,})/i);
  return m ? `https://${m[1]}` : null;
}

// Portfolio filters follow the services we sell. A project is placed in a
// category when its title or tags mention it, so no new database column is needed.
const CATEGORIES = [
  { id: "websites", label: "Websites", test: /\b(website|web ?site|next\.?js|landing|site)\b/i },
  { id: "systems", label: "Business Systems", test: /\b(erp|portal|intranet|dashboard|saas|system|crm|inventory)\b/i },
  { id: "commerce", label: "E-commerce & Payments", test: /\b(paystack|payments?|store|e-?commerce|checkout)\b/i },
  { id: "integrations", label: "Integrations", test: /\b(whatsapp|integration|api|alerts?)\b/i },
  { id: "mobile", label: "Mobile Apps", test: /\b(mobile|ios|android|flutter|react native|expo)\b/i },
  { id: "infrastructure", label: "IT Infrastructure", test: /\b(network|cctv|access control|server room|computer lab|starlink installation)\b/i },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

function categoriesFor(title: string, tags: string[] | null): CategoryId[] {
  const hay = `${title} ${(tags ?? []).join(" ")}`;
  return CATEGORIES.filter((c) => c.test.test(hay)).map((c) => c.id);
}

export function ProjectsSection() {
  const [active, setActive] = useState<"all" | CategoryId>("all");

  const { data: projects, isLoading } = useQuery({
    queryKey: ["public-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("published", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const items = useMemo(
    () => (projects ?? []).map((p) => ({ ...p, cats: categoriesFor(p.title, p.tags), url: liveUrl(p.description) })),
    [projects],
  );

  // Only show filters that have at least one project behind them.
  const tabs = useMemo(
    () => [
      { id: "all" as const, label: "All Projects" },
      ...CATEGORIES.filter((c) => items.some((p) => p.cats.includes(c.id))).map((c) => ({ id: c.id, label: c.label })),
    ],
    [items],
  );

  const visible = active === "all" ? items : items.filter((p) => p.cats.includes(active));

  return (
    <section id="work" className="section-padding">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Real businesses, live today."
          lead="Websites, business systems, payments and integrations we've designed, built and launched."
          align="center"
        />

        {tabs.length > 1 && (
          <div role="tablist" aria-label="Filter projects" className="mb-12 flex gap-1 overflow-x-auto border-b border-border">
            <div className="mx-auto flex gap-1">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active === t.id}
                  onClick={() => setActive(t.id)}
                  className={cn(
                    "relative whitespace-nowrap px-5 py-4 text-sm font-medium transition-colors",
                    active === t.id ? "text-brand-light" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t.label}
                  {active === t.id && (
                    <motion.span layoutId="portfolio-tab" className="absolute inset-x-0 -bottom-px h-0.5 bg-brand-light" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {isLoading && (
          <div className="grid gap-6 lg:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-56 animate-pulse rounded-2xl bg-secondary" />
            ))}
          </div>
        )}

        {!isLoading && !items.length && (
          <p className="text-center text-lg text-muted-foreground">New case studies are on the way. Ask us for examples on a call.</p>
        )}

        <motion.div layout className="grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => {
              const primary = CATEGORIES.find((c) => c.id === project.cats[0]);
              const Wrapper = project.url ? "a" : "div";
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="group"
                >
                  <Wrapper
                    {...(project.url ? { href: project.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="grid h-full overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-brand-light/40 sm:grid-cols-[42%_1fr]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-secondary sm:aspect-auto sm:min-h-[220px]">
                      {project.image_url ? (
                        <img
                          src={project.image_url}
                          alt={project.title}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center p-6 text-center font-display text-lg text-muted-foreground">
                          {project.client}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        {primary && (
                          <span className="rounded-md border border-brand-light/40 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-light">
                            {primary.label}
                          </span>
                        )}
                        {project.url ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Lock className="h-3 w-3" /> Private
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground">{project.client || project.title}</h3>
                      {project.description && (
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                      )}

                      {project.tags && project.tags.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {project.tags.slice(0, 4).map((tag) => (
                            <li key={tag} className="rounded-md bg-primary/20 px-2.5 py-1 text-xs font-medium text-brand-light">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}

                      {project.url && (
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-foreground transition-colors group-hover:text-brand-light">
                          Visit live site
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      )}
                    </div>
                  </Wrapper>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
