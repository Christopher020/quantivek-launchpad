import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { VERTICALS, entryPriceNgn, formatNaira } from "@/lib/packages";
import { Reveal } from "./Reveal";
import { eyebrow, focusRing } from "./typography";

/**
 * Homepage teaser. Its only job is to get a click through to a vertical, so it
 * carries no tier detail — name, one line, the entry figure and the tier count.
 */
export function PackagesSection() {
  return (
    <section id="packages" className="section-padding border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className={eyebrow}>Packages</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Fixed scope, at a price agreed before we start
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Six sectors we build for, each with tiers you can read in full before you speak to
              anyone.
            </p>
          </div>
          <Link
            to="/packages"
            className={`inline-flex shrink-0 items-center gap-2 rounded-[2px] border-b border-foreground/20 pb-1 font-medium text-foreground transition-colors hover:border-accent hover:text-accent ${focusRing}`}
          >
            See all packages
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {VERTICALS.map((vertical, index) => (
            <Reveal key={vertical.slug} index={index} className="bg-background">
              <Link
                to={`/packages/${vertical.slug}`}
                className={`group flex h-full flex-col bg-background p-7 transition-colors hover:bg-secondary/40 ${focusRing}`}
              >
                <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-foreground">
                  {vertical.name}
                </h3>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {vertical.short}
                </p>

                <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-5">
                  <div>
                    <dt className={eyebrow}>From</dt>
                    <dd className="mt-1.5 font-mono text-lg font-medium tabular-nums text-accent">
                      {formatNaira(entryPriceNgn(vertical))}
                    </dd>
                  </div>
                  <div>
                    <dt className={eyebrow}>Tiers</dt>
                    <dd className="mt-1.5 font-mono text-lg font-medium tabular-nums text-foreground">
                      {vertical.tiers.length}
                    </dd>
                  </div>
                </dl>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
