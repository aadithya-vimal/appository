// Hand-tuned overrides for the canonical Glassmorphism theme.
// The rest of its data is extracted from the real components by
// scripts/generate-theme-data.mjs (see theme-facts.ts).
// Component source lives in src/components/themes/glassmorphism/
// and is served to the Code tab from public/theme-code/glassmorphism/.

import type { AIRecipe } from "@/types/theme";

const aiRecipe: AIRecipe = {
  designPhilosophy:
    "Glassmorphism treats every surface as a pane of frosted glass floating over a living light field. " +
    "Depth is optical, not skeuomorphic: translucency, backdrop blur, hairline specular borders and ambient " +
    "gradient orbs do the work that drop shadows do elsewhere. The result should feel spatial and calm — " +
    "a luminous workspace, not a neon dashboard.",
  visualDirection:
    "Near-black ground (#070a12) with white text and cyan/violet ambient light. Panels are white at 3–8% alpha " +
    "with 12–24px backdrop blur, 1px rgba(255,255,255,0.1–0.2) borders and a top-edge specular highlight. " +
    "Accent voltage is cyan-500/400 with purple as the secondary light source.",
  colorSystem: {
    background: "#070a12 — deep space ground",
    foreground: "#ffffff — primary text",
    surfaces: "white/5–white/10 frosted panels (rgba(255,255,255,0.03–0.10))",
    accents: "cyan-500 primary, cyan-400 highlights, purple-600 secondary glow",
    borders: "rgba(255,255,255,0.10–0.20) hairlines with brighter top edges",
    glows: "blurred cyan/purple radial orbs (blur 100–140px) + soft cyan box-shadows on interactive elements",
    restrictions: [
      "Never use opaque grey cards — every surface must show the light field through it.",
      "No solid borders; only translucent white hairlines.",
      "Keep saturation in the ambient light, not in the UI chrome.",
    ],
  },
  typography: {
    display: "sans-serif (Outfit/Inter stack), semibold to bold, tight tracking on large sizes",
    body: "same sans stack at text-sm/text-xs, high line-height for calm reading",
    hierarchy: "\"Spatial intelligence\" style hero headline → section titles → micro-labels in uppercase tracking-wider",
    letterSpacing: "tight on display (-0.02em feel), wide on uppercase micro-labels",
  },
  layout: {
    grid: "centered max-w-6xl column; feature/metric sections in 3-column grids",
    spacing: "generous section rhythm (space-y-20/32) so ambient light can breathe between blocks",
    composition: "glass navbar → hero → interactive console → features → metrics → pricing → CTA → footer",
    density: "spacious",
  },
  surfaces: {
    backdropFilter: "backdrop-blur-xl to backdrop-blur-2xl on every panel",
    transparency: "white/5 to white/10 panel alpha; modals at white/10 with blur",
    borders: "1px translucent white hairlines, brighter on the top edge",
    depth: "stacked blurred orbs behind content; z-0 light field, z-10 content, modal layer above",
    specularReflections: "top-edge linear highlight (from-white/20 via-transparent) on panels",
  },
  components: {
    navigation: "floating frosted navbar with blur, logo left, links center, CTA pill right",
    cards: "frosted panels: white/5 bg + blur + hairline border + specular top edge",
    buttons: "primary = cyan glow pill (shadow-cyan-500/50); secondary = translucent ghost pill",
    modals: "state-driven frosted modal (activeModal) over a dimmed blurred backdrop",
    inputs: "frosted input fields with cyan focus ring",
    dataSurfaces: "metric tiles and pricing cards as frosted glass panels",
  },
  interaction: {
    hoverBehavior: "brightness lift + cyan glow intensification on hover",
    motion: "slow ambient orb drift (float-slow / pulse-subtle keyframes), 200–300ms ease-out UI transitions",
    microinteractions: "console tint switcher, pricing selection, modal open/close",
    scroll: "native scroll; ambient orbs fixed relative to the page in standalone mode",
  },
  responsiveBehavior: {
    mobile: "single-column stack via useViewport(); orbs scaled down",
    tablet: "two-column feature grids",
    desktop: "full 3-column grids and wide console panel",
  },
  accessibility: [
    "White-on-#070a12 far exceeds AAA contrast for body text.",
    "Cyan accents on dark ground clear AA for large text; keep micro-labels ≥12px.",
    "Modal traps focus visually via dimmed backdrop; ensure keyboard close.",
    "Respect prefers-reduced-motion for orb drift animations.",
  ],
  avoid: [
    "Opaque grey/white cards — they destroy the frosted effect.",
    "Hard drop shadows in place of optical blur depth.",
    "Saturated cyan UI chrome; keep saturation in the ambient light only.",
    "Cluttering the light field — orbs must stay behind content with pointer-events-none.",
  ],
  rawPrompt: `<role>
You are a Principal Frontend Design Engineer specializing in React 18+, TypeScript, Tailwind CSS v3, and optical UI systems. Build the canonical "Glassmorphism" (\`glassmorphism\`) spatial web application.
</role>

<design_tokens>
\`\`\`css
:root[data-theme="glassmorphism"] {
  --bg: #070a12;
  --fg: #ffffff;
  --muted: #cbd5e1;
  --surface: rgba(255, 255, 255, 0.05);
  --surface-elevated: rgba(255, 255, 255, 0.08);
  --border: rgba(255, 255, 255, 0.15);
  --specular-top: inset 0 1px 0 0 rgba(255, 255, 255, 0.28);
  --accent-primary: #06b6d4;
  --accent-secondary: #9333ea;
  --backdrop-blur: blur(20px);
}
\`\`\`
</design_tokens>

<component_recipes>
- Ambient Light Layer: \`pointer-events-none z-0\` container with 3 blurred radial orbs (\`blur-[110px..140px]\` cyan/blue/purple) + radial-masked 4rem grid overlay.
- Frosted Surface Card: \`rounded-3xl bg-white/[0.05] backdrop-blur-xl border border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.25)]\`
- Primary Cyan Glow Button: \`rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-cyan-300/30\`
- Sticky Frosted Navbar: \`sticky top-0 z-40\` inside \`overflow-x-clip\` root, using \`ResizeObserver\` (\`containerWidth >= 720\`) to collapse links cleanly into a frosted dropdown drawer (\`aria-expanded\`).
</component_recipes>

<architecture_and_sections>
1. **Sticky Glass Navbar**: Sparkles brand left, links (\`#features\`, \`#console\`, \`#metrics\`, \`#pricing\`) center, \`Connect\` modal button + responsive drawer right.
2. **Hero (\`#hero\`)**: Pill badge (\`Refraction Engine v4.2\`), gradient headline ("Spatial depth for the next computing era"), interactive neural command input bar triggering \`#console\` / modal, and 3 value cards.
3. **Live Glassmorphic Engine Lab (\`#console\`)**: 3 tabs (\`Live Surface\`, \`Telemetry\`, \`CSS Tokens\`), 4 real-time controls (Blur \`0–40px\`, Alpha \`2–30%\`, Specular Sheen \`5–50%\`, Tint switcher), live frosted card preview, and Copy CSS button.
4. **Core Architectural Primitives (\`#features\`)**: Category filter pills (\`All\`, \`Surfaces\`, \`Spatial Depth\`, \`Lighting\`, \`Engine\`) + 6 frosted cards.
5. **System Performance Metrics (\`#metrics\`)**: 3-item checklist + 4 glowing telemetry stat tiles.
6. **Transparent Pricing Tiers (\`#pricing\`)**: Monthly/Annual toggle + 3 glass tier cards (\`Standard Glass\`, \`Neural Pro Studio\` highlighted, \`Enterprise Continuum\`).
7. **Closing CTA & Footer**: Email capture form + 4-column frosted footer.
8. **Accessible Modal**: \`role="dialog" aria-modal="true"\` frosted dialog with Escape & backdrop dismissal.
</architecture_and_sections>

<negative_constraints>
- Never use opaque gray cards or flat hard drop shadows.
- Never use \`position: fixed\` on the navbar (breaks embedded preview viewports) or \`overflow-x-hidden\` on sticky ancestors (use \`overflow-x-clip\`).
- Keep \`min-w-0\` on all grid/flex columns and ensure zero horizontal scroll at \`390px\` mobile and \`768px\` tablet widths.
</negative_constraints>`,
};

export const glassmorphismOverrides: Record<
  string,
  { description?: string; philosophy?: string; aiRecipe?: AIRecipe }
> = {
  glassmorphism: {
    description:
      "Glassmorphism — frosted translucent panels floating over an ambient cyan/violet light field on near-black. The reference implementation of the catalogue.",
    philosophy:
      "Optical depth over physical depth: translucency, backdrop blur, specular hairlines and ambient light instead of shadows and opaque cards.",
    aiRecipe,
  },
};
