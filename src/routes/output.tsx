import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Calendar,
  Phone,
  Sparkles,
  Stethoscope,
  Activity,
  Smile,
  Shield,
  Star,
  ShieldCheck,
  Users,
  Clock,
  HeartHandshake,
  BadgeIndianRupee,
  Award,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/output")({
  head: () => ({
    meta: [
      { title: "Generated Website Copy — PromptCraft" },
      { name: "description", content: "Realistic AI-generated website copy for Sri Sai Dental Clinic, Karimnagar." },
    ],
  }),
  component: OutputPage,
});

const services = [
  { icon: Activity, name: "Dental Cleaning", desc: "Professional teeth cleaning that removes plaque and keeps your smile healthy." },
  { icon: Stethoscope, name: "Root Canal Treatment", desc: "Pain-free root canal procedures using advanced equipment." },
  { icon: Smile, name: "Dental Implants", desc: "Permanent tooth replacement with natural appearance and long-lasting results." },
  { icon: Sparkles, name: "Braces & Aligners", desc: "Modern orthodontic treatments for perfectly aligned teeth." },
  { icon: Star, name: "Cosmetic Dentistry", desc: "Smile makeovers including whitening, veneers and aesthetic treatments." },
  { icon: Shield, name: "Emergency Dental Care", desc: "Immediate treatment for dental pain and emergencies." },
];

const reasons = [
  { icon: Award, label: "Experienced Dentists" },
  { icon: Activity, label: "Modern Equipment" },
  { icon: BadgeIndianRupee, label: "Affordable Pricing" },
  { icon: HeartHandshake, label: "Comfortable Environment" },
  { icon: Users, label: "Personalized Care" },
  { icon: ShieldCheck, label: "High Patient Satisfaction" },
];

function OutputPage() {
  return (
    <>
      <PageHero
        eyebrow="Generated Output"
        title={<>Sri Sai Dental Clinic — <span className="text-gradient">website copy</span></>}
        subtitle="A complete, publishable copy set produced by the prompt framework. Karimnagar, Telangana."
      />

      {/* Mock website preview */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
            <div className="ml-3 hidden truncate rounded-md border border-border bg-background px-3 py-1 text-xs text-muted-foreground sm:block">
              srisai-dental.in
            </div>
          </div>

          {/* Hero */}
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-hero" aria-hidden />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative px-6 py-16 text-center sm:px-10 sm:py-24"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
                <Stethoscope className="h-3.5 w-3.5 text-primary" />
                Sri Sai Dental Clinic · Karimnagar
              </span>
              <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Healthy Smiles <span className="text-gradient">Begin Here</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
                Professional dental care with modern technology and compassionate treatment
                for every member of your family.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button className="inline-flex items-center gap-2 rounded-lg bg-gradient-brand px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow">
                  <Calendar className="h-4 w-4" /> Book Appointment
                </button>
                <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-medium hover:border-primary hover:text-primary">
                  <Phone className="h-4 w-4" /> Call Now
                </button>
              </div>
            </motion.div>
          </div>

          {/* Intro */}
          <div className="border-t border-border px-6 py-14 sm:px-10">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Introduction</p>
              <p className="mt-4 text-lg leading-relaxed text-foreground sm:text-xl">
                At Sri Sai Dental Clinic, we provide comprehensive dental care using advanced
                technology and experienced professionals. From preventive treatments to
                cosmetic dentistry, our mission is to help every patient smile with confidence.
              </p>
            </div>
          </div>

          {/* Services */}
          <div className="border-t border-border bg-surface px-6 py-16 sm:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Services</p>
              <h3 className="mt-3 text-3xl font-bold sm:text-4xl">Complete dental care under one roof</h3>
            </div>
            <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-primary">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-semibold">{s.name}</h4>
                  <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Why choose us */}
          <div className="border-t border-border px-6 py-16 sm:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">Why Choose Us</p>
              <h3 className="mt-3 text-3xl font-bold sm:text-4xl">Care you can trust, results you can see</h3>
            </div>
            <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((r) => (
                <div key={r.label} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <r.icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium">{r.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="relative overflow-hidden bg-gradient-dark px-6 py-16 text-center text-primary-foreground sm:px-10">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h3 className="text-3xl font-bold sm:text-4xl">Ready to achieve a healthier smile?</h3>
              <p className="mt-3 text-primary-foreground/80">
                Book your appointment today and experience professional dental care you can trust.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button className="inline-flex items-center gap-2 rounded-lg bg-background px-5 py-3 text-sm font-medium text-foreground hover:bg-background/90">
                  <Calendar className="h-4 w-4" /> Book Appointment
                </button>
                <button className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-5 py-3 text-sm font-medium ring-1 ring-inset ring-white/20 backdrop-blur hover:bg-white/20">
                  <Phone className="h-4 w-4" /> Call Clinic
                </button>
              </div>
              <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-primary-foreground/70">
                <Clock className="h-3.5 w-3.5" /> Open Mon–Sat · 9:30 AM to 8:30 PM
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
