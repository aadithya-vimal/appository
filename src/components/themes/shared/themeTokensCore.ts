import type { ThemeFact } from "@/data/themes/theme-facts";

export type AestheticArchetype =
  | "brutalist"
  | "neumorphic"
  | "glass"
  | "terminal"
  | "editorial"
  | "swiss"
  | "product";

export interface ThemeDesignTokens {
  slug: string;
  name: string;
  category: string;
  summary: string;
  archetype: AestheticArchetype;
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
}

const TAILWIND_HEX_FALLBACKS: Record<string, string> = {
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

export function resolveHex(token: string | undefined, fallback: string): string {
  if (!token) return fallback;
  if (/^#[0-9a-fA-F]{6}$/.test(token)) return token.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(token)) {
    return (
      "#" +
      token
        .slice(1)
        .split("")
        .map((c) => c + c)
        .join("")
    ).toLowerCase();
  }
  return TAILWIND_HEX_FALLBACKS[token] ?? fallback;
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = resolveHex(hex, "#111111").slice(1);
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function relLuminance(hex: string): number {
  const ch = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

export function contrastRatio(a: string, b: string): number {
  const [l1, l2] = [relLuminance(a), relLuminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

export function mixHex(a: string, b: string, weightB: number): string {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const w = Math.max(0, Math.min(1, weightB));
  const toHex = (v: number) => Math.round(v).toString(16).padStart(2, "0");
  return `#${toHex(r1 * (1 - w) + r2 * w)}${toHex(g1 * (1 - w) + g2 * w)}${toHex(b1 * (1 - w) + b2 * w)}`;
}

export function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function detectArchetype(
  slug: string,
  fact: ThemeFact | null,
  name?: string,
  category?: string
): AestheticArchetype {
  const style = (fact?.style ?? "").toLowerCase();
  const s = `${slug} ${name ?? ""} ${category ?? ""}`.toLowerCase();

  if (/neumorph|clay|soft-ui|soft-cloud|pillow|plush/.test(s)) return "neumorphic";
  if (/brutal|maximal|sticker|zine|punk|comic|anti-ux|retro-50|retro-80|memphis/.test(s)) return "brutalist";
  if (
    style.includes("terminal") ||
    style.includes("monospace") ||
    /terminal|cyber|hacker|unix|bios|scada|cli|console/.test(s)
  ) {
    return "terminal";
  }
  if (
    style.includes("luminous glass") ||
    (fact?.surface.backdropBlur ?? 0) >= 2 ||
    /glass|aurora|vision|spatial|holograph|frosted|liquid/.test(s)
  ) {
    return "glass";
  }
  if (
    style.includes("editorial") ||
    fact?.fonts[0] === "serif" ||
    /editorial|luxury|magazine|literary|newspaper|book|wabi|couture/.test(s)
  ) {
    return "editorial";
  }
  if (
    style.includes("swiss") ||
    style.includes("flat bordered") ||
    /swiss|minimal|bauhaus|typograph|grid/.test(s)
  ) {
    return "swiss";
  }
  return "product";
}

export function computeThemeDesignTokens(params: {
  slug: string;
  name?: string;
  category?: string;
  summary?: string;
  fact: ThemeFact | null;
}): ThemeDesignTokens {
  const { slug, fact } = params;
  const name = params.name ?? slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const category = params.category?.replace(/^\d+\.\s*/, "") ?? "Design System";
  const summary =
    params.summary ??
    `${name} visual design language engineered for cohesive multi-section interfaces.`;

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
  const fontClass: "font-mono" | "font-serif" | "font-sans" =
    primaryFont === "monospace" ? "font-mono" : primaryFont === "serif" ? "font-serif" : "font-sans";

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
  if (contrastRatio(bg, muted) < 4.5) {
    muted = mixHex(fg, bg, 0.12);
  }
  if (contrastRatio(bg, muted) < 4.5) {
    muted = fg;
  }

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
