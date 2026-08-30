import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Appository — Visual Repository for AI Coding Agents",
    short_name: "Appository",
    description:
      "Free and open-source visual repository for developers building applications with AI coding agents. 400+ live theme websites.",
    start_url: "/",
    display: "standalone",
    background_color: "#0D1117",
    theme_color: "#3B82F6",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/favicon.ico",
        sizes: "32x32",
        type: "image/x-icon",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
    categories: ["design", "developer_tools", "productivity"],
    lang: "en",
    dir: "ltr",
    orientation: "any",
  };
}
