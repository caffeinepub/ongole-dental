import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, Clock, GraduationCap, Heart } from "lucide-react";
import { motion } from "motion/react";

const CREDENTIALS = [
  { icon: GraduationCap, text: "BDS, MDS — Prosthodontics" },
  { icon: Award, text: "10+ Years Clinical Experience" },
  { icon: Clock, text: "Mon–Sat, 9 AM – 8 PM" },
  { icon: Heart, text: "500+ Satisfied Patients" },
];

export function AboutSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-20 md:py-28 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src="/assets/generated/doctor-portrait.dim_600x700.jpg"
                alt="Dr. Suresh Kumar — Lead Dentist at Ongole Dental Care"
                className="w-full h-full object-cover object-top max-h-[520px]"
              />
              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 bg-card/95 backdrop-blur rounded-xl px-5 py-3 shadow-elevated border border-border">
                <div className="font-display font-bold text-primary text-base">
                  Dr. Suresh Kumar
                </div>
                <div className="text-xs text-muted-foreground">
                  MDS — Prosthodontics & Implantology
                </div>
              </div>
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-accent/15 -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-xl bg-primary/10 -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-3">
              Meet Your Dentist
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-primary tracking-tight mb-5">
              Dedicated to Your Oral Health &amp; Comfort
            </h2>
            <p className="text-foreground/80 text-base leading-relaxed mb-4">
              With over a decade of experience, Dr. Suresh Kumar brings warmth,
              precision, and modern techniques to every patient. His approach is
              simple: understand each patient's unique needs, explain every step
              clearly, and deliver results that make you smile.
            </p>
            <p className="text-foreground/70 text-base leading-relaxed mb-8">
              Dr. Kumar completed his MDS in Prosthodontics and has since built
              one of Ongole's most trusted dental practices — a place where
              patients feel genuinely cared for, not just treated.
            </p>

            {/* Credentials grid */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {CREDENTIALS.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 bg-card rounded-lg px-4 py-3 shadow-subtle border border-border"
                >
                  <Icon className="w-4 h-4 text-accent flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">
                    {text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                data-ocid="about-book-cta"
                size="lg"
                onClick={() => scrollTo("#contact")}
                className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-elevated font-semibold transition-smooth"
              >
                Book an Appointment
              </Button>
              <Badge className="self-start sm:self-center bg-muted text-muted-foreground border-border text-sm px-4 py-2 rounded-full font-medium">
                Accepting New Patients
              </Badge>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
