import type { ProfileData } from "@/types";

export const profileData: ProfileData = {
  name: "Mosammot Arifa",
  shortName: "Arifa.",
  role: "Web Developer",
  headline:
    "Aspiring Full-Stack Web Developer seeking an internship or entry-level opportunity in Bangladesh.",
  heroStatement:
    "Motivated and enthusiastic aspiring Full-Stack Web Developer skilled in JavaScript, TypeScript, React, Next.js, Node.js, Express.js, and MongoDB. Experienced in building full-stack projects with REST APIs, authentication, database integration, and responsive user interfaces.",
  availability: "Open to Internships & Entry-Level Roles",
  location: "Mirpur, Dhaka, Bangladesh",
  email: "mosammotarifa@gmail.com",
  phone: "+8801626049731",
  avatar: "/images/profile.jpg",
  resumeUrl: "/resume/Mosammot-Arifa-Resume.pdf",
  resumeFileName: "Mosammot-Arifa-Resume.pdf",
  languages: ["Bangla — Native", "English — Working Proficiency"],
  about: {
    intro:
      "I'm Mosammot Arifa, an aspiring Full-Stack Web Developer skilled in JavaScript, TypeScript, React, Next.js, Node.js, Express.js, and MongoDB.",
    journey:
      "I have experience building full-stack projects with REST APIs, authentication, database integration, and responsive user interfaces.",
    objectives:
      "I am seeking an internship or entry-level opportunity in Bangladesh where I can learn from experienced developers, improve my technical skills, and contribute to real-world projects as part of a development team.",
    interests: [
      "Full-Stack Web Architecture",
      "Type-Safe UI Engineering",
      "Authentication & API Security",
      "E-Commerce & Payment Flows",
      "Accessible & Responsive Design",
    ],
  },
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/mosammotarifa",
      handle: "@mosammotarifa",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/mosammot-arifa-9a6b46457/",
      handle: "mosammot-arifa",
    },
    {
      name: "Email",
      href: "mailto:mosammotarifa@gmail.com",
      handle: "mosammotarifa@gmail.com",
    },
  ],
  experience: [
    {
      id: "pran-sales",
      role: "Sales Team Member",
      company: "PRAN Company",
      location: "Dhaka",
      period: "Jul 2025 – Jul 2026",
      highlights: [
        "Supported daily sales operations and customer interactions.",
        "Provided customers with accurate product information.",
        "Collaborated with team members to achieve daily sales objectives.",
        "Strengthened teamwork, communication, customer service, and problem-solving abilities.",
      ],
    },
    {
      id: "rakin-mart-crm",
      role: "Customer Relationship Management (CRM)",
      company: "Rakin Mart",
      location: "Mirpur 13",
      period: "Feb 2025 – Jun 2025",
      description:
        "Assisted and communicated with customers to understand their needs.",
      highlights: [
        "Handled customer queries and provided appropriate support.",
        "Helped maintain positive customer relationships.",
        "Developed strong communication and customer service skills.",
      ],
    },
  ],
  education: [
    {
      id: "bachelor",
      degree: "Bachelor of Science in Computer Science & Engineering (CSE)",
      institution: "International Standard University, Mohakhali",
      period: "Jan 2026 – Present",
      status: "Currently Studying",
      description:
        "Currently studying for a Bachelor of Science in Computer Science and Engineering.",
      highlights: ["Status: Currently Studying", "CGPA: Currently Studying"],
    },
    {
      id: "hsc",
      degree: "Higher Secondary School Certificate (HSC) — Science",
      institution: "Vashantek Government College, Dhaka",
      period: "Jan 2022 – Dec 2024",
      status: "Completed · GPA: 4.75 / 5.00",
      description:
        "Completed the Science group Higher Secondary School Certificate.",
      highlights: ["GPA: 4.75 / 5.00", "Board: Dhaka"],
    },
    {
      id: "ssc",
      degree: "Secondary School Certificate (SSC) — Science",
      institution: "Dakshin Kafrul Model High School, Dhaka",
      period: "Jan 2022 – Dec 2022",
      status: "Completed · GPA: 5.00 / 5.00",
      description:
        "Completed the Science group Secondary School Certificate.",
      highlights: ["GPA: 5.00 / 5.00", "Board: Dhaka"],
    },
  ],
};
