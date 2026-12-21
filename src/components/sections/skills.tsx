import { Cpu, Database, Layout, Server, Wrench } from "lucide-react";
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

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.id] ?? Cpu;
            const isWide = category.id === "frontend";

            return (
              <Reveal
                key={category.id}
                delay={0.05 * index}
                className={isWide ? "md:col-span-2" : undefined}
              >
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/5 blur-2xl transition-opacity duration-300 group-hover:bg-accent/15"
                  />

                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-secondary/20 text-accent ring-1 ring-accent/25">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-lg font-bold text-foreground">
                          {category.title}
                        </h3>
                      </div>

                      <span className="rounded-full border border-border bg-surface-muted/80 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                        {String(category.skills.length).padStart(2, "0")} items
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {category.description}
                    </p>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2 border-t border-border/70 pt-5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted/75 px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors group-hover:border-accent/30"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                        <span>{skill}</span>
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
