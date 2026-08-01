import { achievements } from "@/lib/portfolio-data";
import { AnimatedCounter } from "./AnimatedCounter";
import { Reveal } from "./Reveal";

export function Achievements() {
  return (
    <section id="achievements" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="glass rounded-3xl p-8 md:p-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a, i) => (
              <Reveal key={a.label} delay={i * 0.08}>
                <div className="text-center">
                  <div className="text-4xl font-bold text-gradient sm:text-5xl">
                    <AnimatedCounter value={a.value} suffix={a.suffix} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{a.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
