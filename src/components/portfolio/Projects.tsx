import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Full-stack apps, personal experiments, and embedded systems I've built end-to-end."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <div className="relative h-40 overflow-hidden bg-gradient-to-br from-brand/20 to-brand-2/20">
                  <div className="absolute inset-0 grid place-items-center text-5xl font-bold text-foreground/10">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="absolute bottom-3 left-4 text-lg font-semibold text-foreground">
                    {p.title}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-muted-foreground">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-accent/40 px-2.5 py-0.5 text-xs text-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-2 pt-0">
                    <Button asChild size="sm" variant="outline" className="flex-1">
                      <a
                        href={p.github || "#"}
                        target={p.github ? "_blank" : undefined}
                        rel="noreferrer"
                        aria-label={`${p.title} source code`}
                      >
                        <Github className="mr-1.5 h-3.5 w-3.5" /> Code
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-brand to-brand-2 text-primary-foreground hover:opacity-90"
                    >
                      <a
                        href={p.demo || "#"}
                        target={p.demo ? "_blank" : undefined}
                        rel="noreferrer"
                        aria-label={`${p.title} live demo`}
                      >
                        <ExternalLink className="mr-1.5 h-3.5 w-3.5" /> Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
