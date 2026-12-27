import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Jersey_10 } from "next/font/google";
import { Suspense } from "react";
import { DetailDialog } from "@/components/detail-dialog";
import { Footer } from "@/components/footer";
import { introScript } from "@/components/intro-script";
import { Navbar } from "@/components/navbar";
import { WordmarkSprite } from "@/components/wordmark";
import "./globals.css";

const jersey = Jersey_10({ weight: "400", subsets: ["latin"], variable: "--font-jersey" });
const familjen = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-familjen" });

export const metadata: Metadata = {
  title: "Agastya Tristan",
  description: "Web developer and photographer, studying at ITB in Bandung.",
};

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
