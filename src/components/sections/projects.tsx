"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Globe } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { featuredProjects } from "@/data/projects";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const filterOptions = [
  "All",
  "Next.js",
  "MongoDB",
  "Express.js",
  "Stripe",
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
  <section
    id="projects"
    className="overflow-hidden border-b border-border/70 py-14 sm:py-20 lg:py-24"
  >
    <div className="mx-auto max-w-6xl space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-8">
      <div className="flex min-w-0 flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Reveal>
          <SectionHeading
            eyebrow="03 / Featured Projects"
            title="Real-world full-stack applications"
            description="Platforms built to solve practical problems across recruitment, multi-vendor commerce, ordering, e-learning, and service bookings."
          />
        </Reveal>

        <Reveal delay={0.05} className="w-full min-w-0 lg:w-auto">
          <div
            role="group"
            aria-label="Filter projects by technology"
            className="flex w-full max-w-full flex-wrap gap-1 rounded-2xl border border-border bg-surface p-1.5 backdrop-blur-md sm:w-fit"
          >
            {filterOptions.map((option) => {
              const active = activeFilter === option;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setActiveFilter(option)}
                  aria-pressed={active}
                  className={`relative min-w-0 flex-1 rounded-xl px-2 py-2 text-[11px] font-medium transition-colors sm:flex-none sm:px-3.5 sm:text-xs ${
                    active
                      ? "text-slate-950"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-accent to-accent-secondary"
                    />
                  ) : null}
                  {option}
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-7">
        {visibleProjects.map((project, index) => {
          const isHeroCard =
            index === 0 && visibleProjects.length % 2 === 1;
          const domainLabel = project.liveUrl.replace(/^https?:\/\//, "");

          return (
            <Reveal
              key={project.id}
              delay={0.05 * index}
              className={isHeroCard ? "min-w-0 lg:col-span-2" : "min-w-0"}
            >
              <article
                className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface backdrop-blur-xl transition-all duration-300 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10 sm:rounded-3xl sm:hover:-translate-y-1 ${
                  isHeroCard ? "lg:grid lg:grid-cols-[1.1fr_0.9fr]" : ""
                }`}
              >
                {/* Browser showcase */}
                <div
                  className={`flex min-w-0 flex-col border-b border-border bg-surface-muted/70 ${
                    isHeroCard ? "lg:border-b-0 lg:border-r" : ""
                  }`}
                >
                  <div className="flex min-w-0 items-center justify-between gap-2 border-b border-border/80 px-3 py-3 sm:gap-3 sm:px-4">
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400/80 sm:h-2.5 sm:w-2.5" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/80 sm:h-2.5 sm:w-2.5" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/80 sm:h-2.5 sm:w-2.5" />
                    </div>

                    <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg border border-border/80 bg-background/70 px-2 py-1.5 font-mono text-[10px] text-muted-foreground sm:max-w-[230px] sm:px-2.5">
                      <Globe className="h-3 w-3 shrink-0 text-accent" />
                      <span className="truncate">{domainLabel}</span>
                    </div>

                    <span className="max-w-[100px] shrink-0 truncate rounded-full border border-accent/30 bg-accent-soft px-2 py-1 font-mono text-[9px] font-semibold text-accent sm:max-w-none sm:px-2.5 sm:text-[10px]">
                      {project.status}
                    </span>
                  </div>

                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden bg-surface-muted ${
                      isHeroCard ? "lg:flex-1" : ""
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes={
                        isHeroCard
                          ? "(max-width: 1024px) 100vw, 55vw"
                          : "(max-width: 768px) 100vw, 50vw"
                      }
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Project information */}
                <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-6 lg:p-7">
                  <div className="space-y-4">
                    <div className="min-w-0">
                      <h3 className="break-words text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-1 break-words text-sm font-medium text-accent">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="break-words text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="space-y-3 rounded-xl border border-border/70 bg-surface-muted/50 p-3.5 sm:rounded-2xl sm:p-4">
                      <h4 className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-[11px]">
                        Key Features
                      </h4>

                      <ul className="space-y-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                            <span className="min-w-0 break-words">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="max-w-full break-words rounded-lg border border-border bg-surface-muted/80 px-2.5 py-1 font-mono text-[10px] text-muted-foreground sm:text-[11px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project links */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/70 pt-4 sm:mt-6 sm:gap-2.5 sm:pt-5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-3 py-2.5 text-xs font-semibold text-slate-950 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent/20 sm:flex-none sm:px-4"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </a>

                    <a
                      href={project.githubFrontendUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} frontend GitHub repository`}
                      className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-2.5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent sm:flex-none sm:px-3.5"
                    >
                      <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Frontend</span>
                    </a>

                    <a
                      href={project.githubBackendUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} backend GitHub repository`}
                      className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-2.5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent sm:flex-none sm:px-3.5"
                    >
                      <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Backend</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

}
