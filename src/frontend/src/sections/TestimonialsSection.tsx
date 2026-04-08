import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { motion } from "motion/react";

interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Priya Sharma",
    location: "Ongole",
    rating: 5,
    text: "I was terrified of getting a root canal — but Dr. Suresh Kumar made it completely painless! The whole team was so gentle and reassuring. I walked out smiling.",
    initials: "PS",
  },
  {
    name: "Ravi Teja",
    location: "Chirala",
    rating: 5,
    text: "My daughter got braces here and Dr. Kumar explained everything step by step. He's patient, kind, and genuinely cares about his patients. Highly recommend!",
    initials: "RT",
  },
  {
    name: "Anitha Reddy",
    location: "Ongole",
    rating: 5,
    text: "Got dental implants after years of struggling with a missing tooth. The result is amazing — looks and feels completely natural. Thank you, Dr. Kumar!",
    initials: "AR",
  },
  {
    name: "Sunil Babu",
    location: "Narasaraopet",
    rating: 5,
    text: "The clinic is spotless, the staff is warm, and the doctor is genuinely skilled. Teeth whitening results were beyond what I expected. Will keep coming back!",
    initials: "SB",
  },
];

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"] as const;

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_KEYS.slice(0, rating).map((key) => (
        <Star key={key} className="w-3.5 h-3.5 fill-accent text-accent" />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-3">
            Patient Stories
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-primary tracking-tight mb-4">
            Smiles We've Transformed
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Real experiences from real patients in and around Ongole.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <Card className="bg-card border border-border shadow-subtle hover:shadow-elevated transition-smooth h-full">
                <CardContent className="p-6 md:p-8 flex flex-col gap-4">
                  <StarRow rating={t.rating} />
                  <p className="text-foreground/80 text-sm leading-relaxed flex-1">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-2 border-t border-border">
                    <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-primary-foreground">
                        {t.initials}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        {t.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {t.location}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
