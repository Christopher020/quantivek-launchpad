import { Github, Linkedin, Twitter } from "lucide-react";
import quantivekLogo from "@/assets/quantivek-logo.png";
import { COMPANY } from "@/lib/company";
import { whatsappLink } from "@/lib/packages";

const footerLinks = [
  {
    title: "Company",
    links: [
      { name: "About", href: "#about" },
      { name: "Services", href: "#services" },
      { name: "For Founders", href: "#founders" },
      { name: "VndlyStack", href: "#product" },
      { name: "Packages", href: "/packages" },
      { name: "Work", href: "#work" },
      { name: "Contact", href: "#contact" },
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
    <footer className="bg-secondary/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <img 
                src={quantivekLogo} 
                alt="Quantivek Logo" 
                className="h-10 w-auto"
              />
            </a>
            <p className="text-muted-foreground max-w-sm mb-6">
              Software that helps businesses sell more, run smarter and grow — and the technical partner founders need to launch.
            </p>
            <address className="not-italic text-sm text-muted-foreground space-y-1 mb-6">
              <div>{COMPANY.address}</div>
              <div>
                <a href={COMPANY.phoneHref} className="hover:text-foreground">{COMPANY.phoneDisplay}</a>
                {" · WhatsApp "}
                <a href={whatsappLink("Hi Quantivek. I would like to discuss a project.")} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">{COMPANY.whatsappDisplay}</a>
                {" · "}
                <a href={`mailto:${COMPANY.email}`} className="hover:text-foreground">{COMPANY.email}</a>
              </div>
            </address>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/10 transition-colors"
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
              <h4 className="font-display font-semibold text-foreground mb-4">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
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
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {COMPANY.name} · RC {COMPANY.rcNumber}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
