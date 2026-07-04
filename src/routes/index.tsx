import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Home as HomeIcon,
  Wrench,
  MousePointerClick,
  Palette,
  Repeat,
  Briefcase,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const features = [
  { icon: HomeIcon, title: "Homepage Copy", desc: "Hero headlines, subheadlines, and intros that convert." },
  { icon: Wrench, title: "Services Copy", desc: "Structured service descriptions with clear benefits." },
  { icon: MousePointerClick, title: "CTA Generator", desc: "Booking, trust, emergency and call-to-action copy." },
  { icon: Palette, title: "Tone Adaptation", desc: "Rewrite in professional, friendly, confident or modern voices." },
  { icon: Repeat, title: "Reusable Prompts", desc: "A framework that adapts to any local business vertical." },
  { icon: Briefcase, title: "Portfolio Ready", desc: "Real client example: Sri Sai Dental Clinic, Karimnagar." },
];

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
        <div className="absolute inset-0 bg-gradient-hero" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mx-auto max-w-4xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Prompt Engineering Portfolio Project
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              AI Website Copy Generator
              <br />
              for <span className="text-gradient">Local Businesses</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Design reusable AI prompts that generate professional, conversion-focused
              website copy for real businesses.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/framework"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-brand px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
              >
                View Prompt Framework
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/output"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-medium text-foreground shadow-soft transition-colors hover:border-primary hover:text-primary"
              >
                Generated Output
              </Link>
            </div>
          </motion.div>

          {/* Live case badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mx-auto mt-16 max-w-3xl rounded-2xl border border-border bg-card/80 p-4 shadow-soft backdrop-blur sm:p-6"
          >
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                  <span className="text-xs font-bold">SS</span>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">Sri Sai Dental Clinic</p>
                  <p className="truncate text-xs text-muted-foreground">Karimnagar, Telangana — Live Example</p>
                </div>
              </div>
              <Link
                to="/output"
                className="shrink-0 rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:border-primary hover:text-primary"
              >
                See output →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Everything the framework generates</h2>
          <p className="mt-3 text-muted-foreground">
            Six reusable prompt modules that cover an entire local-business website.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-dark p-8 text-primary-foreground sm:p-12">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/30 blur-3xl" aria-hidden />
          <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h3 className="text-2xl font-bold sm:text-3xl">See the framework in action</h3>
              <p className="mt-2 max-w-xl text-sm text-primary-foreground/80">
                Explore the prompt logic diagram and the fully generated website copy for
                Sri Sai Dental Clinic.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/logic" className="rounded-lg bg-background/10 px-4 py-2.5 text-sm font-medium ring-1 ring-inset ring-background/20 backdrop-blur hover:bg-background/20">
                Prompt Logic
              </Link>
              <Link to="/output" className="rounded-lg bg-background px-4 py-2.5 text-sm font-medium text-foreground hover:bg-background/90">
                View Output
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
