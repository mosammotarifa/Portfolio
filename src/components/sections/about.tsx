import { Compass, Globe, Layers, Target } from "lucide-react";
import { profileData } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  const pillars = [
    {
      index: "01",
      icon: Layers,
      title: "Full-Stack Execution",
      detail:
        "End-to-end delivery from responsive Next.js interfaces to Express.js APIs and MongoDB schemas.",
    },
    {
      index: "02",
      icon: Target,
      title: "Internship & Career Focus",
      detail:
        "Seeking Junior Full-Stack & Web Developer roles to ship production features alongside strong engineering teams.",
    },
    {
      index: "03",
      icon: Compass,
      title: "Engineering Principles",
      detail:
        "Strict TypeScript, semantic HTML, accessible interactive states, and clean separation of data and UI.",
    },
  ];

  return (
    <section id="about" className="border-b border-border/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="01 / About Me"
            title="Building practical web products with clarity and care"
            description="A look at my background, development interests, and what drives my work as a Junior Full-Stack Developer."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
          <Reveal delay={0.05} className="h-full">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-lg shadow-black/5 backdrop-blur-xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
              />

              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-border/70 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    developer.bio.ts
                  </span>
                </div>

                <p className="text-base leading-relaxed text-foreground sm:text-lg">
                  {profileData.about.intro}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {profileData.about.journey}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {profileData.about.objectives}
                </p>
              </div>

              <div className="mt-7 grid gap-5 border-t border-border/70 pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Development Interests
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {profileData.about.interests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-lg border border-border bg-surface-muted/80 px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {profileData.languages && profileData.languages.length > 0 ? (
                  <div>
                    <h3 className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      <Globe className="h-3.5 w-3.5" />
                      <span>Languages</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {profileData.languages.map((language) => (
                        <span
                          key={language}
                          className="rounded-lg border border-border bg-surface-muted/80 px-2.5 py-1 text-xs font-medium text-foreground"
                        >
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={0.08 * (index + 1)}>
                  <div className="group relative flex h-full gap-4 overflow-hidden rounded-3xl border border-border bg-surface p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-accent-secondary/20 text-accent ring-1 ring-accent/25 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold text-accent">
                          {pillar.index}
                        </span>
                        <h3 className="text-base font-bold text-foreground">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
