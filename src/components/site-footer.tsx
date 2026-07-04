import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Sparkles } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </span>
            <span className="font-display font-bold">PromptCraft</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            A reusable Prompt Engineering framework for generating conversion-focused
            website copy for local businesses.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/framework" className="hover:text-foreground">Prompt Framework</Link></li>
            <li><Link to="/output" className="hover:text-foreground">Generated Copy</Link></li>
            <li><Link to="/logic" className="hover:text-foreground">Prompt Logic</Link></li>
            <li><Link to="/readme" className="hover:text-foreground">README</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Connect</h4>
          <div className="mt-3 flex gap-2">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary" aria-label="GitHub">
              <Github className="h-4 w-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary" aria-label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="mailto:hello@example.com" className="grid h-10 w-10 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary" aria-label="Email">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} PromptCraft — Prompt Engineering Portfolio Project
      </div>
    </footer>
  );
}
