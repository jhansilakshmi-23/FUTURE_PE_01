import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { BookOpen, Folder, FileText, Target, Wrench, Sparkles, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/readme")({
  head: () => ({
    meta: [
      { title: "README — PromptCraft" },
      { name: "description", content: "Project README: objective, tools, features, folder structure and outcomes." },
    ],
  }),
  component: ReadmePage,
});

const tools = ["ChatGPT", "Lovable AI", "GitHub"];
const features = [
  "Reusable prompts",
  "Homepage generation",
  "Services generation",
  "CTA generation",
  "Tone adaptation",
  "Real business example",
  "Portfolio-ready project",
];
const tree = [
  { path: "/prompts", desc: "Reusable prompt templates (.md)" },
  { path: "/outputs", desc: "Generated copy per business" },
  { path: "/screenshots", desc: "Visual references and previews" },
  { path: "README.md", desc: "Project documentation" },
];

function Section({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <div className="mb-4 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </span>
        <h2 className="font-display text-lg font-bold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function ReadmePage() {
  return (
    <>
      <PageHero
        eyebrow="README"
        title={<><span className="text-gradient">Project</span> Documentation</>}
        subtitle="A concise overview of the objective, tools, features and expected outcomes."
      />

      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid gap-5"
        >
          <Section icon={BookOpen} title="Project Title">
            <p className="text-xl font-semibold">AI Website Copy Generator for Local Businesses</p>
          </Section>

          <Section icon={Sparkles} title="Business Chosen">
            <div className="flex flex-col gap-1">
              <p className="text-lg font-semibold">Sri Sai Dental Clinic</p>
              <p className="text-sm text-muted-foreground">Karimnagar, Telangana, India</p>
            </div>
          </Section>

          <Section icon={Target} title="Objective">
            <p className="text-sm leading-relaxed text-muted-foreground">
              To build reusable Prompt Engineering templates that generate professional
              website copy for local businesses — adaptable to any vertical by swapping
              business name, audience and tone.
            </p>
          </Section>

          <Section icon={Wrench} title="Tools Used">
            <div className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <span key={t} className="rounded-full border border-border bg-surface px-3 py-1 text-sm font-medium">
                  {t}
                </span>
              ))}
            </div>
          </Section>

          <Section icon={CheckCircle2} title="Features">
            <ul className="grid gap-2 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </Section>

          <Section icon={Folder} title="Folder Structure">
            <div className="overflow-hidden rounded-xl border border-border bg-secondary text-secondary-foreground">
              <pre className="overflow-x-auto p-4 font-mono text-sm">
{tree.map((n) => `${n.path.padEnd(18)} # ${n.desc}`).join("\n")}
              </pre>
            </div>
          </Section>

          <Section icon={FileText} title="Expected Outcome">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Generate high-quality website copy that can be published on real business
              websites — reducing time-to-launch for local business web projects from
              days to minutes while maintaining brand consistency.
            </p>
          </Section>
        </motion.div>
      </div>
    </>
  );
}
