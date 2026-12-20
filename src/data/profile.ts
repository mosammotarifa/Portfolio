import type { ProfileData } from "@/types";

export const profileData: ProfileData = {
  name: "Mosammot Arifa",
  shortName: "Arifa.",
  role: "Junior Full-Stack Developer",
  headline:
    "Crafting clean, responsive web applications from database to interface.",
  heroStatement:
    "I build full-stack products with Next.js, TypeScript, Node.js, and MongoDB—turning real-world ideas like recruitment portals, multi-vendor stores, and booking platforms into fast, accessible experiences.",
  availability: "Open to Internships & Junior Full-Stack Roles",
  location: "Mirpur, Dhaka, Bangladesh",
  email: "mosammotarifa2@gmail.com",
  phone: "+8801626049731",
  avatar: "/images/profile.jpg",
  resumeUrl: "/resume/Mosammot-Arifa-Resume.pdf",
  resumeFileName: "Mosammot-Arifa-Resume.pdf",
  languages: ["Bangla — Native", "English — Working Proficiency"],
  about: {
    intro:
      "Hello! I'm Mosammot Arifa, a Junior Full-Stack Developer passionate about building practical, user-centered web applications. I enjoy working across the entire stack—from crafting crisp Tailwind CSS layouts in React and Next.js to designing reliable REST APIs and MongoDB schemas.",
    journey:
      "Through hands-on projects spanning recruitment, multi-vendor e-commerce, food ordering, online learning, and booking management, I've focused on writing maintainable TypeScript, implementing secure authentication flows, and integrating payment and third-party APIs.",
    objectives:
      "I am currently seeking a Junior Full-Stack Developer or Web Developer internship where I can contribute to production codebases, collaborate with experienced engineers, and keep sharpening my system design and frontend craft.",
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
      href: "https://linkedin.com/in/mosammotarifa",
      handle: "in/mosammotarifa",
    },
    {
      name: "Email",
      href: "mailto:mosammotarifa2@gmail.com",
      handle: "mosammotarifa2@gmail.com",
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
        "Focusing on software engineering, web technologies, database management systems, and data structures alongside full-stack project development.",
      highlights: [
        "Object-Oriented Programming & Data Structures",
        "Database Management Systems & Web Engineering",
        "Full-Stack Capstone & Team Projects",
      ],
    },
    {
      id: "hsc",
      degree: "Higher Secondary School Certificate (HSC) — Science",
      institution: "Vashantek Government College, Dhaka",
      period: "Jan 2022 – Dec 2024",
      status: "Completed · GPA: 4.75 / 5.00",
      description:
        "Built a strong analytical foundation in mathematics, physics, and information & communication technology.",
      highlights: ["GPA: 4.75 / 5.00", "Board: Dhaka"],
    },
    {
      id: "ssc",
      degree: "Secondary School Certificate (SSC) — Science",
      institution: "Dakshin Kafrul Model High School, Dhaka",
      period: "Jan 2022 – Dec 2022",
      status: "Completed · GPA: 5.00 / 5.00",
      description:
        "Completed secondary education in the Science group with distinction.",
      highlights: ["GPA: 5.00 / 5.00", "Board: Dhaka"],
    },
  ],
};
