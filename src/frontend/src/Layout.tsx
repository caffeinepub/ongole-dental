import { Button } from "@/components/ui/button";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function ToothIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C9 2 6 4 6 7c0 2 .5 3.5 1 5l1 5c.3 1.5 1 3 2 3s1.5-1.5 2-3c.5 1.5 1 3 2 3s1.7-1.5 2-3l1-5c.5-1.5 1-3 1-5 0-3-3-5-6-5z" />
    </svg>
  );
}

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      data-ocid="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card shadow-elevated border-b border-border"
          : "bg-card/95 backdrop-blur border-b border-border"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("#home")}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-subtle group-hover:shadow-elevated transition-smooth">
              <ToothIcon className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="leading-tight text-left">
              <div className="font-display font-bold text-primary text-sm md:text-base tracking-tight">
                Ongole Dental Care
              </div>
              <div className="text-muted-foreground text-[10px] md:text-xs tracking-wide">
                Dr. Suresh Kumar
              </div>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-smooth"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground">
              <Phone className="w-3.5 h-3.5" />
              <span>+91 885 892 0000</span>
            </span>
            <Button
              data-ocid="nav-book-cta"
              onClick={() => scrollTo("#contact")}
              className="hidden md:inline-flex bg-accent text-accent-foreground hover:bg-accent/90 shadow-elevated transition-smooth font-semibold"
              size="sm"
            >
              Book Appointment
            </Button>
            {/* Mobile hamburger */}
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-foreground/70 hover:text-primary transition-smooth"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-card border-t border-border shadow-elevated animate-fade-in">
          <div className="px-4 py-4 flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="py-2.5 text-sm font-medium text-foreground/70 hover:text-primary transition-smooth border-b border-border last:border-0"
              >
                {link.label}
              </a>
            ))}
            <Button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="mt-2 w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
            >
              Book Appointment
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-muted/40 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <ToothIcon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <div className="font-display font-bold text-primary">
                  Ongole Dental Care
                </div>
                <div className="text-xs text-muted-foreground">
                  Dr. Suresh Kumar
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Caring for your smile with expertise and a gentle touch — right
              here in Ongole.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4 text-sm uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-sm text-muted-foreground hover:text-accent transition-smooth"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4 text-sm uppercase tracking-widest">
              Contact Us
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>MG Road, Near Bus Stand</li>
              <li>Ongole, Andhra Pradesh 523001</li>
              <li>
                <a
                  href="tel:+918858920000"
                  className="hover:text-accent transition-smooth"
                >
                  +91 885 892 0000
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@ongoledentalcare.com"
                  className="hover:text-accent transition-smooth"
                >
                  info@ongoledentalcare.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} Ongole Dental Care. All rights reserved.</span>
          <span>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-smooth underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
    </div>
  );
}
