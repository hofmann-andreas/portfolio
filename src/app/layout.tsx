import "./globals.css";

import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Person, WebPage, WebSite } from "schema-dts";

import { JsonLd } from "@/components/json-ld/json-ld";
import { socialMetadata } from "@/config/metadata";
import { GITHUB_URL, LINKEDIN_URL, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/config/site";
import { THEME_COLORS } from "@/config/theme";

// Font variables live on <html> so `:root` can resolve --font-sans and --font-mono.
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: "Andreas Hofmann" }],
  // The fallback for pages without their own cards, such as the 404 page.
  ...socialMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: "/" }),
};

const websiteJsonLd: WebSite = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Andreas Hofmann – Portfolio",
  url: SITE_URL,
  publisher: {
    "@id": `${SITE_URL}/#person`,
  },
};

const personJsonLd: Person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Andreas Hofmann",
  jobTitle: "Software Developer",
  url: SITE_URL,
  sameAs: [GITHUB_URL, LINKEDIN_URL],
  worksFor: {
    "@type": "Organization",
    name: "Interdiscount",
  },
};

const homePageJsonLd: WebPage = {
  "@type": "WebPage",
  "@id": `${SITE_URL}/#homepage`,
  url: SITE_URL,
  name: SITE_TITLE,
  isPartOf: {
    "@id": `${SITE_URL}/#website`,
  },
  about: {
    "@id": `${SITE_URL}/#person`,
  },
};

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [personJsonLd, websiteJsonLd, homePageJsonLd],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // globals.css scrolls smoothly; this tells Next to turn it off during route changes.
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          The script sets the theme class and adds the one theme-color meta, so the
          browser chrome matches the stored theme on first paint. React doesn't render
          that meta: it would re-add its own copy on hydration once the script changed it.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=null;try{t=localStorage.getItem('theme')}catch(e){}var d=t!=='light';document.documentElement.classList.toggle('dark',d);var m=document.createElement('meta');m.name='theme-color';m.content=d?'${THEME_COLORS.dark}':'${THEME_COLORS.light}';document.head.appendChild(m);})()`,
          }}
        />
        <JsonLd id="schema-graph" data={jsonLdGraph} />
      </head>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
