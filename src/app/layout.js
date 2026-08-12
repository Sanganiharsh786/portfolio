import "./globals.css";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/data/config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://your-domain.com"; // [ADD YOUR DEPLOYED URL]

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sangani Harsh — Frontend Web Developer",
  description:
    "Frontend Web Developer with 2.5 years of experience specializing in React, Next.js, JavaScript, Tailwind CSS, responsive web applications, API integration, and modern UI development.",
  keywords: [
    "Frontend Web Developer",
    "React Developer",
    "Next.js Developer",
    "Tailwind CSS",
    "JavaScript",
    "Ahmedabad",
    "Sangani Harsh",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: "Sangani Harsh — Frontend Web Developer",
    description:
      "Frontend Web Developer specializing in React, Next.js, JavaScript, Tailwind CSS, responsive web applications, and API integration.",
    url: siteUrl,
    siteName: "Sangani Harsh — Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sangani Harsh — Frontend Web Developer",
    description:
      "Frontend Web Developer specializing in React, Next.js, JavaScript, Tailwind CSS, and API integration.",
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} dark`}>
      <body>{children}</body>
    </html>
  );
}
