"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Database,
  Layers,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { profileData } from "@/data/profile";

export function HeroSection() {
  const github = profileData.socials.find((s) => s.name === "GitHub");
  const linkedIn = profileData.socials.find((s) => s.name === "LinkedIn");

  const highlights = [
    { value: "5+", label: "Full-Stack Platforms" },
    { value: "Next.js", label: "& TypeScript Core" },
    { value: "MERN", label: "REST APIs & Auth" },
  ];

 
return (
  <section
    id="top"
    className="relative overflow-hidden border-b border-border/70 py-12 sm:py-16 md:py-20 lg:py-24"
  >
    <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 md:gap-14 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16 lg:px-8">

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="min-w-0 space-y-6 sm:space-y-7"
      >
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-500 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{profileData.availability}</span>
          </div>

          <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
            <span className="truncate">{profileData.location}</span>
          </span>
        </div>

        <div className="space-y-4">
          <p className="flex min-w-0 items-start gap-2 font-mono text-[11px] font-semibold uppercase leading-relaxed tracking-[0.12em] text-accent sm:text-sm sm:tracking-[0.2em]">
            <Terminal className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="min-w-0 break-words">
              {profileData.name} · {profileData.role}
            </span>
          </p>

          <h1 className="text-[2rem] leading-[1.12] font-bold tracking-tight text-foreground min-[400px]:text-[2.35rem] sm:text-5xl sm:leading-[1.08] lg:text-[3.55rem]">
            Crafting{" "}
            <span className="bg-gradient-to-r from-accent via-sky-400 to-accent-secondary bg-clip-text text-transparent">
              full-stack web apps
            </span>{" "}
            from database to interface.
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
            {profileData.heroStatement}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-6"
          >
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>

          <a
            href="#contact"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
          >
            <Mail className="h-4 w-4" />
            <span>Contact Me</span>
          </a>

          {github ? (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          ) : null}
          {linkedIn ? (
            <a
              href={linkedIn.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          ) : null}
        </div>

        {/* Highlights */}
        <div className="grid max-w-xl grid-cols-3 gap-2 pt-2 sm:gap-3 sm:pt-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex min-w-0 flex-col justify-center rounded-xl border border-border bg-surface/80 px-2 py-3 backdrop-blur-md sm:rounded-2xl sm:px-4 sm:py-4"
            >
              <p className="break-words font-heading text-base font-bold text-foreground min-[400px]:text-lg sm:text-xl">
                {item.value}
              </p>
              <p className="text-[10px] font-medium leading-relaxed text-muted-foreground min-[400px]:text-[11px] sm:text-xs">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Profile Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative mx-auto w-full max-w-[320px] sm:max-w-sm lg:max-w-none"
      >
        {/* Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-accent/25 via-accent-secondary/20 to-emerald-400/20 blur-2xl sm:-inset-4"
        />

        <div className="relative rounded-[1.5rem] border border-border bg-surface/90 p-2.5 shadow-2xl shadow-black/25 backdrop-blur-xl sm:rounded-[2rem] sm:p-3">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem] bg-surface-muted sm:rounded-[1.5rem]">
            <Image
              src={profileData.avatar}
              alt={`${profileData.name} — ${profileData.role}`}
              fill
              preload={true}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 420px, 40vw"
              className="object-cover object-top"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

            <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-slate-950/80 px-3 py-3 text-white backdrop-blur-md sm:inset-x-3.5 sm:bottom-3.5 sm:rounded-2xl sm:px-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {profileData.name}
                </p>
                <p className="truncate text-xs text-slate-300">
                  {profileData.role}
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/20 px-2 py-1 text-[10px] font-medium text-emerald-300 ring-1 ring-emerald-400/35 sm:px-2.5 sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Open to Work
              </span>
            </div>
          </div>
        </div>

        {/* Floating Stack Badges */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-3 top-8 hidden items-center gap-2.5 rounded-2xl border border-border bg-surface-solid/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:flex lg:-left-5"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
            <Code2 className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-foreground">
              Next.js & React
            </p>
            <p className="font-mono text-[10px] text-muted-foreground">
              TypeScript UI
            </p>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 5,
            delay: 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-3 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-border bg-surface-solid/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:flex lg:-right-4"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-accent-secondary">
            <Database className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-foreground">
              Node & MongoDB
            </p>
            <p className="font-mono text-[10px] text-muted-foreground">
              REST APIs · Auth
            </p>
          </div>
        </motion.div>

        {/* Mobile Technology Stack */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-border/80 bg-surface/70 px-3 py-2.5 font-mono text-[10px] text-muted-foreground backdrop-blur-md sm:text-[11px] lg:hidden">
          <Layers className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span className="text-center">
            Next.js · TypeScript · Node.js · MongoDB
          </span>
        </div>
      </motion.div>
    </div>
  </section>
);

}
