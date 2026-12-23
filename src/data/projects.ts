import type { Project } from "@/types";

export const featuredProjects: Project[] = [
  {
    id: "jobhub",
    title: "JobHub",
    subtitle: "Job Searching and Recruitment Platform",
    description:
      "A full-stack recruitment marketplace connecting job seekers and employers with role-based dashboards, smart filtering, and streamlined application tracking.",
    image: "/projects/jobhub.png",
    imageAlt: "JobHub recruitment platform home page screenshot",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
    ],
    features: [
      "Role-based portals for candidates and recruiters",
      "Multi-criteria job search, category filtering, and saved listings",
      "Application status pipeline with resume submission tracking",
    ],
    liveUrl: "https://jobhub-frontend-1jf8.onrender.com",
    githubFrontendUrl: "https://github.com/mosammotarifa/jobhub-frontend",
    githubBackendUrl: "https://github.com/mosammotarifa/jobhub-backend",
    status: "Featured",
  },

  {
    id: "pizzahub",
    title: "PizzaHub",
    subtitle: "Restaurant Ordering and Management Platform",
    description:
      "An online food ordering and multi-restaurant marketplace where customers search verified local kitchens, customize meals, pay via Stripe or Cash on Delivery, and track live orders.",
    image: "/projects/pizzahub.jpg",
    imageAlt: "PizzaHub restaurant ordering platform home page screenshot",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "REST APIs",
      "MongoDB",
      "Stripe",
    ],
    features: [
      "Search verified local pizzerias and restaurants by name or city",
      "Flexible Delivery or Pickup with Stripe and Cash on Delivery checkout",
      "Live order tracking from oven prep to doorstep plus partner kitchen portal",
    ],
    liveUrl: "https://pizzahub-frontend-vr6v.onrender.com",
    githubFrontendUrl: "https://github.com/mosammotarifa/pizzahub-frontend",
    githubBackendUrl: "https://github.com/mosammotarifa/pizzahub-backend",
    status: "Completed",
  },

  {
    id: "car-wash-platform",
    title: "Car Wash Platform",
    subtitle: "SparkWash · Multi-Branch Car Care Booking Platform",
    description:
      "A multi-branch auto care booking platform enabling vehicle owners to discover nearby branches, compare transparent service packages, reserve live time slots, and pay securely via Stripe Checkout.",
    image: "/projects/car-wash.jpg",
    imageAlt: "SparkWash car wash booking platform home page screenshot",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
    ],
    features: [
      "Branch discovery by city, area, or Near Me lookup with live slot availability",
      "Transparent service packages and quick vehicle time-slot reservation",
      "Secure online checkout and verified booking confirmation via Stripe",
    ],
    liveUrl: "https://carwash-client-tau.vercel.app",
    githubFrontendUrl: "https://github.com/mosammotarifa/carwash-client",
    githubBackendUrl: "https://github.com/mosammotarifa/carwash-server",
    status: "Completed",
  },
];
