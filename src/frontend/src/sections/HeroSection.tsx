import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { motion } from "motion/react";

const TRUST_ITEMS = [
  "10+ Years of Experience",
  "500+ Happy Patients",
  "Gentle, Painless Care",
];

export function HeroSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden"
    >
      {/* Hero image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-dental-clinic.dim_1200x600.jpg"
          alt="Ongole Dental Care clinic"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-6 bg-accent/20 text-accent-foreground border-accent/40 text-xs font-semibold tracking-widest uppercase">
              Welcome to Ongole Dental Care
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-display font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight text-primary-foreground leading-[1.1] mb-6"
          >
            Your Smile, <span className="text-accent">Our Priority.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-primary-foreground/85 text-lg md:text-xl leading-relaxed mb-8"
          >
            Experience warm, patient-focused dental care in a calm and welcoming
            environment — serving the Ongole community with expertise and a
            gentle touch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 mb-10"
          >
            <Button
              data-ocid="hero-book-cta"
              size="lg"
              onClick={() => scrollTo("#contact")}
              className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-elevated font-semibold text-base transition-smooth"
            >
              Book a Free Consultation
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollTo("#services")}
              className="border-primary-foreground/40 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20 font-semibold text-base transition-smooth"
            >
              Explore Services
            </Button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-6"
          >
            {TRUST_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-primary-foreground/80"
              >
                <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.button
        type="button"
        onClick={() => scrollTo("#services")}
        aria-label="Scroll to services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-primary-foreground/60 hover:text-accent transition-smooth"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.button>
    </section>
  );
}
