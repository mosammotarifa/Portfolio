"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { profileData } from "@/data/profile";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#about");

  useEffect(() => {
    const sectionIds = navigationItems.map((item) => item.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-3 z-50 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-15 items-center justify-between gap-2 rounded-2xl border border-border bg-surface/85 px-3 shadow-lg shadow-black/10 backdrop-blur-xl sm:px-5">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-foreground"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent via-accent to-accent-secondary font-mono text-xs font-bold text-slate-950 shadow-sm transition-transform group-hover:scale-105">
            MA
          </span>
          <span className="hidden min-[360px]:inline font-heading tracking-tight">
            {profileData.shortName}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-xl border border-border/70 bg-surface-muted/70 p-1 md:flex"
        >
          {navigationItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-border bg-surface shadow-sm"
                  />
                ) : null}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href={profileData.resumeUrl}
            download={profileData.resumeFileName}
            className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent/20 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-solid text-foreground transition-colors hover:border-accent/60 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mt-2 overflow-hidden rounded-2xl border border-border bg-surface-solid/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href);
                    closeMenu();
                  }}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    activeHref === item.href
                      ? "bg-accent-soft text-accent"
                      : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={profileData.resumeUrl}
                download={profileData.resumeFileName}
                onClick={closeMenu}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-4 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90 sm:hidden"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
