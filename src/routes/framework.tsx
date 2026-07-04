import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Copy, Check, FileCode2, Home, Wrench, MousePointerClick, Palette } from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/framework")({
  head: () => ({
    meta: [
      { title: "Prompt Framework — PromptCraft" },
      { name: "description", content: "Four reusable prompt templates: homepage, services, CTAs and tone adaptation." },
    ],
  }),
  component: FrameworkPage,
});

const prompts = [
  {
    icon: Home,
    number: "01",
    title: "Homepage Copy Generator",
    description: "Generates hero headline, subheadline, intro, why-choose-us and CTAs.",
    code: `You are an expert website copywriter.

Generate professional homepage copy for a local business.

Business Name:
Sri Sai Dental Clinic

Location:
Karimnagar

Business Type:
Dental Clinic

Target Audience:
Families and working professionals

Tone:
Professional, trustworthy and friendly.

Generate:
• Hero Headline
• Subheadline
• Introduction
• Why Choose Us
• Primary CTA
• Secondary CTA`,
  },
  {
    icon: Wrench,
    number: "02",
    title: "Services Page Generator",
    description: "Produces structured service descriptions with benefits and CTAs.",
    code: `You are an expert website copywriter.

Generate a services page section for a local business.

Business: Sri Sai Dental Clinic
Location: Karimnagar
Tone: Professional, friendly, patient-focused.

For each service, generate:
• Service Name
• Service Description
• Key Benefits
• Why Choose This Service
• Suitable Customer
• Professional CTA`,
  },
  {
    icon: MousePointerClick,
    number: "03",
    title: "CTA Generator",
    description: "Creates high-converting call-to-action variants for every context.",
    code: `You are a conversion copywriter.

Business: Sri Sai Dental Clinic
Location: Karimnagar
Audience: Families, professionals, seniors.

Generate:
• Booking CTA
• Trust CTA
• Emergency CTA
• Location CTA
• Call Button Text
• Appointment Button Text`,
  },
  {
    icon: Palette,
    number: "04",
    title: "Tone Adaptation Prompt",
    description: "Rewrites the same copy across five distinct brand voices.",
    code: `You are a brand voice specialist.

Take the following website copy and rewrite it in these tones:

1. Professional
2. Friendly
3. Confident
4. Simple
5. Modern

Maintain the same core message and CTAs. Keep the length similar.`,
  },
];

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-secondary text-secondary-foreground">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-white/10 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2 text-xs text-primary-foreground/70">
          <FileCode2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate font-mono">prompt.md</span>
        </div>
        <button
          onClick={onCopy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-primary-foreground transition-colors hover:bg-white/20"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function FrameworkPage() {
  return (
    <>
      <PageHero
        eyebrow="Prompt Framework"
        title={<>Four reusable <span className="text-gradient">prompt templates</span></>}
        subtitle="A modular system for generating an entire local-business website — swap the business name and tone to reuse across verticals."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          {prompts.map((p, i) => (
            <motion.article
              key={p.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <p.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs text-muted-foreground">Prompt {p.number}</p>
                  <h2 className="mt-1 text-xl font-bold">{p.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                </div>
              </div>
              <div className="mt-5">
                <CodeBlock code={p.code} />
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
