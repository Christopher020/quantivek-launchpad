import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { Founders } from "@/components/Founders";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";

export default function FoundersPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        <SEO
          title="For founders | Quantivek — from idea to live product"
          description="Got a great idea but no tech team? Quantivek is the technical partner that helps founders shape, build, launch and scale their product."
          canonical="/founders"
        />
        <Navbar overDark />
        <PageHero
          eyebrow="For founders"
          title={
            <>
              Great idea, but no team to build it? <span className="text-brand-light">We've got you covered.</span>
            </>
          }
          lead="We work as your technical partner — from a rough idea to a live product with real users, and beyond."
        >
          <a
            href="#contact"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-primary/90"
          >
            Talk to us about your idea
          </a>
        </PageHero>
        <Founders hideTopWave />
        <Contact />
        <Footer />
      </div>
    </MotionConfig>
  );
}
