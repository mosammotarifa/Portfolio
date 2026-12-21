import { ArrowUp, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { navigationItems } from "@/data/navigation";
import { profileData } from "@/data/profile";

const socialIcons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: Mail,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-surface/70 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-gradient-to-r from-accent/10 via-surface to-accent-secondary/10 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Open to Opportunities
            </p>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              Looking for a Junior Full-Stack Developer?
            </h2>
            <p className="text-sm text-muted-foreground">
              Available for web development internships and full-stack roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Get in Touch</span>
            </a>
            <a
              href={profileData.resumeUrl}
              download={profileData.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-solid px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-foreground"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-secondary font-mono text-xs font-bold text-slate-950">
                MA
              </span>
              <span>{profileData.name}</span>
            </a>
            <p className="max-w-md text-sm text-muted-foreground">
              {profileData.role} building reliable full-stack applications with
              Next.js, TypeScript, Node.js, and MongoDB.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {year} {profileData.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-2.5">
            {profileData.socials.map((social) => {
              const Icon = socialIcons[social.name];
              const isExternal = social.href.startsWith("http");
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background/80 text-muted-foreground transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}

            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-background/80 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-accent/60 hover:text-foreground"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
