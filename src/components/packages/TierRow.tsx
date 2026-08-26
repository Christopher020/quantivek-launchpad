import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  formatNaira,
  formatUsd,
  tierEnquiryPath,
  tierWhatsappLink,
  type Tier,
  type Vertical,
} from "@/lib/packages";
import { Reveal } from "./Reveal";

/**
 * A figure in the right rail. The fixed slot heights are what keep INVESTMENT
 * level with INVESTMENT and DELIVERY level with DELIVERY all the way down the
 * page, whatever the tier. Do not make these heights content-dependent.
 */
function SpecFigure({
  label,
  children,
  lead = false,
}: {
  label: string;
  children: React.ReactNode;
  lead?: boolean;
}) {
  return (
    <div className={lead ? "min-h-[4.5rem]" : "min-h-[3.25rem]"}>
      <dt className="font-sans text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </dt>
      <dd
        className={
          lead
            ? "mt-1.5 font-mono text-2xl font-medium leading-none tabular-nums text-accent"
            : "mt-1.5 font-mono text-[0.9375rem] font-medium leading-snug tabular-nums text-foreground"
        }
      >
        {children}
      </dd>
    </div>
  );
}

interface TierRowProps {
  vertical: Vertical;
  tier: Tier;
  index: number;
}

export function TierRow({ vertical, tier, index }: TierRowProps) {
  return (
    <Reveal index={index}>
      <article className="grid gap-y-8 border-t border-border py-10 lg:grid-cols-[minmax(9rem,13rem)_minmax(0,1fr)_minmax(13rem,15rem)] lg:gap-x-10 lg:py-14">
        {/* 1 — name. First in the DOM so mobile reads name, figures, scope. */}
        <header className="lg:col-start-1 lg:row-start-1 lg:h-full lg:border-r lg:border-border lg:pr-10">
          <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-[1.75rem]">
            {tier.name}
          </h3>
        </header>

        {/* 2 — figures. Before the scope on mobile: on a phone the price is what people scroll for. */}
        <div className="lg:col-start-3 lg:row-start-1">
          <dl className="grid gap-y-5">
            <SpecFigure label="Investment" lead>
              {!tier.showExact && (
                <span className="mr-1.5 font-sans text-sm font-normal text-muted-foreground">from</span>
              )}
              {formatNaira(tier.priceNgn)}
              {tier.isMonthly && (
                <span className="ml-1.5 font-sans text-sm font-normal text-muted-foreground">/ month</span>
              )}
              {tier.priceUsd !== undefined && (
                <span className="mt-2 block font-mono text-sm font-normal tabular-nums text-muted-foreground">
                  {formatUsd(tier.priceUsd)}
                  {tier.isMonthly && " / month"}
                </span>
              )}
            </SpecFigure>

            <SpecFigure label="Delivery">{tier.delivery}</SpecFigure>

            {tier.revisions !== undefined && (
              <SpecFigure label="Revision rounds">{tier.revisions}</SpecFigure>
            )}
          </dl>

          <div className="mt-7 flex flex-col gap-2.5">
            <Button
              asChild
              className="h-11 rounded-[2px] bg-accent px-6 font-semibold text-accent-foreground hover:bg-accent/90"
            >
              <Link to={tierEnquiryPath(vertical.slug, tier.id)}>
                Start this
                <span className="sr-only"> — {tier.name} for {vertical.name}</span>
              </Link>
            </Button>
            <a
              href={tierWhatsappLink(vertical, tier)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[2px] border border-border px-6 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
              <span className="sr-only"> about {tier.name} for {vertical.name}</span>
            </a>
          </div>
        </div>

        {/* 3 — scope and inclusions. */}
        <div className="lg:col-start-2 lg:row-start-1">
          <p className="max-w-prose text-[0.9375rem] leading-relaxed text-muted-foreground">{tier.scope}</p>
          <ul className="mt-6 border-t border-border">
            {tier.includes.map((item) => (
              <li
                key={item}
                className="border-b border-border py-2.5 text-[0.9375rem] leading-snug text-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}
