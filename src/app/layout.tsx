import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { profileData } from "@/data/profile";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://mosammotarifa.vercel.app"
  ),
  title: `${profileData.name} | ${profileData.role}`,
  description:
    "Personal developer portfolio of Mosammot Arifa, a Junior Full-Stack Developer specializing in Next.js, React, TypeScript, Tailwind CSS, Node.js, Express.js, and MongoDB.",
  keywords: [
    "Mosammot Arifa",
    "Junior Full-Stack Developer",
    "Next.js Portfolio",
    "React Developer",
    "TypeScript",
    "Node.js",
    "MongoDB",
  ],
  authors: [{ name: profileData.name }],
  openGraph: {
    title: `${profileData.name} | ${profileData.role}`,
    description: profileData.heroStatement,
    type: "website",
    images: [{ url: profileData.avatar, alt: profileData.name }],
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("portfolio-theme");
    var theme = stored === "light" || stored === "dark" ? stored : "dark";
    var root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
