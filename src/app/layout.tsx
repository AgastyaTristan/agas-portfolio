import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Jersey_10 } from "next/font/google";
import { Suspense } from "react";
import { DetailDialog } from "@/components/detail-dialog";
import { Footer } from "@/components/footer";
import { introScript } from "@/components/intro-script";
import { Navbar } from "@/components/navbar";
import { WordmarkSprite } from "@/components/wordmark";
import { contacts, profile } from "@/data/profile";
import "./globals.css";

const jersey = Jersey_10({ weight: "400", subsets: ["latin"], variable: "--font-jersey" });
const familjen = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-familjen" });

// Vercel sets this while building. Elsewhere the links point at the local server.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = host ? `https://${host}` : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: profile.name,
  description: profile.tagline,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: profile.name,
    description: profile.tagline,
  },
  twitter: { card: "summary_large_image" },
};

/** Tells search engines that the site and these accounts are the same person. */
const person = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  affiliation: { "@type": "CollegeOrUniversity", name: "Institut Teknologi Bandung" },
  sameAs: [profile.github, contacts.linkedin.href, contacts.instagram.href],
});

export const viewport: Viewport = {
  themeColor: "#1a1720",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jersey.variable} ${familjen.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: person }} />
      </head>
      <body>
        <WordmarkSprite />
        <a
          href="#main"
          className="fixed top-3 left-3 z-60 -translate-y-20 bg-kombi px-4 py-2 text-label font-semibold text-night focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="overflow-x-clip">{children}</main>
        <Footer />
        <Suspense>
          <DetailDialog />
        </Suspense>
      </body>
    </html>
  );
}
