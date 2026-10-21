// Builds honest, per-theme CanonicalTheme records from taxonomy identity
// plus facts extracted from the real shipped component (see
// scripts/generate-theme-data.mjs -> theme-facts.ts).

import type { TaxonomyThemeItem } from "./catalogue-taxonomy";
import type { ThemeFact } from "./theme-facts";
import type { AIRecipe, CanonicalTheme, ThemeModifier } from "@/types/theme";
import { glassmorphismOverrides } from "./glassmorphism";

function categoryLabel(item: TaxonomyThemeItem): string {
  return item.category.replace(/^\d+\.\s*/, "").toLowerCase();
}

function prettifyToken(token: string): string {
  if (!token.startsWith("#")) return token.replace(/-/g, " ");
  const n = parseInt(token.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  if (max < 40) return "near-black";
  if (min > 220) return "near-white";
  if (max - min < 25) return max > 150 ? "soft gray" : "charcoal";
  let hue: string;
  if (r >= g && r >= b) hue = g > b ? "amber" : "magenta";
  else if (g >= r && g >= b) hue = b / Math.max(g, 1) > 0.55 ? "cyan" : "green";
  else hue = r > g ? "violet" : "blue";
  const sat = Math.round(((max - min) / max) * 100);
  return sat > 60 ? `vivid ${hue}` : sat > 30 ? hue : `muted ${hue}`;
}

function fontLabel(f: ThemeFact, kind: "display" | "body"): string {
  const primary = f.fonts[0] ?? "sans-serif";
  if (kind === "display") {
    if (primary === "monospace") return "monospace (font-mono), heavy uppercase tracking for headlines";
    if (primary === "serif") return "serif (font-serif) for display headlines";
    return "sans-serif (font-sans) with bold weight contrast for headlines";
  }
  if (primary === "monospace") return "same monospace stack as display, smaller optical size";
  if (primary === "serif") return "serif body with sans fallback for UI labels";
  return "sans-serif body at text-xs/text-sm sizes";
}

function gridLabel(f: ThemeFact): string {
  if (f.gridColumns.length === 0) return "single-column stack (no CSS grid)";
  const max = Math.max(...f.gridColumns);
  const collapses = f.usesViewportHook || f.responsive.sm > 0 || f.responsive.md > 0;
  return `up to ${max}-column grid (grid-cols-${max})${collapses ? ", collapsing toward one column on narrow viewports" : ""}`;
}

function buildRawPrompt(item: TaxonomyThemeItem, f: ThemeFact): string {
  const lines = [
    `Recreate the "${item.name}" theme (${item.slug}) — a ${f.style.toLowerCase()} page for ${categoryLabel(item)}.`,
    ``,
    `PALETTE (from the shipped implementation):`,
    `  background: ${f.background}${f.isDarkBg ? " (dark)" : " (light)"}`,
    `  foreground: ${f.foreground}`,
    `  accent: ${f.accent}`,
    `  full palette: ${f.palette.join(", ")}`,
    f.tailwindColors.length ? `  tailwind tokens in use: ${f.tailwindColors.join(", ")}` : null,
    ``,
    `TYPOGRAPHY: ${f.fonts.join(" + ")} — ${fontLabel(f, "display")}.`,
    ``,
    `STRUCTURE: ${f.flags.hasHeader ? "header" : ""}${f.flags.hasNav ? " + nav" : ""}${f.flags.hasHeader || f.flags.hasNav ? " + " : ""}hero leading with "${f.heroHeadline}", then content sections${f.headings.length > 1 ? ` (${f.headings.slice(1, 4).map((h) => `"${h}"`).join(", ")})` : ""}${f.flags.hasFooter ? ", footer" : ""}.`,
    `LAYOUT: ${gridLabel(f)}.`,
    f.flags.hasPricing ? `Include a pricing surface with plan tiers.\n` : "",
    f.flags.hasTable ? `Include a data table.\n` : "",
    f.flags.hasForm ? `Include form inputs.\n` : "",
    f.flags.hasModal ? `Include a modal dialog driven by component state.\n` : "",
    `INTERACTION: ${f.interaction.useState} state hook${f.interaction.useState === 1 ? "" : "s"}, ${f.interaction.onClick} click handlers, ${f.interaction.hoverClasses} hover styles, ${f.interaction.transitionClasses} transitions${f.interaction.animationClasses ? `, ${f.interaction.animationClasses} keyframe animations` : ""}.`,
    `RESPONSIVE: ${f.responsive.sm} sm / ${f.responsive.md} md / ${f.responsive.lg} lg / ${f.responsive.xl} xl utility variants${f.usesViewportHook ? "; component reads viewport context (useViewport) to swap grid density" : ""}.`,
    `SURFACES: ${f.surface.backdropBlur} backdrop-blur, ${f.surface.gradients} gradients, ${f.surface.shadows} shadows, ${f.surface.borders} border utilities, ${f.surface.rounded} rounded utilities.`,
    f.contrast ? `CONTRAST: measured ${f.contrast}:1 between background and foreground (${f.contrastGrade}).` : "",
    ``,
    `Do not invent additional brand colors — stay within the palette above. Keep the ${f.style.toLowerCase()} character; do not flatten it into a generic product page.`,
  ];
  return lines.filter((l) => l !== null).join("\n");
}

export function buildAIRecipe(item: TaxonomyThemeItem, f: ThemeFact): AIRecipe {
  const paletteList = f.palette.slice(0, 6).join(", ");
  const sectionCount = Math.max(f.headings.length, 1);

  const philosophy =
    `${item.name} is a ${f.style.toLowerCase()} treatment for ${categoryLabel(item)}. ` +
    (f.lede
      ? `Its own copy opens with "${f.lede.slice(0, 140)}${f.lede.length > 140 ? "…" : ""}". `
      : `It leads with the headline "${f.heroHeadline}". `) +
    `The page is built from ${sectionCount} headed section${sectionCount === 1 ? "" : "s"} at ${f.lines} lines of component code, ` +
    `using ${f.fonts[0] ?? "sans"} typography on a ${prettifyToken(f.background.startsWith("#") ? f.background : "#888888")} ground.`;

  const visualDirection =
    `${prettifyToken(f.accent)} accent (${f.accent}) against ${f.background} with ${f.foreground} text. ` +
    `Palette actually used in code: ${paletteList}${f.palette.length > 6 ? ", …" : ""}. ` +
    `Geometry reads as ${f.surface.rounded > 15 ? "softly rounded" : f.surface.rounded > 5 ? "moderately rounded" : "sharp-cornered"} ` +
    `(${f.surface.rounded} rounded utilities) with ${f.surface.shadows > 8 ? "heavy layered shadows" : f.surface.shadows > 0 ? "restrained shadows" : "no shadows"}.`;

  const surfaceColors = f.palette.filter((c) => c !== f.background && c !== f.foreground && c !== f.accent).slice(0, 2);

  return {
    designPhilosophy: philosophy,
    visualDirection,
    colorSystem: {
      background: `${f.background}${f.isDarkBg ? " — dark ground" : " — light ground"}`,
      foreground: `${f.foreground}${f.contrast ? ` — ${f.contrast}:1 contrast (${f.contrastGrade})` : ""}`,
      surfaces: surfaceColors.length ? surfaceColors.join(", ") : "same as background — no separate surface tone",
      accents: `${f.accent} (${prettifyToken(f.accent)})`,
      borders:
        f.surface.borders > 0
          ? `${f.surface.borders} border utilities; tones drawn from palette (${f.palette.slice(0, 3).join(", ")})`
          : "borderless — separation by spacing and contrast only",
      glows:
        f.surface.backdropBlur > 0
          ? `${f.surface.backdropBlur} backdrop-blur layers + ${f.surface.blur} blur utilities create ambient glow`
          : f.surface.gradients > 4
          ? `${f.surface.gradients} gradient fills act as ambient light`
          : "none — flat opaque surfaces",
      restrictions: [
        `Stay within: ${paletteList}.`,
        f.isDarkBg ? "Do not introduce light-mode surfaces." : "Do not invert to a dark ground.",
        ...(f.surface.backdropBlur === 0 ? ["No backdrop blur / glass effects."] : []),
      ],
    },
    typography: {
      display: fontLabel(f, "display"),
      body: fontLabel(f, "body"),
      hierarchy: f.headings.length
        ? `Real headings in order: ${f.headings.slice(0, 4).map((h) => `"${h}"`).join(" → ")}`
        : `Single hero headline: "${f.heroHeadline}"`,
      letterSpacing: f.fonts[0] === "monospace" ? "uppercase micro-labels with wide tracking (tracking-wider/tight)" : "tight tracking on display, normal on body",
    },
    layout: {
      grid: gridLabel(f),
      spacing:
        f.surface.borders > 25
          ? "dense, bordered cells with compact padding (p-4/p-5 rhythm)"
          : f.lines > 180
          ? "generous vertical rhythm between full-width sections"
          : "compact single-screen composition",
      composition: [
        f.flags.hasHeader || f.flags.hasNav ? "header/nav" : null,
        `hero ("${f.heroHeadline}")`,
        `${sectionCount} content section${sectionCount === 1 ? "" : "s"}`,
        f.flags.hasFooter ? "footer" : null,
      ]
        .filter(Boolean)
        .join(" → "),
      density: f.lines > 200 ? "information-dense" : f.lines > 100 ? "balanced" : "sparse",
    },
    surfaces: {
      backdropFilter: f.surface.backdropBlur > 0 ? `${f.surface.backdropBlur} uses of backdrop-blur` : "none — opaque surfaces",
      transparency: f.surface.opacityLayers > 10 ? `alpha/opacity layering appears ${f.surface.opacityLayers}× (color/NN modifiers)` : "opaque — no alpha layering",
      borders: f.surface.borders > 0 ? `${f.surface.borders} border utilities` : "borderless",
      depth: f.surface.shadows > 0 ? `${f.surface.shadows} shadow utilities` : "flat — depth via contrast only",
      specularReflections: f.surface.gradients > 0 ? `${f.surface.gradients} gradient fills (no literal specular assets)` : "none",
    },
    components: {
      navigation: f.flags.hasNav ? "dedicated nav element" : f.flags.hasHeader ? "inline header bar" : "none — direct content entry",
      cards: f.gridColumns.length ? `card cells on ${gridLabel(f)}` : "stacked blocks, no card grid",
      buttons: f.interaction.onClick > 0 ? `${f.interaction.onClick} interactive click targets` : "static links only",
      modals: f.flags.hasModal ? "state-driven modal dialog present" : "none",
      inputs: f.flags.hasForm ? "form controls present" : "none — read-only page",
      dataSurfaces: f.flags.hasTable ? "data table" : f.flags.hasPricing ? "pricing table" : "none",
    },
    interaction: {
      hoverBehavior: f.interaction.hoverClasses > 0 ? `${f.interaction.hoverClasses} hover: styles (color/border shifts)` : "no hover styling — static",
      motion: f.interaction.animationClasses > 0 ? `${f.interaction.animationClasses} animate-* classes + ${f.interaction.transitionClasses} transitions` : `${f.interaction.transitionClasses} CSS transitions, no keyframes`,
      microinteractions: f.interaction.useState > 0 ? `${f.interaction.useState} React state hook(s) drive ${f.interaction.onClick} click-driven updates` : "fully static render",
      scroll: "native document scroll; no scroll-jacking",
    },
    responsiveBehavior: {
      mobile: f.usesViewportHook
        ? "useViewport() swaps grid to single column on mobile"
        : f.responsive.sm > 0
        ? `${f.responsive.sm} sm: variants handle small screens`
        : "fixed layout — no explicit small-screen handling",
      tablet: f.responsive.md > 0 ? `${f.responsive.md} md: variants` : "inherits mobile/desktop rules",
      desktop: f.responsive.lg > 0 ? `${f.responsive.lg} lg: variants; default canvas` : "default canvas sizing",
    },
    accessibility: [
      f.contrast
        ? `Background/foreground contrast measured at ${f.contrast}:1 (${f.contrastGrade} by WCAG).`
        : "Contrast not measurable from hex tokens alone.",
      ...(f.flags.hasForm ? ["Form controls require visible labels."] : []),
      ...(f.interaction.animationClasses > 0 ? ["Animations should respect prefers-reduced-motion."] : []),
      "Semantic heading order follows the extracted heading list.",
    ],
    avoid: [
      f.surface.backdropBlur === 0 ? "Glassmorphism / backdrop blur" : "Opaque flat cards that kill the layered light",
      f.fonts[0] === "monospace" ? "Serif or humanist display faces" : f.fonts[0] === "serif" ? "Monospace body copy" : "Novelty display fonts",
      `Any color outside: ${paletteList}`,
      "Generic SaaS dashboard chrome (gradients + purple + glass) unless already present above",
    ],
    rawPrompt: buildRawPrompt(item, f),
  };
}

function buildModifiers(f: ThemeFact): ThemeModifier[] {
  const mods: ThemeModifier[] = [
    { category: "Color", name: "Background", value: f.background },
    { category: "Color", name: "Foreground", value: f.foreground },
    { category: "Color", name: "Accent", value: f.accent },
  ];
  if (f.fonts[0]) mods.push({ category: "Typography", name: "Primary font", value: f.fonts[0] });
  if (f.gridColumns.length)
    mods.push({ category: "Geometry", name: "Grid", value: f.gridColumns.map((c) => `${c}-col`).join(" / ") });
  mods.push({ category: "Geometry", name: "Corner radius", value: f.surface.rounded > 15 ? "soft" : f.surface.rounded > 5 ? "moderate" : "sharp" });
  mods.push({ category: "Depth", name: "Shadows", value: f.surface.shadows > 8 ? "layered" : f.surface.shadows > 0 ? "restrained" : "flat" });
  if (f.surface.backdropBlur > 0)
    mods.push({ category: "Depth", name: "Backdrop blur", value: `${f.surface.backdropBlur} layers` });
  if (f.interaction.useState > 0)
    mods.push({ category: "Motion", name: "State hooks", value: `${f.interaction.useState} useState` });
  return mods;
}

function useCasesFor(f: ThemeFact, item: TaxonomyThemeItem): string[] {
  const cases: string[] = [`${categoryLabel(item)} landing pages`];
  if (f.flags.hasPricing) cases.push("pricing-driven product marketing");
  if (f.flags.hasTable) cases.push("data-heavy dashboards");
  if (f.flags.hasForm) cases.push("form-centric flows");
  if (f.flags.hasModal) cases.push("modal-driven interactions");
  if (f.interaction.useState > 2) cases.push("interactive demos");
  if (f.lines < 80) cases.push("compact one-pagers");
  return cases.slice(0, 4);
}

export function buildCanonicalTheme(item: TaxonomyThemeItem, f: ThemeFact): CanonicalTheme {
  const override = glassmorphismOverrides[item.slug];

  const base: CanonicalTheme = {
    id: item.id,
    name: item.name,
    slug: item.slug,
    category: item.category,
    categoryNumber: item.categoryNumber,
    description: override?.description ?? `${item.name} — ${f.style.toLowerCase()} theme. ${f.lede ? f.lede.slice(0, 160) : `Leads with "${f.heroHeadline}".`}`,
    philosophy: override?.philosophy ?? `${f.style} system for ${categoryLabel(item)}, built as a real React implementation and measured from its source.`,
    tags: item.tags,
    status: "implemented",
    archetype: f.style,
    visualTokens: {
      background: f.background,
      foreground: f.foreground,
      accent: f.accent,
      palette: f.palette,
      fonts: {
        display: f.fonts[0] ?? "sans-serif",
        body: f.fonts[0] ?? "sans-serif",
      },
    },
    modifiers: buildModifiers(f),
    context: {
      application: `${item.name} showcase`,
      archetype: f.style,
      recommendedUseCases: useCasesFor(f, item),
    },
    relatedThemes: [],
    aiRecipe: override?.aiRecipe ?? buildAIRecipe(item, f),
  };

  // Related: same category, different slug
  base.relatedThemes = [];
  return base;
}
