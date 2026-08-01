import { Briefcase, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { Reveal, SectionHeading } from "./Reveal";

const facts = [
  { icon: GraduationCap, label: "B.Tech ECE", value: "Techno International New Town" },
  { icon: Briefcase, label: "Focus", value: "MERN + DSA" },
  { icon: MapPin, label: "Based in", value: profile.location },
  { icon: Sparkles, label: "Open to", value: "Software Engineer roles" },
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="About" title="A quick introduction" />
        <div className="grid gap-8 md:grid-cols-[1.3fr,1fr] md:items-center">
          <Reveal>
            <div className="glass rounded-2xl p-6 md:p-8">
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                {profile.summary}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                I enjoy translating ideas into polished, production-ready
                interfaces — from designing REST APIs and securing them with JWT
                to building responsive UIs and shipping IoT hardware projects.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {facts.map((f) => (
                <div key={f.label} className="glass rounded-xl p-4">
                  <f.icon className="mb-3 h-5 w-5 text-primary" />
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {f.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {f.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
