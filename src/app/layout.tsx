import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Luthfi Fadil — Full Stack Developer",
    template: "%s | Luthfi Fadil",
  },
  description:
    "Muhammad Luthfi Fadil — Full Stack Developer specializing in modern web technologies. Crafting digital experiences that matter with React, Next.js, and Node.js.",
  keywords: [
    "Full Stack Developer",
    "Web Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
    "Muhammad Luthfi Fadil",
  ],
  authors: [{ name: "Muhammad Luthfi Fadil" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Luthfi Fadil — Full Stack Developer",
    description:
      "Full Stack Developer crafting digital experiences that matter.",
    siteName: "Luthfi Fadil Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luthfi Fadil — Full Stack Developer",
    description:
      "Full Stack Developer crafting digital experiences that matter.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full`}
      style={{
        // @ts-expect-error CSS custom properties
        "--font-body": "'Inter', sans-serif",
        "--font-heading": "'Space Grotesk', sans-serif",
      }}
    >
      <body
        className="min-h-full flex flex-col antialiased"
        style={{
          fontFamily: "var(--font-body)",
        }}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
