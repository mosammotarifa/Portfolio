import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profileData } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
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
