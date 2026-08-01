import { GraduationCap } from "lucide-react";
import { education } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading eyebrow="Education" title="Academic background" />
        <div className="relative">
          <div className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-brand via-brand-2 to-transparent md:left-1/2" />
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.1}>
              <div
                className={`relative mb-8 flex flex-col gap-3 md:flex-row md:items-center ${
                  i % 2 === 0 ? "md:pr-1/2" : "md:flex-row-reverse md:pl-1/2"
                }`}
              >
                <div className="absolute left-4 top-4 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-to-br from-brand to-brand-2 ring-4 ring-background md:left-1/2" />
                <div
                  className={`glass ml-10 flex-1 rounded-2xl p-5 md:ml-0 ${
                    i % 2 === 0 ? "md:mr-[calc(50%+1.5rem)]" : "md:ml-[calc(50%+1.5rem)]"
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {e.year}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {e.degree}
                  </h3>
                  <p className="text-sm text-muted-foreground">{e.school}</p>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    {e.score}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
