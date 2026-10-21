import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { ColorModeProvider } from "@/components/warehouse/ColorModeContext";
import { TAXONOMY_THEMES } from "@/data/themes/catalogue-taxonomy";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const THEME_COUNT = TAXONOMY_THEMES.length;
const description = `Warehouse of ${THEME_COUNT} live, responsive theme websites for AI coding agents. Preview, inspect the real source, and copy an AI recipe per theme.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://appository.pages.dev"),
  title: {
    default: "Appository — Theme Warehouse for AI Coding Agents",
    template: "%s — Appository",
  },
  description,
  applicationName: "Appository",
  keywords: ["appository", "theme warehouse", "AI coding agents", "tailwindcss", "next.js"],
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
    title: "Appository — Theme Warehouse for AI Coding Agents",
    description,
    images: [
      {
        url: "/opengraph-image.svg",
        width: 1200,
        height: 630,
        alt: "Appository — Theme Warehouse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Appository — Theme Warehouse for AI Coding Agents",
    description,
    images: ["/opengraph-image.svg"],
    creator: "@appository",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://appository.pages.dev",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.className} bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#F0F6FC] antialiased selection:bg-blue-600 selection:text-white`}
      >
        <ColorModeProvider>{children}</ColorModeProvider>
      </body>
    </html>
  );
}
