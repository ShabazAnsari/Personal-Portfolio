import { ArrowUpRight, Github, Linkedin, Code2 } from "lucide-react";
import { codingProfiles } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./Reveal";

const iconMap: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code2,
};

export function Profiles() {
  return (
    <section id="profiles" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Find me online" title="Coding profiles" />
        <div className="grid gap-5 md:grid-cols-3">
          {codingProfiles.map((p, i) => {
            const Icon = iconMap[p.name] ?? Github;
            return (
              <Reveal key={p.name} delay={i * 0.08}>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="glass group flex items-center justify-between rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-2 text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-foreground">
                        {p.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        @{p.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
