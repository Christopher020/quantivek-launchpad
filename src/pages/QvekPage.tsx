import { MotionConfig } from "framer-motion";
import { ArrowUpRight, Check, MessageCircle, Minus } from "lucide-react";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { QvekShowcase } from "@/components/QvekShowcase";
import { SEO } from "@/components/SEO";
import { SectionHeading } from "@/components/design/SectionHeading";
import { QVEK_GROUPS, QVEK_URL, qvekWhatsApp } from "@/lib/qvek";

const FITS = [
  "Staff take orders or money when you're not around",
  "Customers pay in parts, or buy now and pay later",
  "Work passes through steps before it's finished",
  "You can't say right now what you made today, or who owes you",
];
const NOT_YET = [
  "You need it to work without internet",
  "You run hospital wards or a theatre",
  "You need to take hotel room bookings",
  "Parents must be able to pay school fees online",
];
const SOLVES = [
  ["Money goes missing between the customer and the till", "Each payment is saved with the amount, the method and the staff member who took it."],
  ["Customers owe you and you've lost track", "One list shows who owes, how much and for what. The WhatsApp receipt tells the customer their balance too."],
  ["Jobs are late, or forgotten", "Everyone sees which step each job has reached and which ones are overdue."],
  ["Stock runs out or expires", "Stock drops as you sell. You're warned when it's low, and before it expires."],
  ["You're busy, but unsure you're making a profit", "Sales and expenses sit side by side, so you see what the month really made."],
  ["Everything depends on you being there", "Staff have their own logins. Discounts, price changes and removed payments need a manager."],
];
const STEPS = [
  ["Message us", "Tell us what you run. We'll show you QVEK set up for it and send you an invite code."],
  ["Create your company", "Choose your kind of business and your own web address. QVEK sets itself up while you wait."],
  ["Add prices and people", "Type in what you charge, add your staff, and record your first sale."],
];
const FAQ = [
  ["Who was QVEK built for?", "Owners of small and growing businesses who have staff, and who still keep records in a notebook, on WhatsApp or in their head. It has set-ups for 21 kinds of business, including laundries, shops, pharmacies, schools, clinics, workshops and logistics companies."],
  ["What problem does it solve?", "It shows an owner where the money, the work and the stock are at any moment, without having to be there or ask anyone."],
  ["How much does it cost?", "It depends on your size and the features you pick. Message us and we'll give you a price before you start."],
  ["Do I need a computer?", "No. It works in the browser on an ordinary Android phone, an iPhone or a computer. You do need a data connection."],
  ["Can other businesses see my records?", "No. Each company has its own address, its own staff logins and its own separate records."],
];

const Buttons = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-wrap items-center gap-4 ${className}`}>
    <a href={qvekWhatsApp()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-primary/90">
      <MessageCircle className="h-5 w-5" aria-hidden /> Ask for a demo on WhatsApp
    </a>
    <a href={QVEK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-7 py-4 font-semibold text-white hover:border-white/60">
      Visit QVEK <ArrowUpRight className="h-4 w-4" aria-hidden />
    </a>
  </div>
);
const WRAP = "container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

export default function QvekPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        <SEO
          title="QVEK | Business software that sets itself up for what you run"
          description="QVEK is business software for owners still running on notebooks and WhatsApp. Orders, payments, stock, staff and customers in one place, set up for 21 kinds of business."
          canonical="/qvek"
          image="https://www.quantivek.com/qvek/share.png"
          jsonLd={[
            { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "QVEK", url: QVEK_URL, applicationCategory: "BusinessApplication", operatingSystem: "Web",
              description: "Business software that sets itself up for the kind of business you run.", publisher: { "@type": "Organization", name: "Quantivek Global Limited", url: "https://www.quantivek.com" } },
            { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
          ]}
        />
        <Navbar overDark />
        <PageHero
          eyebrow="QVEK by Quantivek"
          title={<>Your business has outgrown <span className="text-brand-light">the notebook.</span></>}
          lead="QVEK keeps your orders, payments, stock and staff in one place, on the phone you already have. Choose what you run, and it sets itself up to match."
        >
          <Buttons className="mt-10 justify-center" />
        </PageHero>

        <section className="section-padding">
          <div className={WRAP}>
            <SectionHeading eyebrow="Who it's for" title="Owners with staff, and too much to remember" lead="If you're the only person who knows what's going on in your business, QVEK was built for you." />
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-primary bg-card p-7 sm:p-9">
                <h3 className="text-xl font-bold">It's a good fit if</h3>
                <ul className="mt-5 space-y-4">{FITS.map((x) => <li key={x} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" strokeWidth={3} aria-hidden />{x}</li>)}</ul>
              </div>
              <div className="rounded-3xl border border-border p-7 sm:p-9">
                <h3 className="text-xl font-bold">It's not for you yet if</h3>
                <ul className="mt-5 space-y-4 text-muted-foreground">{NOT_YET.map((x) => <li key={x} className="flex gap-3"><Minus className="mt-1 h-4 w-4 shrink-0" strokeWidth={3} aria-hidden />{x}</li>)}</ul>
              </div>
            </div>
            <h3 className="mt-16 text-xl font-bold">Ready set-ups for 21 kinds of business</h3>
            <dl className="mt-5 divide-y divide-border border-y border-border">
              {QVEK_GROUPS.map(([g, list]) => <div key={g} className="grid gap-1 py-4 sm:grid-cols-[220px_1fr] sm:gap-6"><dt className="font-semibold">{g}</dt><dd className="text-muted-foreground">{list.join(", ")}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="section-padding bg-lilac">
          <div className={WRAP}>
            <SectionHeading eyebrow="What it solves" title="Six problems that cost owners money" />
            <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
              {SOLVES.map(([a, b]) => <div key={a} className="border-t border-primary pt-5"><h3 className="text-xl font-bold leading-snug">{a}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{b}</p></div>)}
            </div>
          </div>
        </section>

        <section className="section-padding relative overflow-hidden bg-ink text-white">
          <div className={WRAP}>
            <SectionHeading dark eyebrow="See it for your business" title="Pick yours" />
            <QvekShowcase />
          </div>
        </section>

        <section className="section-padding">
          <div className={WRAP}>
            <SectionHeading eyebrow="How to start" title="From first message to first sale" />
            <ol className="grid gap-10 md:grid-cols-3">
              {STEPS.map(([t, b], i) => <li key={t}><span className="font-display text-4xl font-bold text-accent">{i + 1}</span><h3 className="mt-3 text-xl font-bold">{t}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{b}</p></li>)}
            </ol>
            <Buttons className="mt-12" />
          </div>
        </section>

        <section className="section-padding bg-lilac">
          <div className={`${WRAP} grid gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
            <h2 className="text-3xl font-bold tracking-[-0.02em] sm:text-4xl">Questions people ask</h2>
            <dl className="divide-y divide-border border-y border-border">{FAQ.map(([q, a]) => <div key={q} className="py-6"><dt className="text-lg font-semibold">{q}</dt><dd className="mt-2 leading-relaxed text-muted-foreground">{a}</dd></div>)}</dl>
          </div>
        </section>
        <Contact />
        <Footer />
      </div>
    </MotionConfig>
  );
}
