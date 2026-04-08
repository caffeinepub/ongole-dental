import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Address",
    value: "MG Road, Near Bus Stand, Ongole, Andhra Pradesh 523001",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 885 892 0000",
    href: "tel:+918858920000",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@ongoledentalcare.com",
    href: "mailto:info@ongoledentalcare.com",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon – Sat: 9:00 AM – 8:00 PM",
  },
];

export function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    setSubmitted(true);
    toast.success(
      "Your appointment request was received! We'll call you shortly.",
    );
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-3">
            Get in Touch
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-primary tracking-tight mb-4">
            Ready for a Healthier Smile?
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Book a free consultation today — our team will reach out to confirm
            your appointment within a few hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-5 mb-8">
              {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 bg-card rounded-xl p-4 shadow-subtle border border-border"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">
                      {label}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-medium text-foreground hover:text-accent transition-smooth"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-foreground">
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden border border-border shadow-subtle bg-muted h-48 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-accent" />
                <p className="text-sm font-medium">MG Road, Near Bus Stand</p>
                <p className="text-xs">Ongole, Andhra Pradesh 523001</p>
              </div>
            </div>
          </motion.div>

          {/* Appointment form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-card rounded-2xl shadow-elevated border border-border p-6 md:p-8">
              {submitted ? (
                <div
                  data-ocid="contact-success"
                  className="flex flex-col items-center text-center py-8 gap-4"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary">
                    Thank You, {form.name}!
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                    Your appointment request has been received. Dr. Suresh
                    Kumar's team will call you at{" "}
                    <span className="font-semibold text-foreground">
                      {form.phone}
                    </span>{" "}
                    to confirm your slot.
                  </p>
                  <Badge className="bg-accent/10 text-accent border-accent/30 font-medium">
                    We'll be in touch shortly
                  </Badge>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <h3 className="font-display font-bold text-xl text-primary mb-1">
                      Book a Free Consultation
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Fill in your details — we'll confirm your appointment by
                      phone.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="name" className="text-sm font-semibold">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      data-ocid="contact-name"
                      id="name"
                      name="name"
                      placeholder="e.g. Priya Sharma"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="phone" className="text-sm font-semibold">
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      data-ocid="contact-phone"
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 99999 00000"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="message" className="text-sm font-semibold">
                      Message / Treatment Needed
                    </Label>
                    <Textarea
                      data-ocid="contact-message"
                      id="message"
                      name="message"
                      placeholder="Briefly describe what you'd like help with (e.g. tooth pain, braces, whitening)..."
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                    />
                  </div>

                  <Button
                    data-ocid="contact-submit"
                    type="submit"
                    size="lg"
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-elevated font-semibold text-base transition-smooth mt-1"
                  >
                    Request Appointment
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Free consultation · No obligation · We'll call you to
                    confirm
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
