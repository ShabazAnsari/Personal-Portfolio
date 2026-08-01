import { Award } from "lucide-react";
import { certifications } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./Reveal";

export function Certifications() {
  return (
    <section id="certifications" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Certifications" title="Continuous learning" />
        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.1}>
              <div className="glass group relative overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-brand/30 to-brand-2/30 blur-2xl transition-opacity group-hover:opacity-80" />
                <div className="relative">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-2 text-primary-foreground">
                    <Award className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {c.issuer} · {c.year}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {c.name}
                  </h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
