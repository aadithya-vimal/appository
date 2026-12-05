import { getThemeBySlug, getThemeFact } from "@/data/themes";
import { computeThemeDesignTokens, type ThemeDesignTokens, type AestheticArchetype } from "./themeTokensCore";

export type { ThemeDesignTokens, AestheticArchetype };

export function resolveThemeDesignSystem(slug: string): ThemeDesignTokens {
  const theme = getThemeBySlug(slug);
  const fact = getThemeFact(slug);
  return computeThemeDesignTokens({
    slug,
    name: theme?.name,
    category: theme?.category,
    summary: theme?.description,
    fact,
  });
}
