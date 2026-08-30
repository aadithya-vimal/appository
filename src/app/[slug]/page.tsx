import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getThemeBySlug } from "@/data/themes";
import { TAXONOMY_THEMES } from "@/data/themes/catalogue-taxonomy";
import { ThemeRenderer } from "@/components/themes/ThemeRenderer";

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return TAXONOMY_THEMES.map((theme) => ({
    slug: theme.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const theme = getThemeBySlug(params.slug);
  if (!theme) {
    return {
      title: "Theme Not Found — Appository",
    };
  }

  return {
    title: `${theme.name} — Appository Theme Warehouse`,
    description: theme.description,
  };
}

export default function StandaloneThemePage({ params }: PageProps) {
  const theme = getThemeBySlug(params.slug);

  if (!theme) {
    notFound();
  }

  return (
    <div className="w-full min-h-screen">
      <ThemeRenderer theme={theme} isStandalone={true} />
    </div>
  );
}
