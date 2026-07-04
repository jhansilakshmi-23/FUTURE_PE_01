import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Building2, FileCode2, Cpu, FileText, Globe, ArrowDown } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/logic")({
  head: () => ({
    meta: [
      { title: "Prompt Logic — PromptCraft" },
      { name: "description", content: "Flow diagram showing how business information becomes publishable website copy." },
    ],
  }),
  component: LogicPage,
});

const steps = [
  {
    icon: Building2,
    title: "Business Information",
    desc: "Collect brand identity, location, audience, services and tone requirements.",
    tag: "Input",
  },
  {
    icon: FileCode2,
    title: "Structured Prompt",
    desc: "Assemble a reusable template with variables for business, audience and tone.",
    tag: "Template",
  },
  {
    icon: Cpu,
    title: "AI Processing",
    desc: "The LLM interprets the structured prompt and generates aligned copy variants.",
    tag: "Generation",
  },
  {
    icon: FileText,
    title: "Generated Website Copy",
    desc: "Headlines, service blocks, CTAs and tone variations are returned as structured text.",
    tag: "Draft",
  },
  {
    icon: Globe,
    title: "Website-Ready Content",
    desc: "Copy is reviewed, polished and shipped to the live website of the business.",
    tag: "Publish",
  },
];

function LogicPage() {
  return (
    <>
      <PageHero
        eyebrow="Prompt Logic"
        title={<>From <span className="text-gradient">business input</span> to published website</>}
        subtitle="A five-step pipeline that turns structured business context into conversion-ready copy."
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-stretch gap-4">
          {steps.map((s, i) => (
            <div key={s.title} className="flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="w-full rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:border-primary/40 hover:shadow-glow sm:p-6"
              >
                <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Step 0{i + 1}
                      </span>
                      <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-medium text-primary">
                        {s.tag}
                      </span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
              </motion.div>

              {i < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0.5 }}
                  whileInView={{ opacity: 1, scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 + 0.15, duration: 0.3 }}
                  className="my-1 flex flex-col items-center"
                  aria-hidden
                >
                  <div className="h-6 w-px bg-gradient-to-b from-primary/60 to-accent/60" />
                  <ArrowDown className="h-4 w-4 text-primary" />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
