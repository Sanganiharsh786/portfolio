import "./globals.css";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site, siteUrl } from "@/data/config";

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

const TITLE = "Harsh Sangani — Software Engineer | React, Next.js & TypeScript";
const DESCRIPTION =
  "Software Engineer specializing in React, Next.js and TypeScript, building fast, modern and production-ready web applications.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: TITLE,
    template: "%s | Harsh Sangani",
  },
  description: DESCRIPTION,
  applicationName: "Harsh Sangani — Portfolio",
  keywords: [
    "Harsh Sangani",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Frontend Developer",
    "Freelance Web Developer",
  ],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: siteUrl,
    siteName: "Harsh Sangani — Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080b12" },
    { media: "(prefers-color-scheme: light)", color: "#fafbfd" },
  ],
  colorScheme: "dark light",
};

// Structured data: helps search engines associate the name, role and profiles.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  jobTitle: "Software Engineer",
  email: `mailto:${site.email}`,
  worksFor: { "@type": "Organization", name: site.company },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  knowsAbout: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Node.js"],
  sameAs: [site.socials.github, site.socials.linkedin],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} dark`}
      suppressHydrationWarning
    >
      <body>
        {/* Apply saved theme before paint to avoid a flash of the wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var e=document.documentElement;if(t==='light'){e.classList.remove('dark');e.classList.add('light');}else{e.classList.add('dark');e.classList.remove('light');}}catch(_){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
