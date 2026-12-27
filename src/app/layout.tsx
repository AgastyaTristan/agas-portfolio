import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agastya Tristan",
  description: "Web developer and photographer, studying at ITB in Bandung.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
