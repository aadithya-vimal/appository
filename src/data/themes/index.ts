// Theme data assembly: taxonomy identity + extracted facts + honest recipes.
// Facts come from the real components (scripts/generate-theme-data.mjs).

import type { CanonicalTheme } from "@/types/theme";
import { TAXONOMY_THEMES, TaxonomyThemeItem, CANONICAL_CATEGORIES } from "./catalogue-taxonomy";
import { THEME_FACTS, ThemeFact } from "./theme-facts";
import { buildCanonicalTheme } from "./recipe";

export { CANONICAL_CATEGORIES, TAXONOMY_THEMES };
export type { TaxonomyThemeItem, ThemeFact };

const themeCache = new Map<string, CanonicalTheme>();

export function getThemeBySlug(slug: string): CanonicalTheme | null {
  const cached = themeCache.get(slug);
  if (cached) return cached;

  const item = TAXONOMY_THEMES.find((t) => t.slug === slug);
  const fact = THEME_FACTS[slug];
  if (!item || !fact) return null;

  const theme = buildCanonicalTheme(item, fact);
  theme.relatedThemes = TAXONOMY_THEMES.filter((t) => t.category === item.category && t.slug !== slug)
    .slice(0, 4)
    .map((t) => t.slug);

  themeCache.set(slug, theme);
  return theme;
}

export function getAllTaxonomyThemes(): TaxonomyThemeItem[] {
  return TAXONOMY_THEMES;
}

export function getThemeFact(slug: string): ThemeFact | null {
  return THEME_FACTS[slug] ?? null;
}
