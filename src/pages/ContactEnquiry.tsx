import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, CheckCircle, MessageCircle, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { eyebrow, focusRing } from "@/components/packages/typography";
import { useToast } from "@/hooks/use-toast";
import {
  formatNaira,
  getVertical,
  tierWhatsappLink,
  whatsappLink,
  type Tier,
  type Vertical,
} from "@/lib/packages";

/**
 * The enquiry subject is derived rather than stored: package_enquiries keeps
 * package_slug and tier_id, which reconstruct this line exactly.
 */
function buildSubject(vertical?: Vertical, tier?: Tier) {
  if (vertical && tier) return `${tier.name} — ${vertical.name}`;
  if (vertical) return `${vertical.name} packages`;
  return "General enquiry";
}

const emptyForm = { name: "", email: "", phone: "", company: "", message: "" };

export default function ContactEnquiry() {
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const [form, setForm] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Only slugs and tier ids that exist in the catalogue are honoured, so an
  // arbitrary query string cannot write junk into the table.
  const vertical = getVertical(searchParams.get("package") ?? undefined);
  const tier = vertical?.tiers.find((t) => t.id === searchParams.get("tier"));
  const subject = buildSubject(vertical, tier);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("package_enquiries").insert({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        company: form.company.trim() || null,
        package_slug: vertical?.slug ?? null,
        tier_id: tier?.id ?? null,
        message: form.message.trim() || null,
      });
      if (error) throw error;

      setIsSent(true);
      setForm(emptyForm);
      toast({
        title: "Enquiry received",
        description: "We reply within one working day.",
      });
    } catch (err) {
      toast({
        title: "That did not send",
        description:
          err instanceof Error
            ? err.message
            : "Please try again, or reach us on WhatsApp instead.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappHref =
    vertical && tier
      ? tierWhatsappLink(vertical, tier)
      : whatsappLink(
          vertical
            ? `Hi Quantivek. I would like to enquire about your ${vertical.name} packages.`
            : "Hi Quantivek. I would like to enquire about your packages.",
        );

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Enquire | Quantivek"
        description="Send an enquiry about a Quantivek package, or reach us on WhatsApp. We reply within one working day."
        canonical="/contact"
      />
      <Navbar />

      <section className="pb-20 pt-28 sm:pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {vertical && (
            <Link
              to={`/packages/${vertical.slug}`}
              className={`mb-10 inline-flex items-center gap-2 rounded-[2px] text-sm text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to {vertical.name}
            </Link>
          )}

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-20">
            <div>
              <p className={eyebrow}>Enquiry</p>
              <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
                Tell us what you are building
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                We reply within one working day. Nothing starts until scope is agreed and written
                down.
              </p>

              {isSent ? (
                <div className="mt-12 flex items-start gap-3 border border-border bg-secondary/40 p-6">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-display text-lg font-bold tracking-tight text-foreground">
                      Enquiry received
                    </p>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                      We have your details and will reply within one working day. If it is urgent,
                      WhatsApp is faster.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-12 max-w-xl">
                  <div className="border-t border-border pt-5">
                    <p className={eyebrow}>Subject</p>
                    <p className="mt-2 font-mono text-[0.9375rem] text-foreground">{subject}</p>
                  </div>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        maxLength={120}
                        autoComplete="name"
                        className="rounded-[2px]"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        maxLength={255}
                        autoComplete="email"
                        className="rounded-[2px]"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        maxLength={40}
                        autoComplete="tel"
                        className="rounded-[2px]"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="company">Company</Label>
                      <Input
                        id="company"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        maxLength={160}
                        autoComplete="organization"
                        className="rounded-[2px]"
                      />
                    </div>
                  </div>

                  <div className="mt-5 grid gap-2">
                    <Label htmlFor="message">What are you working with?</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={6}
                      maxLength={4000}
                      className="resize-none rounded-[2px]"
                    />
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-11 rounded-[2px] bg-accent px-7 font-semibold text-accent-foreground hover:bg-accent/90"
                    >
                      {isSubmitting ? (
                        "Sending…"
                      ) : (
                        <>
                          Send enquiry
                          <Send className="ml-1 h-4 w-4" />
                        </>
                      )}
                    </Button>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex h-11 items-center justify-center gap-2 rounded-[2px] border border-border px-7 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 ${focusRing}`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Ask on WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>

            {tier && vertical && (
              <aside aria-label="Selected package" className="lg:pt-24">
                <div className="border border-border p-6">
                  <p className={eyebrow}>Selected package</p>
                  <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-foreground">
                    {tier.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{vertical.name}</p>

                  <dl className="mt-6 border-t border-border pt-5">
                    <dt className={eyebrow}>Investment</dt>
                    <dd className="mt-1.5 font-mono text-2xl font-medium tabular-nums text-accent">
                      {!tier.showExact && (
                        <span className="mr-1.5 font-sans text-sm font-normal text-muted-foreground">
                          from
                        </span>
                      )}
                      {formatNaira(tier.priceNgn)}
                      {tier.isMonthly && (
                        <span className="ml-1.5 font-sans text-sm font-normal text-muted-foreground">
                          / month
                        </span>
                      )}
                    </dd>

                    <dt className={`mt-5 ${eyebrow}`}>Delivery</dt>
                    <dd className="mt-1.5 font-mono text-[0.9375rem] font-medium tabular-nums text-foreground">
                      {tier.delivery}
                    </dd>
                  </dl>

                  <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
                    {tier.scope}
                  </p>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
