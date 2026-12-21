"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { featuredProjects } from "@/data/projects";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const filterOptions = [
  "All",
  "Next.js",
  "MongoDB",
  "Express.js",
  "TypeScript",
] as const;

type FilterOption = (typeof filterOptions)[number];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const visibleProjects =
    activeFilter === "All"
      ? featuredProjects
      : featuredProjects.filter((project) =>
          project.technologies.includes(activeFilter)
        );

  return (
    <section id="projects" className="border-b border-border/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="03 / Featured Projects"
              title="Real-world full-stack applications"
              description="Platforms built to solve practical problems across recruitment, multi-vendor commerce, ordering, e-learning, and service bookings."
            />
          </Reveal>

          <Reveal delay={0.05}>
            <div
              role="group"
              aria-label="Filter projects by technology"
              className="flex flex-wrap gap-2"
            >
              {filterOptions.map((option) => {
                const active = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    aria-pressed={active}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-accent text-slate-950"
                        : "border border-border bg-surface text-muted-foreground hover:border-accent/50 hover:text-foreground"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={0.05 * index}
              className={
                index === 0 && visibleProjects.length % 2 === 1
                  ? "md:col-span-2"
                  : undefined
              }
            >
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-black/10 ${
                  index === 0 && visibleProjects.length % 2 === 1
                    ? "lg:grid lg:grid-cols-[1.05fr_0.95fr]"
                    : ""
                }`}
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-muted ${
                    index === 0 && visibleProjects.length % 2 === 1
                      ? "lg:h-full lg:border-b-0 lg:border-r"
                      : ""
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300 backdrop-blur-md">
                    {project.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-foreground">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-accent">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="space-y-2">
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Key Features
                      </h4>
                      <ul className="space-y-1.5">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/70 pt-5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3.5 py-2 text-xs font-semibold text-background transition-opacity hover:opacity-90"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub Repo</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
