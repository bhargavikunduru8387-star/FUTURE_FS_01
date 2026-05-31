import { Github, Linkedin, Mail, Code, Sparkles } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border/60 mt-10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <div>
            <a href="#home" className="inline-flex items-center gap-2 font-display font-bold text-lg">
              <span className="grid place-items-center w-8 h-8 rounded-lg gradient-bg shadow-glow">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </span>
              <span className="gradient-text">Bhargavi Kunduru</span>
            </a>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">
              Building intelligent products with AI and software engineering.
            </p>
          </div>

          <nav>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Navigate</p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-muted-foreground hover:text-foreground transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Connect</p>
            <div className="flex gap-2">
              {[
                { href: "https://github.com/", icon: Github, label: "GitHub" },
                { href: "https://linkedin.com/", icon: Linkedin, label: "LinkedIn" },
                { href: "https://leetcode.com/", icon: Code, label: "LeetCode" },
                { href: "mailto:bhargavi.kunduru@example.com", icon: Mail, label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl glass grid place-items-center hover:shadow-glow transition-all"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/60 flex flex-col sm:flex-row gap-3 justify-between items-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Bhargavi Kunduru. All rights reserved.</p>
          <p>Built with React, TypeScript, Tailwind & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
