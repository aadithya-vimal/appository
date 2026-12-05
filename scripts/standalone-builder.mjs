import fs from "node:fs";
import path from "node:path";
import { resolveDomainProfile } from "../src/components/themes/shared/themeDomainCore.mjs";

const TAILWIND_HEX_FALLBACKS = {
  "slate-950": "#020617",
  "slate-900": "#0f172a",
  "slate-800": "#1e293b",
  "slate-700": "#334155",
  "slate-500": "#64748b",
  "slate-300": "#cbd5e1",
  "slate-100": "#f1f5f9",
  "zinc-950": "#09090b",
  "zinc-900": "#18181b",
  "zinc-800": "#27272a",
  "neutral-950": "#0a0a0a",
  "neutral-900": "#171717",
  "neutral-100": "#f5f5f5",
  "gray-950": "#030712",
  "gray-900": "#111827",
  "gray-100": "#f3f4f6",
  "cyan-500": "#06b6d4",
  "cyan-400": "#22d3ee",
  "blue-600": "#2563eb",
  "blue-500": "#3b82f6",
  "indigo-600": "#4f46e5",
  "indigo-500": "#6366f1",
  "purple-600": "#9333ea",
  "purple-500": "#a855f7",
  "emerald-500": "#10b981",
  "amber-500": "#f59e0b",
  "rose-500": "#f43f5e",
  "red-600": "#dc2626",
  "red-500": "#ef4444",
  "pink-500": "#ec4899",
  "teal-500": "#14b8a6",
  "orange-500": "#f97316",
};

function resolveHex(token, fallback) {
  if (!token) return fallback;
  if (/^#[0-9a-fA-F]{6}$/.test(token)) return token.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(token)) {
    return ("#" + token.slice(1).split("").map((c) => c + c).join("")).toLowerCase();
  }
  return TAILWIND_HEX_FALLBACKS[token] ?? fallback;
}

function hexToRgb(hex) {
  const clean = resolveHex(hex, "#111111").slice(1);
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relLuminance(hex) {
  const ch = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function contrastRatio(a, b) {
  const [l1, l2] = [relLuminance(a), relLuminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

function mixHex(a, b, weightB) {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const w = Math.max(0, Math.min(1, weightB));
  const toHex = (v) => Math.round(v).toString(16).padStart(2, "0");
  return `#${toHex(r1 * (1 - w) + r2 * w)}${toHex(g1 * (1 - w) + g2 * w)}${toHex(b1 * (1 - w) + b2 * w)}`;
}

function rgba(hex, alpha) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function detectArchetype(slug, fact, name, category) {
  const style = (fact?.style ?? "").toLowerCase();
  const s = `${slug} ${name ?? ""} ${category ?? ""}`.toLowerCase();
  if (/neumorph|clay|soft-ui|soft-cloud|pillow|plush/.test(s)) return "neumorphic";
  if (/brutal|maximal|sticker|zine|punk|comic|anti-ux|retro-50|retro-80|memphis/.test(s)) return "brutalist";
  if (style.includes("terminal") || style.includes("monospace") || /terminal|cyber|hacker|unix|bios|scada|cli|console/.test(s)) return "terminal";
  if (style.includes("luminous glass") || (fact?.surface.backdropBlur ?? 0) >= 2 || /glass|aurora|vision|spatial|holograph|frosted|liquid/.test(s)) return "glass";
  if (style.includes("editorial") || fact?.fonts[0] === "serif" || /editorial|luxury|magazine|literary|newspaper|book|wabi|couture/.test(s)) return "editorial";
  if (style.includes("swiss") || style.includes("flat bordered") || /swiss|minimal|bauhaus|typograph|grid/.test(s)) return "swiss";
  return "product";
}

export function computeTokensForItem(item, fact) {
  const slug = item.slug;
  const name = item.name ?? slug;
  const category = item.category?.replace(/^\d+\.\s*/, "") ?? "Design System";
  const summary = item.summary ?? `${name} design language.`;
  const isDark = fact?.isDarkBg ?? false;
  const bg = resolveHex(fact?.background, isDark ? "#0b0e14" : "#f8fafc");
  const rawFg = resolveHex(fact?.foreground, isDark ? "#f8fafc" : "#0f172a");
  const fg = contrastRatio(bg, rawFg) >= 4.5 ? rawFg : relLuminance(bg) < 0.35 ? "#f8fafc" : "#0f172a";
  const rawAccent = resolveHex(fact?.accent, isDark ? "#38bdf8" : "#2563eb");
  const accent = contrastRatio(bg, rawAccent) >= 2.2 ? rawAccent : isDark ? "#38bdf8" : "#2563eb";
  const accentFg = relLuminance(accent) > 0.42 ? "#0a0a0a" : "#ffffff";

  const palette = (fact?.palette ?? [])
    .map((c) => resolveHex(c, ""))
    .filter((c, i, arr) => Boolean(c) && arr.indexOf(c) === i);
  if (!palette.includes(bg)) palette.unshift(bg);
  if (!palette.includes(accent)) palette.push(accent);
  if (!palette.includes(fg)) palette.push(fg);

  const secondary =
    palette.find((c) => c !== bg && c !== fg && c !== accent && contrastRatio(bg, c) >= 2) ??
    mixHex(accent, fg, 0.35);
  const archetype = detectArchetype(slug, fact, name, category);
  const primaryFont = fact?.fonts[0] ?? "sans-serif";
  const fontClass = primaryFont === "monospace" ? "font-mono" : primaryFont === "serif" ? "font-serif" : "font-sans";
  const surface =
    archetype === "glass"
      ? rgba("#ffffff", isDark ? 0.06 : 0.72)
      : archetype === "neumorphic"
      ? bg
      : isDark
      ? mixHex(bg, "#ffffff", 0.06)
      : mixHex(bg, "#ffffff", 0.65);
  const surfaceAlt =
    archetype === "glass"
      ? rgba(isDark ? "#ffffff" : "#000000", 0.04)
      : isDark
      ? mixHex(bg, "#ffffff", 0.1)
      : mixHex(bg, "#000000", 0.04);

  let muted = mixHex(fg, bg, 0.25);
  if (contrastRatio(bg, muted) < 4.5) muted = mixHex(fg, bg, 0.12);
  if (contrastRatio(bg, muted) < 4.5) muted = fg;

  const border =
    archetype === "brutalist"
      ? fg
      : archetype === "terminal"
      ? rgba(accent, 0.45)
      : archetype === "glass"
      ? rgba(isDark ? "#ffffff" : "#0f172a", isDark ? 0.16 : 0.14)
      : archetype === "neumorphic"
      ? rgba(isDark ? "#ffffff" : "#000000", 0.06)
      : rgba(fg, isDark ? 0.18 : 0.14);
  const borderWidth = archetype === "brutalist" ? "2px" : "1px";
  const radiusPx =
    archetype === "brutalist" || archetype === "swiss" || archetype === "terminal"
      ? 2
      : archetype === "editorial"
      ? 4
      : archetype === "glass" || archetype === "neumorphic"
      ? 20
      : (fact?.surface.rounded ?? 0) > 12
      ? 16
      : 10;
  const shadow =
    archetype === "brutalist"
      ? `4px 4px 0px ${fg}`
      : archetype === "neumorphic"
      ? isDark
        ? `-6px -6px 14px ${rgba("#ffffff", 0.06)}, 6px 6px 14px ${rgba("#000000", 0.55)}`
        : `-6px -6px 14px rgba(255,255,255,0.85), 6px 6px 14px rgba(163,177,198,0.55)`
      : archetype === "glass"
      ? `0 16px 40px ${rgba("#000000", 0.35)}, inset 0 1px 0 0 ${rgba("#ffffff", 0.2)}`
      : archetype === "terminal"
      ? `0 0 24px ${rgba(accent, 0.12)}`
      : archetype === "editorial" || archetype === "swiss"
      ? "none"
      : `0 10px 28px ${rgba("#000000", isDark ? 0.35 : 0.08)}`;
  const navBg =
    archetype === "glass"
      ? rgba(bg, isDark ? 0.86 : 0.9)
      : rgba(surface.startsWith("#") ? surface : bg, 0.96);
  const computedContrast = Math.round((fact?.contrast ?? contrastRatio(bg, fg)) * 10) / 10;
  const contrastGrade =
    fact?.contrastGrade ?? (computedContrast >= 7 ? "AAA" : computedContrast >= 4.5 ? "AA" : "AA-large");

  return {
    slug,
    name,
    category,
    summary,
    archetype,
    styleLabel: fact?.style ?? "Canonical UI",
    isDark,
    bg,
    surface,
    surfaceAlt,
    fg,
    muted,
    accent,
    accentFg,
    secondary,
    border,
    borderWidth,
    radiusPx,
    shadow,
    navBg,
    backdropBlur: archetype === "glass" || (fact?.surface.backdropBlur ?? 0) > 0,
    fontClass,
    fontLabel: primaryFont,
    palette: palette.slice(0, 6),
    contrast: computedContrast,
    contrastGrade,
    gridCols: fact?.gridColumns?.length ? fact.gridColumns : [1, 3],
    headings: fact?.headings?.length ? fact.headings : [name],
    lede:
      fact?.lede ??
      `${name} establishes a cohesive visual grammar across typography, elevation, color polarity, and responsive structure.`,
  };
}

function parseAndStripImports(src) {
  const reactHooks = new Set();
  const lucideIcons = new Set();
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const keptLines = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*["']use client["'];?\s*$/.test(line)) {
      i++;
      continue;
    }
    if (/^\s*import\b/.test(line)) {
      let stmt = line;
      while (i + 1 < lines.length && !/;\s*$/.test(stmt) && !/\bfrom\s+["'][^"']+["']/.test(stmt)) {
        i++;
        stmt += "\n" + lines[i];
      }
      // Handle trailing semicolon on same line already covered
      const fromMatch = stmt.match(/from\s+["']([^"']+)["']/);
      const mod = fromMatch?.[1] ?? "";
      const namedMatch = stmt.match(/\{([\s\S]*?)\}/);
      if (mod === "react" && namedMatch) {
        for (const spec of namedMatch[1].split(",")) {
          const s = spec.trim();
          if (s) reactHooks.add(s);
        }
      } else if (mod === "lucide-react" && namedMatch) {
        for (const spec of namedMatch[1].split(",")) {
          const s = spec.trim();
          if (s) lucideIcons.add(s);
        }
      }
      // Drop all import lines (react, lucide-react, next/link, @/..., ./...)
      i++;
      continue;
    }
    keptLines.push(line);
    i++;
  }

  let body = keptLines.join("\n").trim();
  // Convert next/link <Link ...> -> <a ...> for universal React portability
  body = body.replace(/<Link\b/g, "<a").replace(/<\/Link>/g, "</a>");
  return { reactHooks, lucideIcons, body };
}

const PORTABLE_USE_VIEWPORT = `function useViewport() {
  const [viewportMode, setViewportMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  useEffect(() => {
    const update = () => {
      if (window.innerWidth <= 767) setViewportMode("mobile");
      else if (window.innerWidth <= 1024) setViewportMode("tablet");
      else setViewportMode("desktop");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return {
    viewportMode,
    isMobileView: viewportMode === "mobile",
    isTabletView: viewportMode === "tablet",
  };
}`;

export function buildPortableSharedSectionsSource(sharedSectionsPath) {
  const raw = fs.readFileSync(sharedSectionsPath, "utf8");
  const { reactHooks, lucideIcons, body } = parseAndStripImports(raw);
  // Replace resolveThemeDesignSystem(slug) and resolveDomainProfile(tokens) calls with inlined theme-specific constants
  const portableBody = body
    .replace(/const tokens = useMemo\(\(\) => resolveThemeDesignSystem\(slug\), \[slug\]\);/g, "const tokens = __THEME_TOKENS;")
    .replace(/resolveThemeDesignSystem\(slug\)/g, "__THEME_TOKENS")
    .replace(/const domain(?::\s*DomainProfile)? = useMemo\(\(\) => resolveDomainProfile\(tokens\), \[tokens\]\);/g, "const domain: DomainProfile = __DOMAIN_PROFILE;")
    .replace(/resolveDomainProfile\(tokens\)/g, "__DOMAIN_PROFILE");
  return { reactHooks, lucideIcons, portableBody };
}

const PORTABLE_DOMAIN_TYPES = `type LayoutVariant =
  | "editorial-print"
  | "command-telemetry"
  | "brutalist-poster"
  | "atelier-showcase"
  | "tactile-studio"
  | "spatial-product";

interface DomainControlSpec {
  label: string;
  unit: string;
  min: number;
  max: number;
  defaultVal: number;
}

interface DomainCardItem {
  id: string;
  category: string;
  title: string;
  badge: string;
  desc: string;
  metric: string;
}

interface DomainTierItem {
  name: string;
  badge: string;
  priceMonthly: string;
  priceAnnual: string;
  period: string;
  desc: string;
  items: string[];
  popular?: boolean;
  cta: string;
}

interface DomainProfile {
  layoutVariant: LayoutVariant;
  navLinks: { label: string; href: string }[];
  navCta: string;
  studioEyebrow: string;
  studioTitle: string;
  studioSubtitle: string;
  studioTabs: [string, string, string];
  controls: [DomainControlSpec, DomainControlSpec, DomainControlSpec];
  specimenStatus: string;
  specimenFooterLabel: string;
  exportHeader: string;
  featuresEyebrow: string;
  featuresTitle: string;
  featuresSubtitle: string;
  featureCategories: { id: string; label: string }[];
  cards: DomainCardItem[];
  metricsEyebrow: string;
  metricsTitle: string;
  metricsSummary: string;
  checklist: string[];
  statTiles: { label: string; value: string; sub: string }[];
  tiersEyebrow: string;
  tiersTitle: string;
  tiersSubtitle: string;
  cadenceLabels: [string, string];
  tiers: DomainTierItem[];
  ctaBadge: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaPlaceholder: string;
  ctaButton: string;
  modalTitle: string;
  modalInputLabel: string;
  modalPlaceholder: string;
  footerSummary: string;
  footerCol1Title: string;
  footerCol2Title: string;
}`;

const PORTABLE_TOKENS_TYPE = `interface ThemeDesignTokens {
  slug: string;
  name: string;
  category: string;
  summary: string;
  archetype: "brutalist" | "neumorphic" | "glass" | "terminal" | "editorial" | "swiss" | "product";
  styleLabel: string;
  isDark: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  fg: string;
  muted: string;
  accent: string;
  accentFg: string;
  secondary: string;
  border: string;
  borderWidth: string;
  radiusPx: number;
  shadow: string;
  navBg: string;
  backdropBlur: boolean;
  fontClass: "font-mono" | "font-serif" | "font-sans";
  fontLabel: string;
  palette: string[];
  contrast: number;
  contrastGrade: string;
  gridCols: number[];
  headings: string[];
  lede: string;
}`;

export function buildStandaloneThemeFile({
  slug,
  componentName,
  themeSrc,
  tokens,
  sharedParsed,
}) {
  const parsed = parseAndStripImports(themeSrc);
  const allReact = new Set(["useState", "useEffect", ...parsed.reactHooks, ...sharedParsed.reactHooks]);
  const allLucide = new Set([...parsed.lucideIcons, ...sharedParsed.lucideIcons]);

  // Strip `export default ...` from body so we emit one clean export default at bottom
  let cleanThemeBody = parsed.body.replace(/\n*export\s+default\s+[A-Za-z0-9_]+\s*;?\s*$/g, "").trim();

  const reactSpec = [...allReact].sort().join(", ");
  const lucideSpec = [...allLucide].sort().join(", ");

  const domainProfile = resolveDomainProfile(tokens);

  return `"use client";

import React, { ${reactSpec} } from "react";
${lucideSpec ? `import { ${lucideSpec} } from "lucide-react";\n` : ""}
// Self-contained standalone export for "${tokens.name}" (${slug}).
// Drop this file into any React 18+ & Tailwind CSS v3+ project with lucide-react installed.

${PORTABLE_TOKENS_TYPE}

${PORTABLE_DOMAIN_TYPES}

const __THEME_TOKENS: ThemeDesignTokens = ${JSON.stringify(tokens, null, 2)};

const __DOMAIN_PROFILE: DomainProfile = ${JSON.stringify(domainProfile, null, 2)};

${PORTABLE_USE_VIEWPORT}

${sharedParsed.portableBody}

${cleanThemeBody}

export default ${componentName};
`;
}

export function buildStandaloneGlassmorphismFile(glassDir) {
  const files = [
    ...fs.readdirSync(path.join(glassDir, "components")).sort().map((f) => path.join(glassDir, "components", f)),
    path.join(glassDir, "GlassmorphismWebsite.tsx"),
  ];
  const allReact = new Set(["useState", "useEffect"]);
  const allLucide = new Set();
  const blocks = [];

  for (const fp of files) {
    const raw = fs.readFileSync(fp, "utf8");
    const parsed = parseAndStripImports(raw);
    parsed.reactHooks.forEach((h) => allReact.add(h));
    parsed.lucideIcons.forEach((l) => allLucide.add(l));
    blocks.push(parsed.body.replace(/\n*export\s+default\s+[A-Za-z0-9_]+\s*;?\s*$/g, "").trim());
  }

  const reactSpec = [...allReact].sort().join(", ");
  const lucideSpec = [...allLucide].sort().join(", ");

  return `"use client";

import React, { ${reactSpec} } from "react";
import { ${lucideSpec} } from "lucide-react";

// Self-contained standalone export for Glassmorphism (glassmorphism).
// Drop this file into any React 18+ & Tailwind CSS v3+ project with lucide-react installed.

${PORTABLE_USE_VIEWPORT}

${blocks.join("\n\n")}

export default GlassmorphismWebsite;
`;
}
