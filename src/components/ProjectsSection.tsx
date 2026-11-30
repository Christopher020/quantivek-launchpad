import { ArrowUpRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { SectionHeading } from "./design/SectionHeading";
import { cn } from "@/lib/utils";

interface ResultItem {
  metric: string;
  label: string;
}

// Descriptions written in the admin end with "Live at example.com." — turn that
// into a real link without needing a new database column.
function liveUrl(description: string | null): string | null {
  const m = description?.match(/Live at ((?:[a-z0-9-]+\.)+[a-z]{2,})/i);
  return m ? `https://${m[1]}` : null;
}

function BrowserFrame({ src, alt, url, tall }: { src: string | null; alt: string; url: string | null; tall?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_60px_-30px_hsl(var(--accent)/0.45)]">
      <div className="flex items-center gap-2 border-b border-border bg-secondary/60 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 truncate rounded-md bg-background px-3 py-0.5 font-mono text-[11px] text-muted-foreground">
          {url ? url.replace("https://", "") : "private project"}
        </span>
      </div>
      <div className={cn("relative overflow-hidden bg-secondary/40", tall ? "aspect-[16/11]" : "aspect-[16/10]")}>
        {src ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center font-display text-xl text-muted-foreground">{alt}</div>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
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

  return (
    <section id="work" className="section-padding">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Real businesses, live today."
          lead="From fashion education to maritime connectivity — a look at what we've designed, built and launched."
        />

        {isLoading && (
          <div className="grid gap-8 md:grid-cols-2">
            {[0, 1].map((i) => (
              <div key={i} className="aspect-[16/10] animate-pulse rounded-2xl bg-secondary" />
            ))}
          </div>
        )}

        {!isLoading && !projects?.length && (
          <p className="text-lg text-muted-foreground">New case studies are on the way. Ask us for examples on a call.</p>
        )}

        {!!projects?.length && (
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
            {projects.map((project, index) => {
              const featured = index === 0;
              const url = liveUrl(project.description);
              const results = Array.isArray(project.results) ? (project.results as unknown as ResultItem[]) : [];
              const Wrapper = url ? "a" : "div";
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: featured ? 0 : (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("group", featured && "md:col-span-2")}
                >
                  <Wrapper
                    {...(url ? { href: url, target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cn("block", featured && "grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]")}
                  >
                    <div className="transition-transform duration-500 group-hover:-translate-y-1">
                      <BrowserFrame src={project.image_url} alt={project.title} url={url} tall={featured} />
                    </div>

                    <div className={featured ? "" : "mt-6"}>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-accent">{project.client}</span>
                        {url && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Live
                          </span>
                        )}
                      </div>
                      <h3
                        className={cn(
                          "mt-2 font-display font-bold tracking-tight text-foreground",
                          featured ? "text-2xl sm:text-3xl lg:text-4xl" : "text-xl sm:text-2xl",
                        )}
                      >
                        {project.title}
                      </h3>
                      {project.description && (
                        <p className={cn("mt-3 leading-relaxed text-muted-foreground", !featured && "line-clamp-3")}>
                          {project.description}
                        </p>
                      )}

                      {featured && results.length > 0 && (
                        <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-border py-5">
                          {results.map((r, i) => (
                            <div key={i}>
                              <dt className="font-display text-2xl font-bold text-foreground">{r.metric}</dt>
                              <dd className="text-xs text-muted-foreground">{r.label}</dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      {project.tags && project.tags.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {project.tags.slice(0, featured ? 8 : 4).map((tag) => (
                            <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}

                      {url && (
                        <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-foreground transition-colors group-hover:text-accent">
                          Visit live site
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      )}
                    </div>
                  </Wrapper>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
