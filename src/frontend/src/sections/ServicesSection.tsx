import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "motion/react";

interface Service {
  icon: string;
  title: string;
  description: string;
  detail: string;
  badge: string;
}

const SERVICES: Service[] = [
  {
    icon: "🦷",
    title: "Root Canal Treatment",
    description:
      "Save your natural tooth and relieve pain with our gentle, modern RCT procedure.",
    detail:
      "Using advanced rotary instruments and digital X-rays, we make root canal treatment quick, comfortable, and virtually painless.",
    badge: "Pain Relief",
  },
  {
    icon: "😁",
    title: "Orthodontics & Braces",
    description:
      "Straighten your teeth and boost your confidence with custom braces for all ages.",
    detail:
      "We offer metal braces, ceramic braces, and clear aligners — each tailored to fit your lifestyle and smile goals.",
    badge: "Straighter Smile",
  },
  {
    icon: "🔩",
    title: "Dental Implants",
    description:
      "Replace missing teeth with permanent, natural-looking implants that last a lifetime.",
    detail:
      "Titanium implants that look, feel, and function just like your real teeth — restoring your smile and chewing ability.",
    badge: "Permanent Fix",
  },
  {
    icon: "✨",
    title: "Teeth Whitening",
    description:
      "Brighten your smile by several shades with our safe, professional whitening treatment.",
    detail:
      "In-clinic whitening treatment delivers immediate results — leave our clinic with a noticeably brighter, more confident smile.",
    badge: "Confidence Boost",
  },
  {
    icon: "🛡️",
    title: "Preventive Care",
    description:
      "Regular check-ups and cleaning to keep your teeth healthy and catch problems early.",
    detail:
      "Routine cleanings, fluoride treatments, and thorough oral exams help prevent cavities and gum disease before they start.",
    badge: "Stay Healthy",
  },
  {
    icon: "👶",
    title: "Kids' Dentistry",
    description:
      "Friendly, gentle dental care designed to make children feel safe and comfortable.",
    detail:
      "We create a fun, stress-free experience for children — building healthy dental habits that last a lifetime.",
    badge: "Family Friendly",
  },
];

export function ServicesSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-3">
            What We Offer
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-primary tracking-tight mb-4">
            Comprehensive Dental Services
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            From routine check-ups to advanced restorative care — everything
            your family needs for a healthy, confident smile, all under one
            roof.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Card
                data-ocid={`service-card-${index}`}
                className="group bg-card border border-border shadow-subtle hover:shadow-elevated transition-smooth h-full"
              >
                <CardContent className="p-6 md:p-8 flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl group-hover:bg-accent/10 transition-smooth">
                      {service.icon}
                    </div>
                    <Badge className="bg-secondary text-secondary-foreground border-border text-xs font-medium">
                      {service.badge}
                    </Badge>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-primary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-foreground font-medium mb-2 leading-snug">
                      {service.description}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {service.detail}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground mb-4">
            Not sure which treatment is right for you?
          </p>
          <Button
            data-ocid="services-consult-cta"
            size="lg"
            onClick={() => scrollTo("#contact")}
            className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-elevated font-semibold transition-smooth"
          >
            Schedule a Free Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
