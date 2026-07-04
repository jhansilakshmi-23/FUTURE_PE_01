import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — PromptCraft" },
      { name: "description", content: "Developer portfolio contact — GitHub, LinkedIn and email." },
    ],
  }),
  component: ContactPage,
});

const links = [
  { icon: Github, label: "GitHub", value: "github.com/yourhandle", href: "https://github.com" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/yourhandle", href: "https://linkedin.com" },
  { icon: Mail, label: "Email", value: "hello@example.com", href: "mailto:hello@example.com" },
];

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's <span className="text-gradient">connect</span></>}
        subtitle="Interested in the prompt framework or need help with website copy for your local business? Reach out through any channel below."
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-primary-foreground">
                  <l.icon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
              <h3 className="mt-5 font-semibold">{l.label}</h3>
              <p className="mt-1 truncate text-sm text-muted-foreground">{l.value}</p>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-gradient-dark p-8 text-center text-primary-foreground shadow-soft">
          <h3 className="text-2xl font-bold">Developer Portfolio</h3>
          <p className="mt-2 text-sm text-primary-foreground/80">
            Prompt Engineering · Web Development · AI-Powered Copywriting
          </p>
        </div>
      </section>
    </>
  );
}
