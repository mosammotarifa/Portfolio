"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { profileData } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const socialIcons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: Mail,
} as const;

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    setError(null);
    setSubmitted(true);

    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    setForm(initialForm);
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="05 / Contact"
            title="Let's build something together"
            description="Reach out for Junior Full-Stack Developer internships, collaborative projects, or recruiter inquiries."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal delay={0.05}>
            <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-border bg-surface p-6 backdrop-blur-xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-20 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
              />

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>{profileData.availability}</span>
                </div>

                <h3 className="text-xl font-bold text-foreground">
                  Direct Channels
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Prefer email or social profiles? Connect directly via GitHub,
                  LinkedIn, or copy my email below.
                </p>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface-muted/80 px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="block truncate text-sm font-medium text-foreground hover:text-accent"
                    >
                      {profileData.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {profileData.phone ? (
                    <a
                      href={`tel:${profileData.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted/75 px-4 py-3 text-sm text-foreground transition-colors hover:border-accent/60"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-accent" />
                      <span className="font-mono text-xs sm:text-sm">
                        {profileData.phone}
                      </span>
                    </a>
                  ) : null}

                  <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted/75 px-4 py-3 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0 text-accent" />
                    <span>{profileData.location}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-border/70 pt-5">
                {profileData.socials.map((social) => {
                  const Icon = socialIcons[social.name];
                  const isExternal = social.href.startsWith("http");
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between rounded-2xl border border-border bg-background/70 px-4 py-3 text-sm transition-all hover:border-accent/60 hover:bg-surface-muted/60"
                    >
                      <span className="inline-flex items-center gap-3 font-medium text-foreground">
                        <Icon className="h-4 w-4 text-accent" />
                        {social.name}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground group-hover:text-accent">
                        <span>{social.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-3xl border border-border bg-surface p-6 backdrop-blur-xl sm:p-8"
            >
              <div className="border-b border-border/70 pb-4">
                <h3 className="text-xl font-bold text-foreground">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fill out the form below to open a pre-filled email draft to{" "}
                  <span className="font-mono text-xs text-foreground">
                    {profileData.email}
                  </span>
                  .
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Alex Rahman"
                    className="w-full rounded-xl border border-border bg-background/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        email: event.target.value,
                      }))
                    }
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-border bg-background/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      subject: event.target.value,
                    }))
                  }
                  placeholder="Internship Opportunity / Project Collaboration"
                  className="w-full rounded-xl border border-border bg-background/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      message: event.target.value,
                    }))
                  }
                  placeholder="Tell me about the role, team, or project you have in mind..."
                  className="w-full resize-none rounded-xl border border-border bg-background/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>

              {error ? (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-400"
                >
                  {error}
                </p>
              ) : null}

              {submitted ? (
                <p
                  role="status"
                  className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-400"
                >
                  Your email client has been opened with your message. Looking
                  forward to connecting!
                </p>
              ) : null}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
