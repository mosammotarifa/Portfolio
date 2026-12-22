import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Building accessible, responsive interfaces with modern React and type-safe component patterns.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "Designing structured REST APIs, authentication flows, and server-side business logic.",
    skills: ["Node.js", "Express.js", "REST APIs", "Better Auth", "Zod"],
  },
  {
    id: "database",
    title: "Database",
    description:
      "Modeling document schemas, aggregation pipelines, and indexed queries for web applications.",
    skills: ["MongoDB"],
  },
  {
    id: "tools",
    title: "Tools",
    description:
      "Daily workflow essentials for version control, API verification, and productive engineering.",
    skills: ["Git", "GitHub", "Postman", "VS Code", "MongoDB Compass", "npm"],
  },
  {
    id: "other",
    title: "Other",
    description:
      "Core full-stack capabilities across third-party services, security, and commerce.",
    skills: [
      "Authentication",
      "API Integration",
      "Payment Gateway Integration",
      "Cloudinary",
      "Stripe",
    ],
  },
];
