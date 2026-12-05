#!/usr/bin/env node
/**
 * generate-theme-data.mjs
 *
 * Single source of truth pipeline for Appository theme data.
 *
 * Reads:
 *   - src/data/themes/catalogue-taxonomy.ts  (theme identity: id, name, slug, category)
 *   - src/components/themes/registry.ts      (slug -> implementation component + source path)
 *   - every implementation component source  (the real shipped UI)
 *
 * Writes:
 *   - src/data/themes/theme-facts.ts         (honest per-theme facts extracted from real code)
 *   - public/theme-code/<slug>.tsx[...]      (verbatim source served to the Code tab)
 *   - with --update-taxonomy: refreshes summary + tags in catalogue-taxonomy.ts
 *
 * Run: node scripts/generate-theme-data.mjs [--update-taxonomy]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  computeTokensForItem,
  buildPortableSharedSectionsSource,
  buildStandaloneThemeFile,
  buildStandaloneGlassmorphismFile,
} from "./standalone-builder.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const taxonomyPath = path.join(root, "src/data/themes/catalogue-taxonomy.ts");
const registryPath = path.join(root, "src/components/themes/registry.ts");
const factsPath = path.join(root, "src/data/themes/theme-facts.ts");
const codeOutDir = path.join(root, "public/theme-code");
const updateTaxonomy = process.argv.includes("--update-taxonomy");

// ---------------------------------------------------------------------------
// Parsing helpers
// ---------------------------------------------------------------------------

/** Extract the TAXONOMY_THEMES array literal and JSON.parse it (entries are quoted JSON). */
function readTaxonomy() {
  const src = fs.readFileSync(taxonomyPath, "utf8");
  const decl = src.indexOf("TAXONOMY_THEMES");
  const eq = src.indexOf("=", decl);
  const bracket = src.indexOf("[", eq);
  let depth = 0;
  let end = -1;
  for (let i = bracket; i < src.length; i++) {
    if (src[i] === "[") depth++;
    else if (src[i] === "]") {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  if (bracket < 0 || end < 0) throw new Error("Could not locate TAXONOMY_THEMES array");
  return JSON.parse(src.slice(bracket, end + 1));
}

/** Parse `import { X } from "./implementations/X";` lines out of registry.ts. */
function readRegistry() {
  const src = fs.readFileSync(registryPath, "utf8");
  const imports = [...src.matchAll(/import\s*{\s*([A-Za-z0-9_]+)\s*}\s*from\s*"([^"]+)";/g)];
  const map = new Map(); // slug -> { component, sourcePath }
  const entries = [...src.matchAll(/^\s*"([^"]+)":\s*([A-Za-z0-9_]+),?\s*$/gm)];
  const byComponent = new Map(imports.map(([, name, from]) => [name, from]));
  for (const [, slug, component] of entries) {
    const from = byComponent.get(component);
    if (!from) continue;
    const abs = path.resolve(path.dirname(registryPath), from) + ".tsx";
    map.set(slug, { component, sourcePath: abs });
  }
  return map;
}

// ---------------------------------------------------------------------------
// Source extraction
// ---------------------------------------------------------------------------

const HEX = /#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g;

function expandHex(hex) {
  let h = hex.toLowerCase();
  if (h.length === 4) h = "#" + [...h.slice(1)].map((c) => c + c).join("");
  if (h.length === 9) h = h.slice(0, 7);
  return h;
}

function relLuminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function contrastRatio(a, b) {
  const [l1, l2] = [relLuminance(a), relLuminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

function decodeJsxText(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&bull;/g, "·")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

const TW_COLOR_WORDS =
  "slate|zinc|neutral|stone|gray|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";

function extractFacts(src, component, slug) {
  const hexCounts = new Map();
  for (const m of src.matchAll(HEX)) {
    const hex = expandHex("#" + m[1]);
    hexCounts.set(hex, (hexCounts.get(hex) || 0) + 1);
  }
  let palette = [...hexCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([hex]) => hex);

  const twColorTokens = [...src.matchAll(new RegExp(`\\b(?:bg|text|border|from|via|to|ring|fill|stroke)-(${TW_COLOR_WORDS})-(\\d{2,3})\\b`, "g"))]
    .map((m) => `${m[1]}-${m[2]}`);
  const twCounts = new Map();
  for (const t of twColorTokens) twCounts.set(t, (twCounts.get(t) || 0) + 1);
  const tailwindColors = [...twCounts.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);

  // Root background: first bg-* on the min-h-screen root div (supports both "..." and `{`...`}`)
  const rootMatch = src.match(/<div[^>]*className=(?:"([^"]*min-h-screen[^"]*)"|\{`([^`]*min-h-screen[^`]*)`\})/);
  const rootClassesRaw = rootMatch ? (rootMatch[1] ?? rootMatch[2] ?? "") : "";
  // Strip any conditional ${...} / selection: / hover: prefixes so we read base root tokens cleanly
  const rootStatic = rootClassesRaw.replace(/\$\{[^}]*\}/g, " ");
  const rootHex = rootStatic.match(/(?:^|\s)bg-\[(#[0-9a-fA-F]{3,8})\]/);
  const rootGradHex = rootStatic.match(/(?:^|\s)from-\[(#[0-9a-fA-F]{3,8})\]/);
  const rootTw = rootStatic.match(/(?:^|\s)bg-([a-z]+-\d{2,3})(?=\s|$)/);
  const rootBg = rootHex
    ? expandHex(rootHex[1])
    : rootGradHex
    ? expandHex(rootGradHex[1])
    : /(?:^|\s)bg-black(?=\s|$)/.test(rootStatic)
    ? "#000000"
    : /(?:^|\s)bg-white(?=\s|$)/.test(rootStatic)
    ? "#ffffff"
    : rootTw
    ? rootTw[1]
    : null;

  const isDarkBg =
    rootBg && rootBg.startsWith("#") ? relLuminance(rootBg) < 0.35 :
    rootBg && /-(9|8|7)\d\d$/.test(rootBg) ? true :
    !rootBg ? /(?:^|\s)bg-black(?=\s|$)|(?:^|\s)bg-\[#0/.test(rootStatic) : false;

  // Foreground: root text color first, then highest-frequency high-contrast color
  const bgLum = rootBg?.startsWith("#") ? relLuminance(rootBg) : isDarkBg ? 0.02 : 0.95;
  const rootFgHex = rootStatic.match(/(?:^|\s)text-\[(#[0-9a-fA-F]{3,8})\]/);
  const rootFgExplicit = rootFgHex
    ? expandHex(rootFgHex[1])
    : /(?:^|\s)text-white(?=\s|$)/.test(rootStatic)
    ? "#ffffff"
    : /(?:^|\s)text-black(?=\s|$)/.test(rootStatic)
    ? "#000000"
    : null;
  const fgHex =
    (rootFgExplicit && Math.abs(relLuminance(rootFgExplicit) - bgLum) > 0.25 ? rootFgExplicit : null) ||
    palette.find((h) => h !== rootBg && Math.abs(relLuminance(h) - bgLum) > 0.25) ||
    (isDarkBg ? "#ffffff" : "#000000");
  const rootClasses = rootClassesRaw;
  // Accent: first saturated non-bg color; prefer chromatic hexes over white/black/gray
  const isAchromatic = (h) => {
    if (!h.startsWith("#")) return true;
    const n = parseInt(h.slice(1), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    return Math.max(r, g, b) - Math.min(r, g, b) < 30;
  };
  const accent =
    palette.find((h) => h !== rootBg && h !== fgHex && !isAchromatic(h)) ||
    palette.find((h) => h !== rootBg && !isAchromatic(h)) ||
    tailwindColors.find((t) => !t.startsWith("slate") && !t.startsWith("zinc") && !t.startsWith("neutral") && !t.startsWith("gray")) ||
    fgHex;

  // Font dominance: page-level font from the root element wins; else usage counts
  const monoCount = (src.match(/\bfont-mono\b/g) || []).length;
  const serifCount = (src.match(/\bfont-serif\b/g) || []).length;
  const sansCount = (src.match(/\bfont-sans\b/g) || []).length;
  const rootFontClass = rootClasses.match(/\bfont-(mono|serif|sans)\b/);
  const baseFont = rootFontClass
    ? rootFontClass[1] === "mono"
      ? "monospace"
      : rootFontClass[1] === "serif"
      ? "serif"
      : "sans-serif"
    : monoCount >= 1 && monoCount >= serifCount && monoCount >= sansCount
    ? "monospace"
    : serifCount >= 1 && serifCount >= monoCount && serifCount >= sansCount
    ? "serif"
    : sansCount >= 1 || monoCount > 0 || serifCount > 0
    ? "sans-serif"
    : "sans-serif";
  const fonts = [baseFont];
  if (baseFont !== "monospace" && monoCount >= 2) fonts.push("monospace");
  if (baseFont !== "serif" && serifCount >= 2) fonts.push("serif");
  if (baseFont !== "sans-serif" && sansCount >= 2) fonts.push("sans-serif");
  for (const m of src.matchAll(/font-\[([^\]]+)\]/g)) fonts.push(decodeJsxText(m[1]));
  const uniqueFonts = [...new Set(fonts)];
  const fontDominance = {
    mono: baseFont === "monospace" ? monoCount + 100 : monoCount,
    serif: baseFont === "serif" ? serifCount + 100 : serifCount,
    sans: baseFont === "sans-serif" ? sansCount + 100 : sansCount,
  };

  const headings = [];
  for (const m of src.matchAll(/<h[1-3][^>]*>\s*([^<>{}][^<>]*?)\s*<\/h[1-3]>/g)) {
    const text = decodeJsxText(m[1]);
    if (text && text.length > 1 && !headings.includes(text)) headings.push(text);
  }
  const heroHeadline = headings[0] || component.replace(/Website$/, "").replace(/([a-z])([A-Z])/g, "$1 $2");

  const pMatch = src.match(/<p[^>]*>\s*([^<>{}][^<>]{20,}?)\s*<\/p>/);
  const lede = pMatch ? decodeJsxText(pMatch[1]) : null;

  const gridCols = [...new Set([...src.matchAll(/grid-cols-(\d+)/g)].map((m) => Number(m[1])))].sort();
  const count = (re) => (src.match(re) || []).length;

  const hasSuite = /ThemeEcosystemSuite/.test(src);
  const flags = {
    hasNav: /<nav\b|Navbar|Nav\b/.test(src),
    hasHeader: /<header\b/.test(src),
    hasFooter: hasSuite || /<footer\b/.test(src),
    hasPricing: hasSuite || /price|pricing|\/mo|per month|\$\d+/i.test(src),
    hasTable: /<table\b/.test(src),
    hasForm: hasSuite || /<form\b|<input\b|<textarea\b|<select\b/.test(src),
    hasModal: hasSuite || /Modal|modalOpen|activeModal/i.test(src),
    hasTabs: hasSuite || /activeTab|selectedTab|Tab\b/.test(src),
    hasCarousel: /carousel|slide/i.test(src),
  };

  const interaction = {
    useState: count(/\buseState\b/g),
    useEffect: count(/\buseEffect\b/g),
    onClick: count(/onClick=/g),
    hoverClasses: count(/hover:/g),
    transitionClasses: count(/transition(-\w+)?\b/g),
    animationClasses: count(/animate-/g),
  };

  const responsive = {
    sm: count(/\bsm:/g),
    md: count(/\bmd:/g),
    lg: count(/\blg:/g),
    xl: count(/\bxl:/g),
  };

  const surface = {
    gradients: count(/bg-gradient-|linear-gradient/g),
    backdropBlur: count(/backdrop-blur/g),
    blur: count(/\bblur-/g),
    shadows: count(/shadow-/g),
    borders: count(/\bborder\b(?!-)/g) + count(/\bborder-/g),
    rounded: count(/rounded-/g),
    opacityLayers: count(/\/\d{2,3}\b(?=\s|")/g) + count(/opacity-/g),
  };

  const iconImports = [...src.matchAll(/import\s*{\s*([^}]+)\s*}\s*from\s*"lucide-react"/g)]
    .flatMap((m) => m[1].split(",").map((s) => s.trim()))
    .filter(Boolean);

  const lines = src.split("\n").length;
  const bytes = Buffer.byteLength(src, "utf8");

  // Style character from evidence
  const style = classify({ fontDominance, uniqueFonts, isDarkBg, surface, gridCols, flags, rootBg });

  const bgHex = rootBg?.startsWith("#") ? rootBg : isDarkBg ? "#000000" : "#ffffff";
  const fgCandidate = fgHex.startsWith("#") ? fgHex : isDarkBg ? "#ffffff" : "#000000";
  let contrast = null;
  let contrastGrade = null;
  try {
    contrast = Math.round(contrastRatio(bgHex, fgCandidate) * 10) / 10;
    contrastGrade = contrast >= 7 ? "AAA" : contrast >= 4.5 ? "AA" : contrast >= 3 ? "AA-large" : "low";
  } catch {
    /* non-hex tokens; skip */
  }

  return {
    component,
    palette: palette.slice(0, 8),
    tailwindColors: tailwindColors.slice(0, 8),
    background: rootBg || (isDarkBg ? "#000000" : "#ffffff"),
    foreground: fgCandidate,
    accent,
    fonts: uniqueFonts.length ? uniqueFonts : ["sans-serif"],
    heroHeadline,
    lede,
    headings: headings.slice(0, 8),
    gridColumns: gridCols,
    style,
    flags,
    interaction,
    responsive,
    surface,
    icons: [...new Set(iconImports)].slice(0, 12),
    contrast,
    contrastGrade,
    lines,
    bytes,
    usesViewportHook: hasSuite || /useViewport\b/.test(src),
    hasClientDirective: /^["']use client["']/.test(src.trimStart()),
  };
}

function classify({ fontDominance, uniqueFonts, isDarkBg, surface, gridCols, flags, rootBg }) {
  const { mono, serif, sans } = fontDominance;
  const dominantMono = mono >= serif && mono >= sans && mono > 0;
  const dominantSerif = serif >= mono && serif >= sans && serif > 0;
  if (dominantMono && isDarkBg) return "Terminal console";
  if (dominantMono) return "Monospace technical";
  if (dominantSerif) return "Editorial print";
  if (surface.backdropBlur > 3 || surface.blur > 8) return "Luminous glass";
  if (flags.hasTable && gridCols.length === 0) return "Data worksheet";
  if (surface.gradients > 6 && surface.rounded > 10) return "Soft gradient product";
  if (surface.borders > 20 && surface.shadows < 4 && surface.rounded < 6) return "Flat bordered grid";
  if (surface.shadows > 12) return "Layered depth";
  if (isDarkBg && surface.gradients > 2) return "Cinematic dark";
  if (isDarkBg) return "Dark minimal";
  if (rootBg === "#ffffff" && surface.rounded < 4) return "Swiss flat";
  return "Light product";
}

// ---------------------------------------------------------------------------
// Honest summary / tags from facts
// ---------------------------------------------------------------------------

function colorNameFromHex(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  if (max < 40) return "near-black";
  if (min > 220) return "near-white";
  if (max - min < 25) return max > 150 ? "soft gray" : "charcoal";
  let hue;
  if (r >= g && r >= b) hue = g > b ? "amber" : "magenta";
  else if (g >= r && g >= b) hue = b / Math.max(g, 1) > 0.55 ? "cyan" : "green";
  else hue = r > g ? "violet" : "blue";
  const sat = Math.round(((max - min) / max) * 100);
  return sat > 60 ? `vivid ${hue}` : sat > 30 ? hue : `muted ${hue}`;
}

function prettifyColorToken(token) {
  if (token.startsWith("#")) return colorNameFromHex(token);
  const [word, shade] = token.split("-");
  const n = Number(shade);
  const prefix =
    n >= 900 ? "near-black " : n >= 700 ? "deep " : n >= 600 ? "rich " : n <= 200 ? "pale " : n <= 400 ? "light " : "";
  return prefix + word;
}

function buildSummary(facts) {
  const parts = [];
  const color = prettifyColorToken(facts.accent);
  const surfaceWord = facts.style.toLowerCase();
  const fontWord = facts.fonts.includes("monospace")
    ? "monospace"
    : facts.fonts.includes("serif")
    ? "serif-driven"
    : "sans-driven";
  parts.push(`${color[0].toUpperCase()}${color.slice(1)} ${surfaceWord} theme, ${fontWord} typography`);
  const extras = [];
  if (facts.flags.hasPricing) extras.push("pricing");
  if (facts.flags.hasTable) extras.push("tabular data");
  if (facts.flags.hasForm) extras.push("forms");
  if (facts.flags.hasModal) extras.push("modal dialogs");
  if (facts.interaction.useState > 2) extras.push("interactive widgets");
  if (extras.length) parts.push(`with ${extras.slice(0, 3).join(", ")}`);
  return parts.join(" ") + ".";
}

function buildTags(facts, item) {
  const tags = new Set();
  tags.add(facts.style.split(" ")[0].toLowerCase());
  if (facts.fonts.includes("monospace")) tags.add("mono");
  if (facts.fonts.includes("serif")) tags.add("serif");
  if (facts.isDarkBg) tags.add("dark");
  else tags.add("light");
  if (facts.flags.hasPricing) tags.add("pricing");
  if (facts.flags.hasTable) tags.add("data");
  if (facts.flags.hasForm) tags.add("forms");
  if (facts.flags.hasModal) tags.add("modal");
  if (facts.surface.backdropBlur > 0) tags.add("glass");
  if (facts.surface.gradients > 4) tags.add("gradient");
  if (facts.interaction.useState > 2) tags.add("interactive");
  // keep category keyword
  const catWord = item.category.split(". ")[1]?.split(" ")[0]?.toLowerCase();
  if (catWord) tags.add(catWord);
  return [...tags].slice(0, 6);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

const taxonomy = readTaxonomy();
const registry = readRegistry();

console.log(`taxonomy: ${taxonomy.length} themes, registry: ${registry.size} components`);

fs.rmSync(codeOutDir, { recursive: true, force: true });
fs.mkdirSync(codeOutDir, { recursive: true });

const facts = {};
const missing = [];
let summaryUpdated = 0;

for (const item of taxonomy) {
  const entry = registry.get(item.slug);
  if (!entry) {
    missing.push(item.slug);
    continue;
  }
  const src = fs.readFileSync(entry.sourcePath, "utf8");
  const extracted = extractFacts(src, entry.component, item.slug);
  // derive darkness from resolved background for summary builder
  const bg = extracted.background;
  extracted.isDarkBg = bg.startsWith("#") ? relLuminance(bg) < 0.35 : /-(9|8|7)\d\d$/.test(bg);
  facts[item.slug] = extracted;

  // Copy verbatim source to public/theme-code/<slug>.tsx (Code tab payload)
  const outFile = path.join(codeOutDir, `${item.slug}.tsx`);
  fs.writeFileSync(outFile, src);

  if (updateTaxonomy) {
    item.summary = buildSummary(extracted);
    item.tags = buildTags(extracted, item);
    summaryUpdated++;
  }
}

// glassmorphism + shared ecosystem components + single-file runnable standalone exports
const glassDir = path.join(root, "src/components/themes/glassmorphism");
const sharedDir = path.join(root, "src/components/themes/shared");
const standaloneOutDir = path.join(codeOutDir, "standalone");
fs.mkdirSync(standaloneOutDir, { recursive: true });

const sharedParsed = buildPortableSharedSectionsSource(path.join(sharedDir, "ThemeEcosystemSections.tsx"));
const taxonomyBySlug = new Map(taxonomy.map((t) => [t.slug, t]));

const codeManifest = {};
const sharedFiles = [];
if (fs.existsSync(sharedDir)) {
  const sharedDest = path.join(codeOutDir, "shared");
  fs.mkdirSync(sharedDest, { recursive: true });
  for (const file of fs.readdirSync(sharedDir)) {
    if (file.endsWith(".tsx") || file.endsWith(".ts") || file.endsWith(".mjs")) {
      fs.copyFileSync(path.join(sharedDir, file), path.join(sharedDest, file));
      sharedFiles.push(`/theme-code/shared/${file}`);
    }
  }
}
for (const slug of Object.keys(facts)) {
  const outSrc = fs.readFileSync(path.join(codeOutDir, `${slug}.tsx`), "utf8");
  if (slug === "glassmorphism") continue;
  const item = taxonomyBySlug.get(slug);
  const fact = facts[slug];
  const tokens = computeTokensForItem(item, fact);
  const standaloneCode = buildStandaloneThemeFile({
    slug,
    componentName: fact.component,
    themeSrc: outSrc,
    tokens,
    sharedParsed,
  });
  fs.writeFileSync(path.join(standaloneOutDir, `${slug}.tsx`), standaloneCode);
  codeManifest[slug] = outSrc.includes("ThemeEcosystemSections")
    ? [`/theme-code/standalone/${slug}.tsx`, `/theme-code/${slug}.tsx`, ...sharedFiles]
    : [`/theme-code/standalone/${slug}.tsx`, `/theme-code/${slug}.tsx`];
}
if (fs.existsSync(glassDir)) {
  const dest = path.join(codeOutDir, "glassmorphism");
  fs.mkdirSync(dest, { recursive: true });
  const glassFiles = [];
  for (const file of fs.readdirSync(glassDir)) {
    if (file.endsWith(".tsx")) {
      fs.copyFileSync(path.join(glassDir, file), path.join(dest, file));
      glassFiles.push(`/theme-code/glassmorphism/${file}`);
    }
  }
  const compDir = path.join(glassDir, "components");
  if (fs.existsSync(compDir)) {
    fs.mkdirSync(path.join(dest, "components"), { recursive: true });
    for (const file of fs.readdirSync(compDir)) {
      if (file.endsWith(".tsx")) {
        fs.copyFileSync(path.join(compDir, file), path.join(dest, "components", file));
        glassFiles.push(`/theme-code/glassmorphism/components/${file}`);
      }
    }
  }
  // main component first, preceded by single-file runnable standalone bundle
  glassFiles.sort((a, b) => (a.endsWith("GlassmorphismWebsite.tsx") ? -1 : b.endsWith("GlassmorphismWebsite.tsx") ? 1 : a.localeCompare(b)));
  const glassStandalone = buildStandaloneGlassmorphismFile(glassDir);
  fs.writeFileSync(path.join(standaloneOutDir, "glassmorphism.tsx"), glassStandalone);
  codeManifest["glassmorphism"] = [`/theme-code/standalone/glassmorphism.tsx`, ...glassFiles];
}
fs.writeFileSync(path.join(codeOutDir, "manifest.json"), JSON.stringify(codeManifest, null, 1));

if (missing.length) {
  console.error(`FATAL: ${missing.length} taxonomy slugs missing from registry:`, missing.slice(0, 20));
  process.exit(1);
}

if (updateTaxonomy) {
  // Write summaries/tags back into catalogue-taxonomy.ts, preserving structure
  let src = fs.readFileSync(taxonomyPath, "utf8");
  for (const item of taxonomy) {
    // locate the entry by slug, then replace its summary + tags block
    const slugRe = new RegExp(`("slug":\\s*"${item.slug.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}",)`);
    const slugIdx = src.search(slugRe);
    if (slugIdx < 0) continue;
    // entry fields order: id, name, slug, category, categoryNumber, summary, tags, ...
    // find summary line after slugIdx
    const after = src.slice(slugIdx);
    const sumMatch = after.match(/"summary":\s*"(?:[^"\\]|\\.)*"/);
    if (!sumMatch) continue;
    const tagsMatch = after.match(/"tags":\s*\[[^\]]*\]/);
    if (!tagsMatch) continue;
    const newSummary = `"summary": ${JSON.stringify(item.summary)}`;
    const newTags = `"tags": [\n      ${item.tags.map((t) => JSON.stringify(t)).join(",\n      ")}\n    ]`;
    const absSumStart = slugIdx + sumMatch.index;
    const absSumEnd = absSumStart + sumMatch[0].length;
    const absTagsStart = slugIdx + tagsMatch.index;
    const absTagsEnd = absTagsStart + tagsMatch[0].length;
    // replace tags first (later in string), then summary
    src = src.slice(0, absTagsStart) + newTags + src.slice(absTagsEnd);
    // summary position unchanged (before tags)
    src = src.slice(0, absSumStart) + newSummary + src.slice(absSumStart + sumMatch[0].length);
  }
  fs.writeFileSync(taxonomyPath, src);
  console.log(`taxonomy updated: ${summaryUpdated} summaries/tags rewritten`);
}

// Emit theme-facts.ts
const banner = `// AUTO-GENERATED by scripts/generate-theme-data.mjs — do not edit by hand.
// Facts are extracted from the real shipped theme components.

export interface ThemeInteractionFacts {
  useState: number;
  useEffect: number;
  onClick: number;
  hoverClasses: number;
  transitionClasses: number;
  animationClasses: number;
}

export interface ThemeSurfaceFacts {
  gradients: number;
  backdropBlur: number;
  blur: number;
  shadows: number;
  borders: number;
  rounded: number;
  opacityLayers: number;
}

export interface ThemeFact {
  component: string;
  background: string;
  foreground: string;
  accent: string;
  palette: string[];
  tailwindColors: string[];
  fonts: string[];
  heroHeadline: string;
  lede: string | null;
  headings: string[];
  gridColumns: number[];
  style: string;
  isDarkBg: boolean;
  flags: {
    hasNav: boolean;
    hasHeader: boolean;
    hasFooter: boolean;
    hasPricing: boolean;
    hasTable: boolean;
    hasForm: boolean;
    hasModal: boolean;
    hasTabs: boolean;
    hasCarousel: boolean;
  };
  interaction: ThemeInteractionFacts;
  responsive: { sm: number; md: number; lg: number; xl: number };
  surface: ThemeSurfaceFacts;
  icons: string[];
  contrast: number | null;
  contrastGrade: string | null;
  lines: number;
  bytes: number;
  usesViewportHook: boolean;
}

export const THEME_FACTS: Record<string, ThemeFact> = `;

const serialized = Object.fromEntries(
  Object.entries(facts).map(([slug, f]) => [
    slug,
    {
      component: f.component,
      background: f.background,
      foreground: f.foreground,
      accent: f.accent,
      palette: f.palette,
      tailwindColors: f.tailwindColors,
      fonts: f.fonts,
      heroHeadline: f.heroHeadline,
      lede: f.lede,
      headings: f.headings,
      gridColumns: f.gridColumns,
      style: f.style,
      isDarkBg: f.isDarkBg,
      flags: f.flags,
      interaction: f.interaction,
      responsive: f.responsive,
      surface: f.surface,
      icons: f.icons,
      contrast: f.contrast,
      contrastGrade: f.contrastGrade,
      lines: f.lines,
      bytes: f.bytes,
      usesViewportHook: f.usesViewportHook,
    },
  ])
);

fs.writeFileSync(factsPath, banner + JSON.stringify(serialized, null, 2) + ";\n");
console.log(`wrote ${Object.keys(facts).length} facts -> ${path.relative(root, factsPath)}`);
console.log(`copied ${Object.keys(facts).length} sources -> ${path.relative(root, codeOutDir)}/`);
