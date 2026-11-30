import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import quantivekLogo from "@/assets/quantivek-logo.png";
import quantivekIcon from "@/assets/quantivek-icon.png";
import quantivekWordWhite from "@/assets/quantivek-word-white.png";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "For Founders", href: "#founders" },
  { name: "Packages", href: "/packages" },
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Navbar({ overDark = false }: { overDark?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // On pages that open with a dark hero, the bar is light-on-dark until scrolled.
  const dark = overDark && !isScrolled && !isOpen;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border shadow-sm"
          : dark
            ? "bg-transparent"
            : "bg-background/80 backdrop-blur-lg"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            {dark ? (
              <span className="flex items-center gap-2.5">
                <img src={quantivekIcon} alt="" className="h-9 w-auto" />
                <img src={quantivekWordWhite} alt="Quantivek" className="h-3.5 w-auto" />
              </span>
            ) : (
              <img src={quantivekLogo} alt="Quantivek Logo" className="h-10 w-auto" />
            )}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const className = dark
                ? "text-white/75 hover:text-white transition-colors font-medium"
                : "text-muted-foreground hover:text-foreground transition-colors font-medium";
              // Route paths need a Link; the rest are same-page hash anchors.
              return link.href.startsWith("/") ? (
                <Link key={link.name} to={link.href} className={className}>
                  {link.name}
                </Link>
              ) : (
                <a key={link.name} href={link.href} className={className}>
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <span className={dark ? "[&_button]:text-white [&_svg]:text-white [&_button:hover]:bg-white/10" : ""}>
              <ThemeToggle />
            </span>
            <Button asChild className={dark ? "rounded-full bg-sun hover:bg-sun/90 text-ink font-semibold px-6" : "rounded-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6"}>
              <a href="#contact">Book a Call</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className={`flex md:hidden items-center gap-2 ${dark ? "[&_button]:text-white [&_svg]:text-white [&_button:hover]:bg-white/10" : ""}`}>
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-full"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-background border-b border-border"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => {
                const className =
                  "text-foreground font-medium py-2 hover:text-accent transition-colors";
                return link.href.startsWith("/") ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={className}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={className}
                  >
                    {link.name}
                  </a>
                );
              })}
              <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold w-full mt-2">
                <a href="#contact" onClick={() => setIsOpen(false)}>
                  Book a Call
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
