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
      className="border-b border-border/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="04 / Education & Experience"
              title="Academic background & work experience"
              description="Combining formal computer science studies and practical workplace experience with continuous full-stack development."
            />
          </Reveal>

          <Reveal delay={0.05} className="w-full lg:w-auto">
            <div
              role="group"
              aria-label="Filter education and experience"
              className="flex max-w-full rounded-2xl border border-border bg-surface p-1.5 backdrop-blur-md"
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
                    className={`rounded-xl px-4 py-1.5 text-xs font-medium transition-all ${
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
          <div className="space-y-5">
            <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <GraduationCap className="h-4 w-4" />
              <span>Education</span>
            </h3>

            <div className="relative space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-accent before:via-accent-secondary before:to-transparent md:before:block">
              {profileData.education.map((item, index) => (
                <Reveal key={item.id} delay={0.07 * index}>
                  <article className="relative md:pl-14">
                    <span
                      aria-hidden="true"
                      className="absolute left-3 top-7 hidden h-4 w-4 rounded-full border-2 border-accent bg-background shadow-[0_0_12px_var(--accent)] md:block"
                    />

                    <div className="rounded-3xl border border-border bg-surface p-6 backdrop-blur-xl transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 sm:p-7">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div className="space-y-1.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-0.5 text-xs font-medium text-accent">
                            <GraduationCap className="h-3.5 w-3.5" />
                            <span>{item.status}</span>
                          </span>
                          <h4 className="text-lg font-bold text-foreground sm:text-xl">
                            {item.degree}
                          </h4>
                          <p className="text-sm font-medium text-muted-foreground">
                            {item.institution}
                          </p>
                        </div>

                        <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface-muted/80 px-3 py-1.5 font-mono text-xs text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5 text-accent" />
                          {item.period}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="rounded-xl border border-border bg-surface-muted/75 px-3 py-1 text-xs font-medium text-foreground"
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
          <div className="space-y-5">
            <h3 className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              <Briefcase className="h-4 w-4" />
              <span>Work Experience</span>
            </h3>

            <div className="grid gap-6 md:grid-cols-2">
              {profileData.experience.map((item, index) => (
                <Reveal key={item.id} delay={0.08 * index}>
                  <article className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 sm:p-7">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="space-y-1.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-0.5 text-xs font-medium text-accent">
                          <Briefcase className="h-3.5 w-3.5" />
                          <span>{item.company}</span>
                        </span>
                        <h4 className="text-lg font-bold text-foreground">
                          {item.role}
                        </h4>
                        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5 text-accent" />
                          {item.location}
                        </p>
                      </div>

                      <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface-muted/80 px-3 py-1.5 font-mono text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5 text-accent" />
                        {item.period}
                      </span>
                    </div>

                    {item.description ? (
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    ) : null}

                    <ul className="mt-4 space-y-2 border-t border-border/70 pt-4 text-sm leading-relaxed text-muted-foreground">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{highlight}</span>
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
