import {
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const categoryIcons: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  other: Cpu,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Technical Skills"
            title="Tools and technologies I build with"
            description="Organized across frontend interfaces, backend APIs, database modeling, and developer tooling."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.id] ?? Cpu;
            return (
              <Reveal key={category.id} delay={0.05 * index}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {category.description}
                    </p>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-border/70">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-border bg-surface-muted px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
