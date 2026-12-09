import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { About } from "@/components/About";
import { MissionVision, CoreValues } from "@/components/MissionValues";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { MISSION, VISION } from "@/lib/identity";

export default function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        <SEO
          title="About Quantivek | Mission, vision and values"
          description={MISSION}
          canonical="/about"
          jsonLd={{
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About Quantivek Global Limited",
            url: "https://www.quantivek.com/about",
            description: `${MISSION} ${VISION}`,
          }}
        />
        <Navbar overDark />
        <PageHero
          eyebrow="About Quantivek"
          title={
            <>
              Building practical technology, <span className="text-brand-light">from Africa to the world.</span>
            </>
          }
          lead="We build our own products and the software and infrastructure businesses and founders run on."
        />
        <About />
        <MissionVision />
        <CoreValues />
        <Contact />
        <Footer />
      </div>
    </MotionConfig>
  );
}
