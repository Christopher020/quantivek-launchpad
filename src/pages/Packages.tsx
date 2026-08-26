import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { TierRow } from "@/components/packages/TierRow";
import { eyebrow, focusRing, sectionHeading } from "@/components/packages/typography";
import {
  CARE_PLANS,
  EXCLUSIONS,
  HOURLY,
  TERMS,
  UNIVERSAL_INCLUSIONS,
  VERTICALS,
  formatNaira,
  formatUsd,
  whatsappLink,
} from "@/lib/packages";

const SITE = "https://www.quantivek.com";

const subNav = [
  ...VERTICALS.map((vertical) => ({ id: vertical.slug, label: vertical.name })),
  { id: "care-plans", label: "Care plans" },
  { id: "terms", label: "Commercial terms" },
];

export default function Packages() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Packages and pricing | Quantivek"
        description="Fixed-scope software and infrastructure packages for fashion, education, healthcare, startups, IT infrastructure and tax compliance. Prices published in naira."
        canonical="/packages"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Packages and pricing",
          url: `${SITE}/packages`,
          about: VERTICALS.map((vertical) => ({
            "@type": "Service",
            name: vertical.name,
            url: `${SITE}/packages/${vertical.slug}`,
          })),
        }}
      />
      <Navbar />

      {/* Intro */}
      <section className="pb-14 pt-28 sm:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className={eyebrow}>Packages</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Fixed scope, published prices
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Each package below is a fixed scope at a fixed price. What is included is written down
            before anything starts, and work outside it becomes a written change order rather than a
            surprise on the invoice. Where a package does not fit, we scope hourly against a ceiling.
          </p>

          <ul className="mt-12 max-w-4xl border-t border-border">
            {UNIVERSAL_INCLUSIONS.map((inclusion) => (
              <li
                key={inclusion}
                className="border-b border-border py-4 text-[0.9375rem] leading-relaxed text-foreground"
              >
                {inclusion}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sticky jump list */}
      <nav
        aria-label="Jump to a section"
        className="sticky top-16 z-40 border-y border-border bg-background/95 backdrop-blur md:top-20"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex gap-6 overflow-x-auto py-3.5">
            {subNav.map((item) => (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  className={`rounded-[2px] text-sm text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Verticals */}
      {VERTICALS.map((vertical) => (
        <section
          key={vertical.slug}
          id={vertical.slug}
          aria-labelledby={`${vertical.slug}-heading`}
          className="scroll-mt-32 border-b border-border py-16 sm:py-20"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <h2
                  id={`${vertical.slug}-heading`}
                  className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  {vertical.name}
                </h2>
                <p className="mt-4 font-display text-lg font-semibold leading-snug tracking-tight text-foreground">
                  {vertical.headline}
                </p>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {vertical.intro}
                </p>
              </div>
              <Link
                to={`/packages/${vertical.slug}`}
                className={`inline-flex shrink-0 items-center gap-2 rounded-[2px] border-b border-foreground/20 pb-1 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent ${focusRing}`}
              >
                Process and questions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10">
              {vertical.tiers.map((tier, index) => (
                <TierRow key={tier.id} vertical={vertical} tier={tier} index={index} />
              ))}
              <div className="border-t border-border" />
            </div>
          </div>
        </section>
      ))}

      {/* Care plans */}
      <section
        id="care-plans"
        aria-labelledby="care-plans-heading"
        className="scroll-mt-32 border-b border-border bg-secondary/30 py-16 sm:py-20"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="care-plans-heading" className={sectionHeading}>
            Care plans
          </h2>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted-foreground">
            Ongoing cover after launch. Retainers are invoiced in advance.
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[44rem] border-collapse text-left">
              <caption className="sr-only">
                Quantivek care plans, showing the monthly price, response time and cover for each.
              </caption>
              <thead>
                <tr className="border-y border-border">
                  <th scope="col" className={`py-3 pr-6 ${eyebrow}`}>
                    Plan
                  </th>
                  <th scope="col" className={`py-3 pr-6 ${eyebrow}`}>
                    Per month
                  </th>
                  <th scope="col" className={`py-3 pr-6 ${eyebrow}`}>
                    Response
                  </th>
                  <th scope="col" className={`py-3 ${eyebrow}`}>
                    What it covers
                  </th>
                </tr>
              </thead>
              <tbody>
                {CARE_PLANS.map((plan) => (
                  <tr key={plan.id} className="border-b border-border align-top">
                    <th
                      scope="row"
                      className="py-5 pr-6 text-left font-display text-lg font-bold tracking-tight text-foreground"
                    >
                      {plan.name}
                    </th>
                    <td className="py-5 pr-6 font-mono text-base font-medium tabular-nums text-accent">
                      {formatNaira(plan.priceNgn)}
                    </td>
                    <td className="py-5 pr-6 font-mono text-[0.9375rem] tabular-nums text-foreground">
                      {plan.response}
                    </td>
                    <td className="max-w-xl py-5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                      {plan.covers}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Commercial terms */}
      <section
        id="terms"
        aria-labelledby="terms-heading"
        className="scroll-mt-32 border-b border-border py-16 sm:py-20"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="terms-heading" className={sectionHeading}>
            Commercial terms
          </h2>

          <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <ul className="border-t border-border">
              {[
                TERMS.vatNote,
                TERMS.validity,
                TERMS.paymentUnder1m,
                TERMS.paymentOver1m,
                TERMS.retainers,
                TERMS.international,
              ].map((term) => (
                <li
                  key={term}
                  className="border-b border-border py-4 text-[0.9375rem] leading-relaxed text-foreground"
                >
                  {term}
                </li>
              ))}
            </ul>

            <div>
              <div className="border-t border-border pt-5">
                <p className={eyebrow}>Hourly rate</p>
                <p className="mt-2 font-mono text-2xl font-medium tabular-nums text-accent">
                  {formatNaira(HOURLY.ngn)}
                </p>
                <p className="mt-1.5 font-mono text-sm tabular-nums text-muted-foreground">
                  {formatUsd(HOURLY.usd)}
                </p>
                <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {HOURLY.note}
                </p>
              </div>

              <div className="mt-10 border-t border-border pt-5">
                <p className={eyebrow}>Never included</p>
                <ul className="mt-4">
                  {EXCLUSIONS.map((exclusion) => (
                    <li
                      key={exclusion}
                      className="border-b border-border py-3.5 text-[0.9375rem] leading-relaxed text-muted-foreground"
                    >
                      {exclusion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section aria-labelledby="enquiry-heading" className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="enquiry-heading" className={sectionHeading}>
              Start a conversation
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Tell us which package fits and what you are working with. If none of them fit, say so.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="h-11 rounded-[2px] bg-accent px-7 font-semibold text-accent-foreground hover:bg-accent/90"
              >
                <Link to="/contact">
                  Send an enquiry
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <a
                href={whatsappLink("Hi Quantivek. I would like to enquire about your packages.")}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-11 items-center justify-center gap-2 rounded-[2px] border border-border px-7 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 ${focusRing}`}
              >
                <MessageCircle className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
