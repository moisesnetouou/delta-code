import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ClarityProvider } from "@/components/ui/clarity-provider";
import { CookieConsent } from "@/components/ui/cookie-consent";
import { Footer } from "@/components/ui/footer";
import { MobileTabBar } from "@/components/ui/mobile-tab-bar";
import { Navbar } from "@/components/ui/navbar";
import { personalInfo } from "@/data/portfolio-data";
import { dictionaries } from "@/i18n/dictionary";
import { LanguageProvider } from "@/i18n/language-context";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import "./globals.css";

const { meta } = dictionaries.pt;
const title = `${meta.title} · React, Next.js e Node.js`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: "Engenheiro de Software",
  url: absoluteUrl("/"),
  sameAs: [personalInfo.linkedin, personalInfo.github, personalInfo.blog],
  knowsAbout: [
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "Fastify",
    "PostgreSQL",
    "Redis",
    "Testes automatizados",
    "CI/CD",
    "Observabilidade",
    "Segurança de aplicação",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Manaus",
    addressCountry: "BR",
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: meta.description,
  keywords: [
    "Engenheiro de Software",
    "Software Engineer",
    "Full Stack",
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "Fastify",
    "PostgreSQL",
    "Portfólio",
    "Manaus",
  ],
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  publisher: personalInfo.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: absoluteUrl("/"),
    title,
    description: meta.description,
    siteName: personalInfo.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: meta.description,
    creator: "@moisesnetouou",
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-bg pb-[84px] text-fg antialiased md:pb-0">
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD, no user input
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <ClarityProvider />
          <Navbar />
          {children}
          <Footer />
          <MobileTabBar />
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
