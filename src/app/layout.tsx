import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { ThemeProvider } from "@/components/warehouse/ThemeContext";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://appository.pages.dev"),
  title: {
    default: "Appository — Visual Repository for AI Coding Agents",
    template: "%s — Appository",
  },
  description:
    "Free and open-source visual repository for developers building applications with AI coding agents. Browse 400+ live, responsive themes — not screenshots.",
  applicationName: "Appository",
  keywords: [
    "appository",
    "theme warehouse",
    "design system",
    "AI coding agents",
    "visual repository",
    "glassmorphism",
    "neumorphism",
    "tailwindcss",
    "next.js",
    "free themes",
  ],
  authors: [{ name: "Appository", url: "https://appository.pages.dev" }],
  creator: "Appository",
  publisher: "Appository",
  category: "Design",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://appository.pages.dev",
    siteName: "Appository",
    title: "Appository — Visual Repository for AI Coding Agents",
    description:
      "Free and open-source warehouse of 400+ live, responsive theme websites for AI coding agents. Preview, inspect code, and copy AI-ready recipes.",
    images: [
      {
        url: "/opengraph-image.svg",
        width: 1200,
        height: 630,
        alt: "Appository — Visual Repository for AI Coding Agents",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Appository — Visual Repository for AI Coding Agents",
    description:
      "Free & open-source warehouse of 400+ live theme websites. Preview, inspect, and build with AI agents.",
    images: ["/opengraph-image.svg"],
    creator: "@appository",
  },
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
  alternates: {
    canonical: "https://appository.pages.dev",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#3B82F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1117" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${outfit.className} bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#F0F6FC] antialiased selection:bg-blue-500 selection:text-white transition-colors duration-200`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
