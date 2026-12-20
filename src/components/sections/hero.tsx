"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Mail,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { profileData } from "@/data/profile";

export function HeroSection() {
  const github = profileData.socials.find((s) => s.name === "GitHub");
  const linkedin = profileData.socials.find((s) => s.name === "LinkedIn");

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70 py-16 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,var(--accent-soft),transparent_70%)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{profileData.availability}</span>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-sm font-medium text-muted-foreground">
              Hi, I&apos;m {profileData.name} — {profileData.role}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              {profileData.headline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profileData.heroStatement}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <GitHubIcon className="h-4 w-4 text-accent" />
                <span>GitHub</span>
              </a>
            ) : null}

            {linkedin ? (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <LinkedInIcon className="h-4 w-4 text-accent" />
                <span>LinkedIn</span>
              </a>
            ) : null}

            <span className="hidden h-4 w-px bg-border sm:inline-block" />

            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Code2 className="h-3.5 w-3.5 text-accent" />
              Next.js · TypeScript · Node.js · MongoDB
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="relative rounded-3xl border border-border bg-surface p-3 shadow-2xl shadow-black/20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-accent/20 via-transparent to-indigo-500/20 blur-2xl"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-muted">
              <Image
                src={profileData.avatar}
                alt={`${profileData.name} — ${profileData.role}`}
                fill
                preload={true}
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-white backdrop-blur-md">
                <div>
                  <p className="text-xs font-semibold">{profileData.name}</p>
                  <p className="text-[11px] text-slate-300">
                    {profileData.role}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-medium text-emerald-300 ring-1 ring-emerald-400/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Available
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
