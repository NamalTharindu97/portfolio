import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { portfolio, siteUrl } from "@/data/portfolio";
import "./globals.css";

const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${portfolio.name} | Software Engineer`,
  description:
    "Software Engineer in Sri Lanka building full-stack applications, backend services, APIs and cloud systems with React, Go, Java and AWS.",
  keywords: [
    "Namal Tharindu",
    "Software Engineer Sri Lanka",
    "Full Stack Developer",
    "Backend Engineer",
    "Go Developer",
    "Java Spring Boot Developer",
    "React Developer",
  ],
  authors: [{ name: portfolio.name }],
  creator: portfolio.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: `${portfolio.name} | Software Engineer`,
    description:
      "Building reliable full-stack applications, backend services and cloud systems.",
    siteName: `${portfolio.name} Portfolio`,
    images: [
      {
        url: "/images/social-preview-placeholder.svg",
        width: 1200,
        height: 630,
        alt: `${portfolio.name}, Software Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.name} | Software Engineer`,
    description:
      "Building reliable full-stack applications, backend services and cloud systems.",
    images: ["/images/social-preview-placeholder.svg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} ${display.variable}`}>
        {children}
      </body>
    </html>
  );
}
