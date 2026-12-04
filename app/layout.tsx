import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { Navigation } from "@/components/ui/Navigation";
import { Footer } from "@/components/ui/Footer";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { VisitTracker } from "@/components/analytics/VisitTracker";
import { ThemedBackground } from "@/components/backgrounds/ThemedBackground";
import { getYearsOfExperience } from "@/lib/experience";
import { personal } from "@/data/personal";

const inter = Inter({ subsets: ["latin"] });

const years = getYearsOfExperience();

export const metadata: Metadata = {
  title: "Mostafa Ali Hasan - Senior Software Engineer & Team Lead",
  description: `Senior Software Engineer & Team Lead with ${years}+ years of full-stack experience building scalable microservices, multi-tenant SaaS platforms and high-performance backends with Node.js (NestJS), Go, TypeScript, React and Next.js.`,
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "Senior Software Engineer",
    "Team Lead",
    "Node.js",
    "Go",
    "Golang",
    "React",
    "Next.js",
    "Microservices",
    "Blockchain",
    "Backend Developer",
    "Dubai",
    "Syria",
    "Remote Developer",
  ],
  authors: [{ name: "Mostafa Ali Hasan" }],
  creator: "Mostafa Ali Hasan",
  openGraph: {
    title: "Mostafa Ali Hasan - Senior Software Engineer & Team Lead",
    description: `Senior Software Engineer & Team Lead with ${years}+ years of full-stack experience: Node.js (NestJS), Go, TypeScript, React and Next.js.`,
    type: "website",
    url: personal.portfolio,
    locale: "en_US",
    siteName: "Mostafa Ali Hasan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mostafa Ali Hasan - Senior Software Engineer & Team Lead",
    description: `Senior Software Engineer & Team Lead with ${years}+ years of full-stack experience.`,
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL(personal.portfolio),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ScrollProgress />
          <ThemedBackground />
          <VisitTracker />
          <Navigation />
          <main className="pt-16">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

