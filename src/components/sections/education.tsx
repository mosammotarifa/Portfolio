"use client";

import { useState } from "react";
import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { profileData } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

type ViewTab = "all" | "education" | "experience";

export function EducationSection() {
  const [activeTab, setActiveTab] = useState<ViewTab>("all");

  const showEducation = activeTab === "all" || activeTab === "education";
  const showExperience =
    (activeTab === "all" || activeTab === "experience") &&
    profileData.experience.length > 0;

 
return (
  <section
    id="education"
    className="overflow-hidden border-b border-border/70 py-14 sm:py-20 lg:py-24"
  >
    <div className="mx-auto max-w-6xl space-y-9 px-4 sm:space-y-12 sm:px-6 lg:px-8">
      <div className="flex min-w-0 flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Education & Experience"
            title="Academic background & work experience"
            description="Combining formal computer science studies and practical workplace experience with continuous full-stack development."
          />
        </Reveal>

        <Reveal delay={0.05} className="w-full min-w-0 lg:w-auto">
          <div
            role="group"
            aria-label="Filter education and experience"
            className="flex w-full max-w-full flex-wrap rounded-2xl border border-border bg-surface p-1.5 backdrop-blur-md sm:w-fit"
          >
            {(
              [
                { id: "all", label: "All" },
                { id: "education", label: "Education" },
                { id: "experience", label: "Experience" },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={isActive}
                  className={`min-w-0 flex-1 rounded-xl px-3 py-2 text-xs font-medium transition-all sm:flex-none sm:px-5 ${
                    isActive
                      ? "bg-gradient-to-r from-accent to-accent-secondary text-slate-950 shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {showEducation ? (
        <div className="space-y-5 sm:space-y-6">
          <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            <GraduationCap className="h-4 w-4 shrink-0" />
            <span>Education</span>
          </h3>

          <div className="relative space-y-5 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-accent before:via-accent-secondary before:to-transparent md:space-y-6 md:before:block">
            {profileData.education.map((item, index) => (
              <Reveal key={item.id} delay={0.07 * index}>
                <article className="relative min-w-0 md:pl-14">
                  <span
                    aria-hidden="true"
                    className="absolute left-3 top-7 hidden h-4 w-4 rounded-full border-2 border-accent bg-background shadow-[0_0_12px_var(--accent)] md:block"
                  />

                  <div className="min-w-0 rounded-2xl border border-border bg-surface p-4 backdrop-blur-xl transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 sm:rounded-3xl sm:p-6 lg:p-7">
                    <div className="flex min-w-0 flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="min-w-0 space-y-2">
                        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                          <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                          <span className="break-words">{item.status}</span>
                        </span>

                        <h4 className="break-words text-lg font-bold text-foreground sm:text-xl">
                          {item.degree}
                        </h4>

                        <p className="break-words text-sm font-medium leading-relaxed text-muted-foreground">
                          {item.institution}
                        </p>
                      </div>

                      <span className="inline-flex w-fit max-w-full shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface-muted/80 px-3 py-2 font-mono text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{item.period}</span>
                      </span>
                    </div>

                    <p className="mt-4 break-words text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="max-w-full break-words rounded-xl border border-border bg-surface-muted/75 px-3 py-1.5 text-xs font-medium text-foreground"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      ) : null}

      {showExperience ? (
        <div className="space-y-5 sm:space-y-6">
          <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            <Briefcase className="h-4 w-4 shrink-0" />
            <span>Work Experience</span>
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            {profileData.experience.map((item, index) => (
              <Reveal key={item.id} delay={0.08 * index}>
                <article className="flex h-full min-w-0 flex-col rounded-2xl border border-border bg-surface p-4 backdrop-blur-xl transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 sm:rounded-3xl sm:p-6 lg:p-7">
                  <div className="flex min-w-0 flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0 space-y-2">
                      <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                        <Briefcase className="h-3.5 w-3.5 shrink-0" />
                        <span className="break-words">{item.company}</span>
                      </span>

                      <h4 className="break-words text-lg font-bold text-foreground">
                        {item.role}
                      </h4>

                      <p className="inline-flex items-start gap-1.5 break-words text-xs font-medium leading-relaxed text-muted-foreground">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{item.location}</span>
                      </p>
                    </div>

                    <span className="inline-flex w-fit max-w-full shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface-muted/80 px-3 py-2 font-mono text-xs text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  {item.description ? (
                    <p className="mt-4 break-words text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  ) : null}

                  <ul className="mt-4 space-y-2 border-t border-border/70 pt-4 text-sm leading-relaxed text-muted-foreground">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span className="min-w-0 break-words">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  </section>
);

}
