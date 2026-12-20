import { Calendar, GraduationCap } from "lucide-react";
import { profileData } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-border/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Education"
            title="Academic background & foundation"
            description="Combining formal computer science studies with continuous hands-on full-stack development."
          />
        </Reveal>

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-border md:before:block">
          {profileData.education.map((item, index) => (
            <Reveal key={item.id} delay={0.08 * index}>
              <article className="relative md:pl-14">
                <span
                  aria-hidden="true"
                  className="absolute left-3 top-6 hidden h-4 w-4 rounded-full border-2 border-accent bg-background md:block"
                />

                <div className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50 sm:p-7">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-accent">
                        <GraduationCap className="h-4 w-4" />
                        <span>{item.status}</span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground sm:text-xl">
                        {item.degree}
                      </h3>
                      <p className="text-sm font-medium text-muted-foreground">
                        {item.institution}
                      </p>
                    </div>

                    <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-3 py-1 font-mono text-xs text-muted-foreground">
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
                        className="rounded-lg border border-border bg-surface-muted px-3 py-1 text-xs font-medium text-foreground"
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
    </section>
  );
}
