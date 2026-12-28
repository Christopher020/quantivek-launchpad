import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import quantivekIcon from "@/assets/quantivek-icon.png";
import quantivekWordWhite from "@/assets/quantivek-word-white.png";
import { SignalLines } from "./design/SignalLines";
import { COMPANY } from "@/lib/company";
import { whatsappLink } from "@/lib/packages";

const footerLinks = [
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "Services", href: "/#services" },
      { name: "For Founders", href: "/founders" },
      { name: "QVEK", href: "/qvek" },
      { name: "VndlyStack", href: "/#product" },
      { name: "Packages", href: "/packages" },
      { name: "Work", href: "/#work" },
      { name: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "Web Applications", href: "/services/web-applications" },
      { name: "Mobile Apps", href: "/services/mobile-apps" },
      { name: "Custom Software", href: "/services/custom-software" },
      { name: "Cloud Solutions", href: "/services/cloud-solutions" },
      { name: "Server Room Setup", href: "/services/server-room-setup" },
      { name: "CCTV & Surveillance", href: "/services/cctv-surveillance" },
      { name: "Access Control", href: "/services/access-control" },
      { name: "Computer Lab Setup", href: "/services/computer-lab-setup" },
      { name: "Starlink Installation", href: "/services/starlink-installation" },
      { name: "Network & WiFi", href: "/services/network-wifi" },
    ],
  },
];

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com/quantivek", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com/company/quantivek", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/quantivek", label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <SignalLines className="opacity-40" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-16 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] sm:text-5xl md:text-6xl">
            Have a project or an idea? <span className="text-sun">Let's talk.</span>
          </h2>
          <a
            href="/#contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-white hover:bg-primary/90 transition-transform hover:-translate-y-0.5"
          >
            Book a free call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="/" className="mb-5 flex items-center gap-2.5">
              <img src={quantivekIcon} alt="" className="h-10 w-auto" />
              <img src={quantivekWordWhite} alt="Quantivek" className="h-4 w-auto" />
            </a>
            <p className="text-white/60 max-w-sm mb-6">
              Software that helps businesses sell more, run smarter and grow — and the technical partner founders need to launch.
            </p>
            <address className="not-italic text-sm text-white/60 space-y-1 mb-6">
              <div>{COMPANY.address}</div>
              <div>
                <a href={COMPANY.phoneHref} className="hover:text-white">{COMPANY.phoneDisplay}</a>
                {" · WhatsApp "}
                <a href={whatsappLink("Hi Quantivek. I would like to discuss a project.")} target="_blank" rel="noopener noreferrer" className="hover:text-white">{COMPANY.whatsappDisplay}</a>
                {" · "}
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a>
              </div>
            </address>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-display font-semibold text-white mb-4">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-sun transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} {COMPANY.name} · RC {COMPANY.rcNumber}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/50">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
