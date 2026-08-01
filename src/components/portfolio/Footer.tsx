import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

const nav = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-sm font-semibold text-foreground">{profile.name}</p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} · Built with React & Tailwind
          </p>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {[
            { icon: Github, href: profile.socials.github, label: "GitHub" },
            { icon: Linkedin, href: profile.socials.linkedin, label: "LinkedIn" },
            { icon: Code2, href: profile.socials.leetcode, label: "LeetCode" },
            { icon: Mail, href: profile.socials.email, label: "Email" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="glass grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:text-foreground"
            >
              <s.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
