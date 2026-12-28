import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Capabilities } from "@/components/Capabilities";
import { Marquee } from "@/components/design/Marquee";
import { MotionConfig } from "framer-motion";
import { Problems } from "@/components/Problems";
import { VndlyStackSection } from "@/components/VndlyStackSection";
import { QvekSection } from "@/components/QvekSection";
import { Process } from "@/components/Process";
import { PackagesSection } from "@/components/packages/PackagesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { BlogSection } from "@/components/BlogSection";
import { NewsletterSubscribe } from "@/components/NewsletterSubscribe";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { AboutTeaser } from "@/components/AboutTeaser";

const Index = () => {
  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-background">
      <SEO
        title="Quantivek | Websites, Mobile Apps & Software for Businesses and Founders"
        description="Quantivek builds websites, mobile apps, online stores and business software, and partners with founders to launch tech products. Lagos HQ, clients worldwide."
        canonical="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Quantivek Global Limited",
          url: "https://www.quantivek.com",
          description:
            "Quantivek builds websites, mobile apps, online stores and business software, and is the technical partner founders need to launch tech products.",
          areaServed: "Worldwide",
          telephone: "+2349132549348",
          email: "info@quantivek.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lagos",
            addressCountry: "NG",
          },
          sameAs: [
            "https://twitter.com/quantivek",
            "https://linkedin.com/company/quantivek",
          ],
        }}
      />
      <Navbar overDark />
      <Hero />
      <Marquee />
      <Problems />
      <Capabilities />
      <ProjectsSection />
      <QvekSection />
      <VndlyStackSection />
      <Process />
      <PackagesSection />
      <AboutTeaser />
      <BlogSection />
      <NewsletterSubscribe />
      <Contact />
      <Footer />
    </div>
    </MotionConfig>
  );
};

export default Index;
