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
  <section
    id="about"
    className="border-b border-border/70 py-12 sm:py-16 md:py-20 lg:py-24"
  >
    <div className="mx-auto max-w-6xl space-y-6 px-4 sm:space-y-8 sm:px-6 lg:space-y-12 lg:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="01 / About Me"
          title="Building practical web products with clarity and care"
          description="A look at my background, development interests, and what drives my work as a Junior Full-Stack Developer."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-8">
        {/* About Card */}
        <Reveal delay={0.05} className="h-full min-w-0">
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-4 shadow-lg shadow-black/5 backdrop-blur-xl sm:rounded-3xl sm:p-6 lg:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-40 w-40 rounded-full bg-accent/10 blur-3xl sm:h-56 sm:w-56"
            />

            <div className="relative space-y-4 sm:space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3 sm:pb-4">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="h-2 w-2 rounded-full bg-rose-400/80 sm:h-2.5 sm:w-2.5" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/80 sm:h-2.5 sm:w-2.5" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/80 sm:h-2.5 sm:w-2.5" />
                </div>

                <span className="font-mono text-[10px] text-muted-foreground sm:text-xs">
                  developer.bio.ts
                </span>
              </div>

              <p className="text-sm leading-relaxed text-foreground sm:text-base lg:text-lg">
                {profileData.about.intro}
              </p>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {profileData.about.journey}
              </p>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {profileData.about.objectives}
              </p>
            </div>

            <div className="relative mt-6 grid grid-cols-1 gap-4 border-t border-border/70 pt-5 sm:mt-7 sm:gap-5 sm:pt-6 md:grid-cols-2">
              <div className="min-w-0">
                <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Development Interests
                </h3>

                <div className="flex flex-wrap gap-2">
                  {profileData.about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-border bg-surface-muted/80 px-2 py-1 text-xs font-medium text-foreground sm:px-2.5"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {profileData.languages && profileData.languages.length > 0 && (
                <div className="min-w-0">
                  <h3 className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    <Globe className="h-3.5 w-3.5" />
                    <span>Languages</span>
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {profileData.languages.map((language) => (
                      <span
                        key={language}
                        className="rounded-lg border border-border bg-surface-muted/80 px-2 py-1 text-xs font-medium text-foreground sm:px-2.5"
                      >
                        {language}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Pillar Cards */}
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:gap-4">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <Reveal
                key={pillar.title}
                delay={0.08 * (index + 1)}
                className="min-w-0"
              >
                <div className="group relative flex h-full items-start gap-3 overflow-hidden rounded-2xl border border-border bg-surface p-4 backdrop-blur-xl transition-all duration-300 hover:border-accent/50 sm:gap-4 sm:rounded-3xl sm:p-6 lg:hover:-translate-y-0.5 lg:hover:shadow-lg lg:hover:shadow-accent/5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-secondary/20 text-accent ring-1 ring-accent/25 transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 sm:rounded-2xl">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-accent">
                        {pillar.index}
                      </span>

                      <h3 className="text-sm font-bold text-foreground sm:text-base">
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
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
