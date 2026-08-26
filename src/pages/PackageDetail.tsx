import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { TierRow } from "@/components/packages/TierRow";
import {
  EXCLUSIONS,
  PROCESS,
  TERMS,
  UNIVERSAL_INCLUSIONS,
  getVertical,
  whatsappLink,
  type Tier,
  type Vertical,
} from "@/lib/packages";

const SITE = "https://www.quantivek.com";

/**
 * Offers for the Service schema. A tier with showExact:false is published as a
 * minPrice rather than a price, so the markup makes the same claim the page does.
 */
function tierOffer(tier: Tier, vertical: Vertical) {
  const base = {
    "@type": "Offer",
    name: tier.name,
    description: tier.scope,
    priceCurrency: "NGN",
    url: `${SITE}/packages/${vertical.slug}`,
  };

  if (tier.isMonthly) {
    return {
      ...base,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        priceCurrency: "NGN",
        price: tier.priceNgn,
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      },
    };
  }

  if (!tier.showExact) {
    return {
      ...base,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "NGN",
        minPrice: tier.priceNgn,
      },
    };
  }

  return { ...base, price: tier.priceNgn };
}

const sectionHeading =
  "font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl";
const eyebrow =
  "font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground";

export default function PackageDetail() {
  const { slug } = useParams<{ slug: string }>();
  const vertical = getVertical(slug);

  if (!vertical) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="text-center">
          <h1 className="mb-4 font-display text-2xl font-bold">Package not found</h1>
          <Link to="/packages" className="text-accent hover:underline">
            View all packages
          </Link>
        </div>
      </div>
    );
  }

  const enquiryMessage = `Hi Quantivek. I would like to enquire about your ${vertical.name} packages.`;

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${vertical.name} — packages and pricing | Quantivek`}
        description={`${vertical.short} ${vertical.headline}`}
        canonical={`/packages/${vertical.slug}`}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: vertical.name,
            description: vertical.intro,
            url: `${SITE}/packages/${vertical.slug}`,
            areaServed: "NG",
            audience: { "@type": "Audience", audienceType: vertical.builtFor },
            provider: {
              "@type": "Organization",
              name: "Quantivek",
              url: SITE,
            },
            offers: vertical.tiers.map((tier) => tierOffer(tier, vertical)),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: vertical.faq.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          },
        ]}
      />
      <Navbar />

      {/* Hero */}
      <section className="border-b border-border pb-16 pt-28 sm:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/packages"
            className="mb-10 inline-flex items-center gap-2 rounded-[2px] text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft className="h-4 w-4" />
            All packages
          </Link>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-16">
            <div>
              <p className={eyebrow}>Packages</p>
              <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl">
                {vertical.name}
              </h1>
              <p className="mt-6 max-w-2xl font-display text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl">
                {vertical.headline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {vertical.intro}
              </p>
            </div>

            <aside className="lg:pt-14">
              <div className="border-t border-border pt-5">
                <p className={eyebrow}>Built for</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {vertical.builtFor}
                </p>
              </div>
              <div className="mt-6 border-t border-border pt-5">
                <p className={eyebrow}>Tiers</p>
                <p className="mt-3 font-mono text-2xl font-medium tabular-nums text-foreground">
                  {vertical.tiers.length}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section aria-labelledby="tiers-heading" className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="tiers-heading" className={sectionHeading}>
            Packages and pricing
          </h2>

          <div className="mt-10">
            {vertical.tiers.map((tier, index) => (
              <TierRow key={tier.id} vertical={vertical} tier={tier} index={index} />
            ))}
            <div className="border-t border-border" />
          </div>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {TERMS.vatNote} {TERMS.validity}
          </p>
        </div>
      </section>

      {/* Universal inclusions */}
      <section aria-labelledby="includes-heading" className="border-t border-border bg-secondary/30 py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="includes-heading" className={sectionHeading}>
            What every engagement includes
          </h2>
          <ul className="mt-10 border-t border-border">
            {UNIVERSAL_INCLUSIONS.map((inclusion, index) => (
              <li key={inclusion} className="border-b border-border">
                <div className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[4rem_minmax(0,1fr)]">
                  <span className="font-mono text-sm font-medium tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="max-w-3xl text-[0.9375rem] leading-relaxed text-foreground">
                    {inclusion}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="process-heading" className={sectionHeading}>
            How delivery runs
          </h2>
          <ol className="mt-10 border-t border-border">
            {PROCESS.map((stage) => (
              <li key={stage.step} className="border-b border-border">
                <div className="grid gap-x-10 gap-y-3 py-8 lg:grid-cols-[4rem_minmax(0,14rem)_minmax(0,1fr)]">
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm font-medium tabular-nums text-muted-foreground"
                  >
                    {String(stage.step).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                    {stage.name}
                  </h3>
                  <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {stage.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Exclusions */}
      <section
        aria-labelledby="exclusions-heading"
        className="border-t border-border bg-secondary/30 py-16 sm:py-20"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="exclusions-heading" className={sectionHeading}>
            What is never included
          </h2>
          <ul className="mt-10 max-w-4xl border-t border-border">
            {EXCLUSIONS.map((exclusion) => (
              <li
                key={exclusion}
                className="border-b border-border py-5 text-[0.9375rem] leading-relaxed text-muted-foreground"
              >
                {exclusion}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="faq-heading" className={sectionHeading}>
            Questions
          </h2>
          <Accordion type="single" collapsible className="mt-10 max-w-3xl border-t border-border">
            {vertical.faq.map((item, index) => (
              <AccordionItem key={item.q} value={`faq-${index}`} className="border-border">
                <AccordionTrigger className="gap-6 py-5 text-left font-display text-lg font-semibold tracking-tight text-foreground hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-6 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Enquiry */}
      <section aria-labelledby="enquiry-heading" className="border-t border-border py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="enquiry-heading" className={sectionHeading}>
              Start a conversation
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Tell us which tier fits and what you are working with. If none of them fit, say so —
              we scope custom work hourly with a written estimate and a not-to-exceed ceiling before
              anything starts.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="h-11 rounded-[2px] bg-accent px-7 font-semibold text-accent-foreground hover:bg-accent/90"
              >
                <Link to={`/contact?package=${vertical.slug}`}>
                  Send an enquiry
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <a
                href={whatsappLink(enquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[2px] border border-border px-7 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
