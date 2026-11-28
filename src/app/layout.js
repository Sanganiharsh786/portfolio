import "./globals.css";
import { Inter, JetBrains_Mono } from "next/font/google";
import { site, siteUrl, services, skillGroups } from "@/data/config";
import SmoothScroll from "@/components/SmoothScroll";
import CardSpotlight from "@/components/CardSpotlight";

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
    "Sangani Harsh",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Frontend Developer",
    "Full-stack Developer",
    "Freelance Web Developer",
    "Hire React Developer",
    "Freelance Next.js Developer India",
    "Web Developer Ahmedabad",
    "SaaS Developer",
    "UI Engineer",
  ],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: { canonical: "/" },
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: siteUrl,
    siteName: "Harsh Sangani — Portfolio",
    type: "profile",
    firstName: "Harsh",
    lastName: "Sangani",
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
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION / NEXT_PUBLIC_BING_SITE_VERIFICATION
  // to the tokens from Search Console / Bing Webmaster Tools.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    }),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION && {
      other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION },
    }),
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080b12" },
    { media: "(prefers-color-scheme: light)", color: "#fafbfd" },
  ],
  colorScheme: "dark light",
};

// Structured data as one linked graph: the Person is the entity, the WebSite
// is published by them, and the home page is their ProfilePage. Shared @ids
// let pages point back at the same Person (home: ProfilePage, projects/[id]:
// CreativeWork) by the same @id strings.
const PERSON_ID = `${siteUrl}/#person`;
const WEBSITE_ID = `${siteUrl}/#website`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: site.name,
      alternateName: site.legalName,
      givenName: "Harsh",
      familyName: "Sangani",
      url: siteUrl,
      image: `${siteUrl}/opengraph-image`,
      description: DESCRIPTION,
      jobTitle: site.role,
      email: `mailto:${site.email}`,
      worksFor: { "@type": "Organization", name: site.company },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      knowsAbout: skillGroups.flatMap((g) => g.items),
      makesOffer: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.desc },
      })),
      sameAs: [site.socials.github, site.socials.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: siteUrl,
      name: "Harsh Sangani — Portfolio",
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
  ],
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SmoothScroll />
        <CardSpotlight />
        {children}
      </body>
    </html>
  );
}
