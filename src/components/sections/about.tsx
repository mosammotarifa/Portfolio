import { Compass, Layers, Target } from "lucide-react";
import { profileData } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  const pillars = [
    {
      icon: Layers,
      title: "Full-Stack Execution",
      detail:
        "End-to-end delivery from responsive Next.js interfaces to Express.js APIs and MongoDB models.",
    },
    {
      icon: Target,
      title: "Career Focus",
      detail:
        "Pursuing Junior Full-Stack & Web Developer internship opportunities to build impactful software.",
    },
    {
      icon: Compass,
      title: "Engineering Principles",
      detail:
        "Strict TypeScript, semantic HTML, accessible UI states, and clean separation of data and views.",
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

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <Reveal delay={0.05}>
            <div className="space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <p className="text-base leading-relaxed text-foreground sm:text-lg">
                {profileData.about.intro}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {profileData.about.journey}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {profileData.about.objectives}
              </p>

              <div className="border-t border-border pt-5">
                <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Development Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profileData.about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-foreground"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {profileData.languages && profileData.languages.length > 0 ? (
                <div className="border-t border-border pt-5">
                  <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {profileData.languages.map((language) => (
                      <span
                        key={language}
                        className="rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-foreground"
                      >
                        {language}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </Reveal>

          <div className="grid gap-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={0.08 * (index + 1)}>
                  <div className="flex gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-foreground">
                        {pillar.title}
                      </h3>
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
