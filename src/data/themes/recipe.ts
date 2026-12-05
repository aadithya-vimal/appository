// Builds detailed, prompt-engineered CanonicalTheme records and AI Recipes
// from taxonomy identity, extracted component facts, and resolved design tokens.

import type { TaxonomyThemeItem } from "./catalogue-taxonomy";
import type { ThemeFact } from "./theme-facts";
import type { AIRecipe, CanonicalTheme, ThemeModifier } from "@/types/theme";
import { glassmorphismOverrides } from "./glassmorphism";
import {
  computeThemeDesignTokens,
  type AestheticArchetype,
  type ThemeDesignTokens,
} from "@/components/themes/shared/themeTokensCore";
import { resolveDomainProfile, type DomainProfile } from "@/components/themes/shared/themeDomainContent";

function categoryLabel(item: TaxonomyThemeItem): string {
  return item.category.replace(/^\d+\.\s*/, "").toLowerCase();
}

function prettifyToken(token: string): string {
  if (!token.startsWith("#")) return token.replace(/-/g, " ");
  const n = parseInt(token.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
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
    if (primary === "monospace") return "monospace (`font-mono`), heavy uppercase tracking (-0.02em to +0.18em labels)";
    if (primary === "serif") return "serif (`font-serif`), editorial weight contrast & measured optical leading";
    return "sans-serif (`font-sans`), bold/extrabold display hierarchy with tight tracking";
  }
  if (primary === "monospace") return "same monospace stack at `text-xs`/`text-sm` with tabular numerals";
  if (primary === "serif") return "serif prose (`leading-relaxed`) paired with sans/mono micro-labels";
  return "clean sans-serif body at `text-xs`/`text-sm` (`leading-relaxed`) with mono metadata tags";
}

function gridLabel(f: ThemeFact): string {
  const max = f.gridColumns.length ? Math.max(...f.gridColumns) : 3;
  return `12-column hero split + up to ${max}-column feature/tier grids, collapsing to 1 column on <=767px mobile`;
}

function archetypeRecipes(t: ThemeDesignTokens): {
  surfaceRule: string;
  cardRecipe: string;
  primaryBtnRecipe: string;
  secondaryBtnRecipe: string;
  inputRecipe: string;
  navRecipe: string;
  antiPatterns: string[];
} {
  const map: Record<
    AestheticArchetype,
    {
      surfaceRule: string;
      cardRecipe: string;
      primaryBtnRecipe: string;
      secondaryBtnRecipe: string;
      inputRecipe: string;
      navRecipe: string;
      antiPatterns: string[];
    }
  > = {
    brutalist: {
      surfaceRule: `Hard ${t.borderWidth} solid borders (${t.border}), sharp ${t.radiusPx}px corners, and zero-blur offset block shadow (${t.shadow}).`,
      cardRecipe: `bg-[${t.surface}] text-[${t.fg}] border-2 border-[${t.border}] rounded-[${t.radiusPx}px] shadow-[${t.shadow}] p-6`,
      primaryBtnRecipe: `bg-[${t.accent}] text-[${t.accentFg}] border-2 border-[${t.fg}] font-black uppercase text-xs px-4 py-2 shadow-[3px_3px_0px_${t.fg}] active:translate-x-0.5 active:translate-y-0.5`,
      secondaryBtnRecipe: `bg-transparent text-[${t.fg}] border-2 border-[${t.border}] font-bold uppercase text-xs px-3.5 py-2`,
      inputRecipe: `bg-[${t.bg}] text-[${t.fg}] border-2 border-[${t.border}] rounded-[${t.radiusPx}px] px-3.5 py-2.5 text-sm focus:outline-none`,
      navRecipe: `sticky top-0 z-40 border-2 border-[${t.border}] bg-[${t.navBg}] shadow-[${t.shadow}] px-4 py-2.5`,
      antiPatterns: [
        "No backdrop-blur, frosted glass panels, or soft diffused shadows.",
        "No large pill-rounded SaaS cards — preserve crisp structural edges and high-contrast ink borders.",
      ],
    },
    neumorphic: {
      surfaceRule: `Extruded tactile surfaces sharing ground tone (${t.bg}) with dual opposite-corner light/ambient shadows (${t.shadow}).`,
      cardRecipe: `bg-[${t.bg}] text-[${t.fg}] rounded-[${t.radiusPx}px] shadow-[${t.shadow}] border border-[${t.border}] p-6`,
      primaryBtnRecipe: `bg-[${t.accent}] text-[${t.accentFg}] rounded-[10px] px-4 py-2 text-xs font-semibold shadow-sm`,
      secondaryBtnRecipe: `bg-[${t.bg}] text-[${t.fg}] rounded-[10px] px-3.5 py-2 text-xs font-medium shadow-[${t.shadow}]`,
      inputRecipe: `bg-[${t.bg}] text-[${t.fg}] rounded-[10px] px-3.5 py-2.5 text-sm shadow-inner border border-[${t.border}] focus:outline-none`,
      navRecipe: `sticky top-0 z-40 rounded-[16px] bg-[${t.navBg}] shadow-[${t.shadow}] px-4 py-2.5`,
      antiPatterns: [
        "No harsh solid black borders or flat 0px brutalist drop shadows.",
        "Do not break the unified extruded material plane with clashing high-opacity overlays.",
      ],
    },
    glass: {
      surfaceRule: `Translucent frosted planes (${t.surface}) with backdrop-filter: blur(18px), 1px specular border (${t.border}), and optical depth shadow.`,
      cardRecipe: `bg-[${t.surface}] text-[${t.fg}] backdrop-blur-xl border border-[${t.border}] rounded-[${t.radiusPx}px] shadow-[${t.shadow}] p-6`,
      primaryBtnRecipe: `bg-[${t.accent}] text-[${t.accentFg}] rounded-[10px] px-4 py-2 text-xs font-semibold shadow-[0_0_20px_${t.accent}55] hover:opacity-90`,
      secondaryBtnRecipe: `bg-white/5 hover:bg-white/10 text-[${t.fg}] border border-[${t.border}] rounded-[10px] px-3.5 py-2 text-xs font-medium`,
      inputRecipe: `bg-white/5 text-[${t.fg}] border border-[${t.border}] rounded-[10px] px-3.5 py-2.5 text-sm backdrop-blur-md focus:outline-none`,
      navRecipe: `sticky top-0 z-40 rounded-[16px] bg-[${t.navBg}] backdrop-blur-xl border border-[${t.border}] shadow-[${t.shadow}] px-4 py-2.5`,
      antiPatterns: [
        "No flat opaque gray cards that block the ambient background gradient/orbs.",
        "Never use position: fixed on the navbar inside preview containers — always use sticky top-0 with overflow-x-clip.",
      ],
    },
    terminal: {
      surfaceRule: `Monospace technical surfaces (${t.surface}) bounded by crisp 1px signal borders (${t.border}) and subtle phosphor glow (${t.shadow}).`,
      cardRecipe: `bg-[${t.surface}] text-[${t.fg}] font-mono border border-[${t.border}] rounded-[${t.radiusPx}px] shadow-[${t.shadow}] p-6`,
      primaryBtnRecipe: `bg-[${t.accent}] text-[${t.accentFg}] font-mono font-bold uppercase text-xs px-4 py-2 rounded-[2px]`,
      secondaryBtnRecipe: `bg-transparent text-[${t.fg}] border border-[${t.border}] font-mono uppercase text-xs px-3.5 py-2 rounded-[2px]`,
      inputRecipe: `bg-[${t.bg}] text-[${t.fg}] font-mono border border-[${t.border}] rounded-[2px] px-3.5 py-2.5 text-xs focus:outline-none`,
      navRecipe: `sticky top-0 z-40 bg-[${t.navBg}] border border-[${t.border}] rounded-[2px] font-mono px-4 py-2.5`,
      antiPatterns: [
        "No humanist serif typography or bubbly pastel rounded-3xl consumer cards.",
        "Keep data density crisp with tabular alignment and explicit status readouts.",
      ],
    },
    editorial: {
      surfaceRule: `Print-inspired publication planes (${t.surface}) with restrained 1px hairline rules (${t.border}), sharp ${t.radiusPx}px corners, and zero heavy drop shadows.`,
      cardRecipe: `bg-[${t.surface}] text-[${t.fg}] font-serif border border-[${t.border}] rounded-[${t.radiusPx}px] p-6`,
      primaryBtnRecipe: `bg-[${t.accent}] text-[${t.accentFg}] font-sans uppercase tracking-wider text-xs font-semibold px-4 py-2 rounded-[${t.radiusPx}px]`,
      secondaryBtnRecipe: `bg-transparent text-[${t.fg}] border border-[${t.border}] font-sans uppercase tracking-wider text-xs px-3.5 py-2`,
      inputRecipe: `bg-[${t.bg}] text-[${t.fg}] border border-[${t.border}] rounded-[${t.radiusPx}px] px-3.5 py-2.5 text-sm focus:outline-none`,
      navRecipe: `sticky top-0 z-40 bg-[${t.navBg}] border-b border-[${t.border}] px-4 py-2.5`,
      antiPatterns: [
        "No neon glow shadows, cyberpunk scanlines, or glossy glassmorphism overlays.",
        "Preserve generous whitespace, literary cadence, and restrained hairline separation.",
      ],
    },
    swiss: {
      surfaceRule: `Mathematical grid planes (${t.surface}) with strict 1px structural rules (${t.border}), 0–2px corners, and zero drop shadows.`,
      cardRecipe: `bg-[${t.surface}] text-[${t.fg}] border border-[${t.border}] rounded-[${t.radiusPx}px] p-6`,
      primaryBtnRecipe: `bg-[${t.accent}] text-[${t.accentFg}] uppercase tracking-wider text-xs font-bold px-4 py-2 rounded-[2px]`,
      secondaryBtnRecipe: `bg-transparent text-[${t.fg}] border border-[${t.border}] uppercase tracking-wider text-xs font-bold px-3.5 py-2`,
      inputRecipe: `bg-[${t.bg}] text-[${t.fg}] border border-[${t.border}] rounded-[2px] px-3.5 py-2.5 text-sm focus:outline-none`,
      navRecipe: `sticky top-0 z-40 bg-[${t.navBg}] border border-[${t.border}] px-4 py-2.5`,
      antiPatterns: [
        "No centered decorative flourishes or soft blur gradients.",
        "Enforce flush-left alignment, objective hierarchy, and mathematical spacing.",
      ],
    },
    product: {
      surfaceRule: `Clean layered product cards (${t.surface}) with ${t.radiusPx}px corners, 1px hairline border (${t.border}), and balanced elevation (${t.shadow}).`,
      cardRecipe: `bg-[${t.surface}] text-[${t.fg}] border border-[${t.border}] rounded-[${t.radiusPx}px] shadow-[${t.shadow}] p-6`,
      primaryBtnRecipe: `bg-[${t.accent}] text-[${t.accentFg}] rounded-[${Math.min(t.radiusPx, 10)}px] px-4 py-2 text-xs font-semibold hover:opacity-90`,
      secondaryBtnRecipe: `bg-[${t.surfaceAlt}] text-[${t.fg}] border border-[${t.border}] rounded-[${Math.min(t.radiusPx, 10)}px] px-3.5 py-2 text-xs font-medium`,
      inputRecipe: `bg-[${t.bg}] text-[${t.fg}] border border-[${t.border}] rounded-[${Math.min(t.radiusPx, 10)}px] px-3.5 py-2.5 text-sm focus:outline-none`,
      navRecipe: `sticky top-0 z-40 rounded-[${Math.min(t.radiusPx, 16)}px] bg-[${t.navBg}] border border-[${t.border}] shadow-[${t.shadow}] px-4 py-2.5`,
      antiPatterns: [
        "Do not invent off-palette brand gradients or mismatched dark/light card surfaces.",
        "Avoid unguarded multi-column grids that overflow below 640px.",
      ],
    },
  };
  return map[t.archetype];
}

function buildRawPrompt(item: TaxonomyThemeItem, f: ThemeFact, t: ThemeDesignTokens, d: DomainProfile): string {
  const recipes = archetypeRecipes(t);
  const sectionHeadings = f.headings.slice(0, 6).map((h) => `"${h}"`).join(", ");
  const navSpec = d.navLinks.map((l) => `${l.label} (${l.href})`).join(", ");
  const controlSpec = d.controls.map((c) => `${c.label} (${c.min}–${c.max}${c.unit})`).join(", ");
  const tierSpec = d.tiers.map((tr) => `${tr.name} (${tr.priceAnnual}/${tr.period})`).join(" | ");

  return `<role>
You are a Principal Frontend Design Engineer specializing in React 18+, TypeScript, Tailwind CSS v3, and domain-authentic visual systems. Build a complete, production-ready, zero-overflow implementation of the "${item.name}" theme (\`${item.slug}\`) for ${categoryLabel(item)}.
</role>

<context>
- Theme Identity: ${item.name} (${t.styleLabel} · Archetype: ${t.archetype} · Layout Grammar: \`${d.layoutVariant}\`)
- Polarity: ${t.isDark ? "Dark mode ground" : "Light mode ground"} (${t.bg})
- Domain Opening Headline: "${f.heroHeadline}"
- Domain Lede: "${t.lede}"
- Key Section Concepts: ${sectionHeadings || item.name}
</context>

<design_tokens>
Define these exact CSS custom properties on the theme root and stay strictly within this verified palette (measured WCAG ${t.contrast}:1 · ${t.contrastGrade}):
\`\`\`css
:root[data-theme="${item.slug}"] {
  --bg: ${t.bg};
  --surface: ${t.surface};
  --surface-alt: ${t.surfaceAlt};
  --fg: ${t.fg};
  --muted: ${t.muted};
  --accent: ${t.accent};
  --accent-fg: ${t.accentFg};
  --secondary: ${t.secondary};
  --border: ${t.border};
  --border-width: ${t.borderWidth};
  --radius: ${t.radiusPx}px;
  --shadow: ${t.shadow};
  --font-family: ${t.fontLabel};
}
\`\`\`
- Palette Hexes: ${t.palette.join(", ")}
- Surface Physics: ${recipes.surfaceRule}
- Typography Stack: \`${t.fontClass}\` — Display: ${fontLabel(f, "display")}; Body: ${fontLabel(f, "body")}.
</design_tokens>

<component_recipes>
Apply these concrete visual patterns consistently across every section using the \`${d.layoutVariant}\` layout grammar:
- Sticky Navbar: \`${recipes.navRecipe}\`
- Surface Card: \`${recipes.cardRecipe}\`
- Primary CTA Button: \`${recipes.primaryBtnRecipe}\`
- Secondary Action / Pill: \`${recipes.secondaryBtnRecipe}\`
- Input Field: \`${recipes.inputRecipe}\`
</component_recipes>

<architecture_and_sections>
Implement a cohesive, domain-authentic experience (NOT a generic SaaS template!) with \`overflow-x-clip\` on the root container and these exact 8 sections tailored to **${item.name}**:
1. **Sticky Domain Navbar**: Brand badge left, links [${navSpec}] center, \`${d.navCta}\` modal button right. Use a \`ResizeObserver\` on \`<header>\` (\`containerWidth >= 700\`) so inline links collapse cleanly into an accessible drawer (\`aria-expanded\`).
2. **Hero & Domain Showcase (\`#hero\`)**: Domain-authentic masthead, display \`<h1>\` leading with "${f.heroHeadline}", lede copy, and the signature interactive centerpiece for ${item.name}.
3. **Interactive Domain Workbench (\`#studio\` — "${d.studioTitle}")**: 2-column \`grid-cols-1 lg:grid-cols-12\` (\`min-w-0\` on both columns) with tabs [${d.studioTabs.join(", ")}]:
   - Left (\`lg:col-span-4\`): Interactive controls for ${controlSpec}, palette accent swatches \`[${t.palette.join(", ")}]\`, and Reset.
   - Right (\`lg:col-span-8\`): Live specimen card ("${d.specimenStatus}"), domain telemetry, and copyable export manifest (\`${d.exportHeader}\`).
4. **Domain Catalog / Index (\`#features\` — "${d.featuresTitle}")**: Category filter [${d.featureCategories.map((c) => c.label).join(", ")}] controlling 6 domain-specific items (${d.cards.map((c) => c.title).join(", ")}) rendered in the \`${d.layoutVariant}\` grammar.
5. **Domain Telemetry & Standards (\`#metrics\` — "${d.metricsTitle}")**: Specification checklist paired with 2x2 metrics [${d.statTiles.map((s) => `${s.label}: ${s.value}`).join(", ")}].
6. **Domain Editions / Reservations / Access (\`#tiers\` — "${d.tiersTitle}")**: Toggle [${d.cadenceLabels.join(" / ")}] + 3 options: ${tierSpec}.
7. **Closing Domain CTA (\`#cta\` — "${d.ctaTitle}")**: Input (\`${d.ctaPlaceholder}\`) + "${d.ctaButton}" submission opening the modal.
8. **Multi-Column Footer + Accessible Modal**: 4-column responsive footer (${d.footerCol1Title} / ${d.footerCol2Title} / Appository) + \`role="dialog" aria-modal="true"\` modal ("${d.modalTitle}") supporting \`Escape\` and backdrop dismissal.
</architecture_and_sections>

<responsive_and_a11y_contract>
- Responsive Breakpoints: Support both real viewport widths AND container-driven mobile viewports (\`390px\`). Never let multi-column grids, \`w-72\`+\` inputs, \`<table>\` elements (always wrap in \`overflow-x-auto\`), or oversized \`text-6xl\`–\`text-9xl\` headings exceed \`100%\` container width.
- Grid/Flex Containment: Add \`min-w-0\` on all grid/flex text columns and \`flex-shrink-0 whitespace-nowrap\` on buttons/badges so labels never wrap mid-word.
- Contrast & Semantics: Maintain >= 4.5:1 contrast for all body and muted text against both \`--bg\` and \`--surface\`. Use semantic landmarks (\`<header>\`, \`<nav>\`, \`<main>\`, \`<section>\`, \`<footer>\`).
</responsive_and_a11y_contract>

<negative_constraints>
${recipes.antiPatterns.map((a) => `- ${a}`).join("\n")}
- Never replace domain terminology (${item.name}) with generic SaaS boilerplate ("Production Studio", "Design Tokens") unless the theme itself is a UI design system.
- Never use \`position: fixed\` on navbars or sidebars (it escapes embedded preview containers).
</negative_constraints>

<verification_checklist>
Before finalizing your output, verify:
1. TypeScript compiles cleanly (\`tsc --noEmit\`) with zero missing imports or \`any\` escapes.
2. At \`390px\` mobile width and \`768px\` tablet width, \`document.documentElement.scrollWidth <= document.documentElement.clientWidth\` (zero horizontal scroll).
3. All interactive states work: navbar drawer toggle, workbench tabs/controls/swatches, category filters, cadence toggle, CTA submit, and modal open/ESC close.
</verification_checklist>`;
}

export function buildAIRecipe(item: TaxonomyThemeItem, f: ThemeFact): AIRecipe {
  const t = computeThemeDesignTokens({
    slug: item.slug,
    name: item.name,
    category: item.category,
    summary: item.summary,
    fact: f,
  });
  const d = resolveDomainProfile(t);
  const recipes = archetypeRecipes(t);
  const paletteList = t.palette.join(", ");
  const sectionCount = Math.max(f.headings.length, 6);

  const philosophy =
    `${item.name} applies a ${t.styleLabel.toLowerCase()} visual system (${t.archetype} archetype, \`${d.layoutVariant}\` layout) tailored to ${categoryLabel(item)}. ` +
    `Anchored on "${f.heroHeadline}" — "${t.lede.slice(0, 140)}${t.lede.length > 140 ? "…" : ""}" — ` +
    `every section from navbar (${d.navLinks.map((l) => l.label).join(" / ")}) to ${d.tiersEyebrow.toLowerCase()} uses authentic ${item.name} domain language (${t.contrast}:1 ${t.contrastGrade} contrast on ${t.bg}).`;

  const visualDirection =
    `${prettifyToken(t.accent)} primary accent (${t.accent}) and ${prettifyToken(t.fg)} foreground (${t.fg}) on a ${prettifyToken(t.bg)} ${t.isDark ? "dark" : "light"} ground (${t.bg}). ` +
    `Verified palette: ${paletteList}. Geometry uses ${t.radiusPx}px corner radius, ${t.borderWidth} borders (${t.border}), and ${t.archetype} elevation (${t.shadow === "none" ? "flat rules, zero drop shadow" : t.shadow}).`;

  const surfaceColors = t.palette.filter((c) => c !== t.bg && c !== t.fg && c !== t.accent).slice(0, 3);

  return {
    designPhilosophy: philosophy,
    visualDirection,
    colorSystem: {
      background: `${t.bg} — ${t.isDark ? "dark ground" : "light ground"} (--bg)`,
      foreground: `${t.fg} — ${t.contrast}:1 verified contrast (${t.contrastGrade}) (--fg); muted ${t.muted}`,
      surfaces: `${t.surface} primary card plane; ${t.surfaceAlt} nested control plane${surfaceColors.length ? ` · supporting palette ${surfaceColors.join(", ")}` : ""}`,
      accents: `${t.accent} (${prettifyToken(t.accent)}, button text ${t.accentFg}); secondary ${t.secondary}`,
      borders: `${t.borderWidth} solid ${t.border} — ${recipes.surfaceRule}`,
      glows: t.backdropBlur
        ? `backdrop-filter: blur(18px) with diffused ambient light fields`
        : t.archetype === "terminal"
        ? `subtle phosphor signal glow (${t.shadow})`
        : "none — clean opaque elevation and structural contrast",
      restrictions: [
        `Restrict all UI chrome to: ${paletteList}.`,
        t.isDark ? "Maintain dark-polarity grounds; never drop opaque white cards." : "Maintain light-polarity grounds; keep dark surfaces strictly for contrast badges/code.",
        ...recipes.antiPatterns,
      ],
    },
    typography: {
      display: fontLabel(f, "display"),
      body: fontLabel(f, "body"),
      hierarchy: `Hero "${f.heroHeadline}" → #studio Workbench → #features Primitives → #metrics Telemetry → #tiers Editions → #cta → Footer`,
      letterSpacing:
        t.fontClass === "font-mono"
          ? "wide uppercase micro-labels (tracking-wider/widest) with tight display headings"
          : t.fontClass === "font-serif"
          ? "classic editorial tracking with generous line-height (leading-relaxed)"
          : "tight display tracking (-0.025em) with balanced normal body tracking",
    },
    layout: {
      grid: gridLabel(f),
      spacing: "edge-to-edge sticky navbar, padded #hero stage, and space-y-16/24 vertical rhythm inside max-w-7xl containers",
      composition: `Sticky Navbar → Hero ("${f.heroHeadline}") → #studio Workbench → #features Grid → #metrics Band → #tiers Matrix → #cta Band → Multi-Column Footer`,
      density: sectionCount > 6 ? "comprehensive full-site density" : "balanced multi-section architecture",
    },
    surfaces: {
      backdropFilter: t.backdropBlur ? "backdrop-blur-xl (18px) on cards and sticky navbar" : "none — crisp opaque planes",
      transparency: t.backdropBlur ? `translucent ${t.surface} panels over ground` : "100% opaque surface fills for maximum legibility",
      borders: `${t.borderWidth} solid ${t.border}`,
      depth: `${t.archetype} elevation model (${t.shadow})`,
      specularReflections: t.archetype === "glass" ? "1px inset top specular edge highlight" : "none",
    },
    components: {
      navigation: recipes.navRecipe + " with ResizeObserver (>= 700px) collapsing to hamburger drawer",
      cards: recipes.cardRecipe,
      buttons: `Primary: ${recipes.primaryBtnRecipe} | Secondary: ${recipes.secondaryBtnRecipe}`,
      modals: `Accessible role="dialog" aria-modal="true" dialog with Escape & backdrop dismissal`,
      inputs: recipes.inputRecipe,
      dataSurfaces: "Interactive 3-tab Workbench (#studio), 2x2 Telemetry Grid (#metrics), and Cadence-toggled Tier Matrix (#tiers)",
    },
    interaction: {
      hoverBehavior: "subtle elevation/opacity feedback without layout shift; buttons keep whitespace-nowrap",
      motion: "smooth 150–200ms CSS transitions; scale-free layout stability on mobile",
      microinteractions: "ResizeObserver navbar collapse, live radius/border/depth sliders, palette swatch switcher, CSS copy, category filter, billing toggle, modal flow",
      scroll: "native document scroll with sticky top-0 navbar inside overflow-x-clip root",
    },
    responsiveBehavior: {
      mobile: "1-column stack (<=767px & container <700px), clamped display headlines (1.75rem–2.5rem), min-w-0 grid/flex children, hamburger nav drawer",
      tablet: "2-column feature/tier grids (768px), compact nav drawer below 700px",
      desktop: "full 12-column studio/metrics splits, 3-column feature & tier matrices, inline anchor navigation",
    },
    accessibility: [
      `Foreground/ground contrast verified at ${t.contrast}:1 (${t.contrastGrade}); muted text guarded >= 4.5:1.`,
      "Hamburger toggle exposes aria-expanded; dialog uses role='dialog' aria-modal='true' and Escape key dismissal.",
      "Every data table is wrapped in overflow-x-auto; buttons never break mid-word.",
    ],
    avoid: [
      ...recipes.antiPatterns,
      "Never use position: fixed on navbars (breaks embedded viewports) or overflow-x-hidden on sticky ancestors.",
      "Never leave unguarded multi-column grids or fixed pixel widths (w-72+) on mobile.",
    ],
    rawPrompt: buildRawPrompt(item, f, t, d),
  };
}

function buildModifiers(f: ThemeFact, t: ThemeDesignTokens): ThemeModifier[] {
  const mods: ThemeModifier[] = [
    { category: "Color", name: "Background", value: t.bg },
    { category: "Color", name: "Foreground", value: `${t.fg} (${t.contrast}:1)` },
    { category: "Color", name: "Accent", value: t.accent },
    { category: "Typography", name: "Primary font", value: t.fontLabel },
    { category: "Geometry", name: "Corner radius", value: `${t.radiusPx}px` },
    { category: "Depth", name: "Archetype", value: t.archetype },
  ];
  if (f.gridColumns.length) {
    mods.push({ category: "Geometry", name: "Grid", value: f.gridColumns.map((c) => `${c}-col`).join(" / ") });
  }
  return mods;
}

function useCasesFor(f: ThemeFact, item: TaxonomyThemeItem): string[] {
  const cases: string[] = [
    `${categoryLabel(item)} flagship sites`,
    "interactive design system showcases",
    "SaaS & product marketing",
    "AI-generated multi-section apps",
  ];
  if (f.flags.hasTable) cases.splice(1, 0, "data-dense operational dashboards");
  return cases.slice(0, 4);
}

export function buildCanonicalTheme(item: TaxonomyThemeItem, f: ThemeFact): CanonicalTheme {
  const override = glassmorphismOverrides[item.slug];
  const t = computeThemeDesignTokens({
    slug: item.slug,
    name: item.name,
    category: item.category,
    summary: item.summary,
    fact: f,
  });

  return {
    id: item.id,
    name: item.name,
    slug: item.slug,
    category: item.category,
    categoryNumber: item.categoryNumber,
    description:
      override?.description ??
      `${item.name} — ${t.styleLabel.toLowerCase()} theme (${t.contrast}:1 ${t.contrastGrade}). ${
        f.lede ? f.lede.slice(0, 160) : `Leads with "${f.heroHeadline}".`
      }`,
    philosophy:
      override?.philosophy ??
      `${t.styleLabel} (${t.archetype}) architecture for ${categoryLabel(item)}, built with verified tokens, interactive token workbench, and responsive multi-section layout.`,
    tags: item.tags,
    status: "implemented",
    archetype: t.styleLabel,
    visualTokens: {
      background: t.bg,
      foreground: t.fg,
      accent: t.accent,
      palette: t.palette,
      fonts: {
        display: f.fonts[0] ?? "sans-serif",
        body: f.fonts[0] ?? "sans-serif",
      },
    },
    modifiers: buildModifiers(f, t),
    context: {
      application: `${item.name} showcase`,
      archetype: t.styleLabel,
      recommendedUseCases: useCasesFor(f, item),
    },
    relatedThemes: [],
    aiRecipe: override?.aiRecipe ?? buildAIRecipe(item, f),
  };
}
