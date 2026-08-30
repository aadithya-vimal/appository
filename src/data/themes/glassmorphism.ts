import { CanonicalTheme } from "@/types/theme";

export const glassmorphismTheme: CanonicalTheme = {
  id: "glassmorphism",
  name: "Glassmorphism",
  slug: "glassmorphism",
  category: "01. Foundational / Core UI Themes",
  categoryNumber: "01",
  status: "implemented",
  archetype: "AetherOS — Spatial Intelligence & Neural Workspace",
  description:
    "A luminous, multi-layered visual system built around frosted translucent surfaces, optical background blur, soft specular borders, and controlled ambient illumination.",
  philosophy:
    "Glassmorphism treats the interface as layered planes of optical glass suspended in an ambient light field. Rather than relying on flat opaque planes or heavy drop-shadow skeuomorphism, it achieves hierarchy through physical transmission: translucent surfaces filter underlying ambient light, specular highlights delineate boundaries, and varying blur intensities convey true physical elevation.",
  tags: [
    "Glass",
    "Frosted Surface",
    "Translucent",
    "Backdrop Blur",
    "Layered Depth",
    "Specular Border",
    "Ambient Light",
    "Spatial UI",
  ],
  visualTokens: {
    surfaceBlur: "backdrop-blur-md (12px) to backdrop-blur-xl (24px)",
    translucency: "rgba(255, 255, 255, 0.05) to rgba(255, 255, 255, 0.12)",
    borderSpec: "1px solid rgba(255, 255, 255, 0.15) with gradient sheen",
    specularHighlight: "inset 0 1px 0 0 rgba(255, 255, 255, 0.35)",
    shadowDepth: "0 20px 50px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.1)",
    ambientLight: "Conic & radial gradients in deep indigo (#0b0f19), cyan (#06b6d4), violet (#8b5cf6)",
    primaryColors: ["#090d16", "#0f172a", "#38bdf8", "#818cf8", "#c084fc"],
    accentGlow: "rgba(56, 189, 248, 0.25) to rgba(168, 85, 247, 0.25)",
    typography: {
      display: "Inter / System Sans with tracking-tight and font-medium to font-bold",
      body: "Inter / sans-serif with high contrast (90%-95% opacity white)",
      mono: "JetBrains Mono / ui-monospace for telemetry, coordinates, and tokens",
    },
  },
  modifiers: [
    { category: "Color", name: "Luminous Deep Space", value: "Dark base (#090d16) with cyan & violet ambient flares" },
    { category: "Typography", name: "Precision Sans + Telemetry Mono", value: "Geometric sans paired with monospace metrics" },
    { category: "Geometry", name: "Polished Squircle", value: "Rounded corners (16px - 28px) with continuous curvature" },
    { category: "Density", name: "Balanced Spatial", value: "Generous padding with grouped information clusters" },
    { category: "Depth", name: "Multi-Plane Optical Glass", value: "3 elevation planes: base backdrop, floating panels, elevated overlays" },
    { category: "Motion", name: "Optical Float & Glow Easing", value: "Gentle hovering translation (translateY -4px) and refractive border shifts" },
    { category: "Texture", name: "Frosted Glass Sheen", value: "Subtle specular top border highlight + backdrop noise reduction" },
  ],
  context: {
    application: "AI Productivity & Spatial Interface",
    archetype: "Next-Gen Operating System / Neural Studio",
    recommendedUseCases: [
      "AI Coding & Agent Consoles",
      "Spatial & Ambient Computing Dashboards",
      "Next-Gen SaaS Landing Pages",
      "Creative Suite / Media Production Interfaces",
      "High-End Web3 & Decentralized Protocols",
    ],
  },
  relatedThemes: ["Aurora UI", "Fluent Design", "Neumorphism", "Cyber Minimal", "Claymorphism"],
  aiRecipe: {
    designPhilosophy:
      "Glassmorphism creates spatial depth by treating UI elements as physical panes of frosted glass floating above an ambient background. Key properties: translucency, backdrop blur, layered depth, and soft specular light boundaries. The interface should feel optical, serene, and dimensional without degenerating into illegible clutter.",
    visualDirection:
      "A high-end, futuristic, calm aesthetic. Avoid aggressive high-contrast neon or harsh drop shadows. Use a deep obsidian or charcoal background illuminated by subtle, diffused radial gradients (e.g. indigo, cyan, iris). Foreground containers should have semi-transparent fills with backdrop blur so the ambient hues softly bleed through without compromising readability.",
    colorSystem: {
      background: "Deep space obsidian (#090d16 to #0d1322) paired with soft radial background blooms (#38bdf8 at 15% opacity, #8b5cf6 at 15% opacity).",
      foreground: "High-contrast text: Primary text is #ffffff (or text-white/95), secondary text is #94a3b8 (text-slate-400), muted captions are #64748b.",
      surfaces: "Backdrop-filtered surfaces: Level 1 (bg-white/[0.04]), Level 2 (bg-white/[0.08]), Level 3 / Active (bg-white/[0.14]).",
      accents: "Electric cyan (#38bdf8), luminous violet (#a855f7), and soft emerald (#34d399) for positive states.",
      borders: "Delicate semi-transparent borders: border-white/[0.12] to border-white/[0.20], with top borders brighter (border-t-white/[0.30]) to mimic light catching the glass edge.",
      glows: "Ambient back-lighting using blurred radial gradients (filter: blur(80px) to blur(140px)) positioned beneath glass layers.",
      restrictions: [
        "Never use completely flat solid opaque panels (#ffffff or #000000) for cards.",
        "Never use pure black or harsh dark drop shadows without an inner light bevel.",
        "Never place low-contrast grey text directly over busy background gradients.",
        "Never over-saturate background blur beyond readability (keep backdrop-blur between 12px and 28px).",
      ],
    },
    typography: {
      display: "Crisp modern sans-serif (Inter, SF Pro, or Geist) with tracking-tight (-0.02em to -0.04em) and medium to semibold weights.",
      body: "High-legibility sans-serif with line-height 1.6 to 1.7. Ensure foreground text contrast ratio exceeds 4.5:1 against the computed glass surface.",
      hierarchy: "H1 48-72px, H2 32-44px, H3 20-28px, Body 14-16px, Micro/Mono telemetry 11-13px with tracking-wider and uppercase.",
      letterSpacing: "-0.03em for headlines, normal for body, +0.06em for labels and metadata.",
    },
    layout: {
      grid: "Flexible 12-column responsive layout with max-w-7xl centered container.",
      spacing: "Generous breathing room (80px to 140px section gutters) to emphasize spatial elevation.",
      composition: "Layered floating architecture where foreground cards partially overlap luminous background elements.",
      density: "Balanced to spacious; avoid crammed borders that break the illusion of physical glass sheets.",
    },
    surfaces: {
      backdropFilter: "backdrop-blur-md (12px) for secondary surfaces, backdrop-blur-xl (20-24px) for prominent hero panels and navigation bars.",
      transparency: "4% to 12% white alpha on dark themes (bg-white/[0.05] - bg-white/[0.12]); in light mode, use 40% to 70% white alpha.",
      borders: "Subtle 1px boundary (border border-white/10). Always reinforce with an inner specular line: shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)].",
      depth: "Multi-plane stacking using z-indices: Z-0 ambient canvas lights, Z-10 base cards, Z-20 active floating widgets, Z-50 sticky frosted navbar.",
      specularReflections: "Linear gradient borders or pseudo-elements that simulate light reflecting along the top and left bevels.",
    },
    components: {
      navigation:
        "Sticky, floating frosted pill or full-width bar with backdrop-blur-xl, bg-white/[0.06], border-white/15, and subtle shadow-glass-sm. Includes brand mark, navigation pills with hover sheen, and glass action buttons.",
      cards:
        "Rounded-2xl to rounded-3xl containers with bg-white/[0.06], backdrop-blur-lg, border border-white/10, shadow-[0_8px_32px_0_rgba(0,0,0,0.37)], and an inner specular top highlight.",
      buttons:
        "Primary: Luminous gradient or frosted surface (bg-white/10 hover:bg-white/20 border border-white/25 text-white shadow-[0_0_20px_rgba(56,189,248,0.25)]). Secondary: Ghost glass with hover border-white/30.",
      modals:
        "Elevated dialogs with heavy backdrop blur (backdrop-blur-2xl), dark overlay (bg-black/60), crisp glass borders, and soft glowing ambient rim.",
      inputs:
        "Frosted text fields (bg-white/[0.04] focus:bg-white/[0.08] border-white/15 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 placeholder-white/40).",
      dataSurfaces:
        "Glass metric tiles featuring animated live status dots, monospace telemetry metrics, and glowing progress indicators.",
    },
    interaction: {
      hoverBehavior:
        "Smooth transition: hover:translate-y-[-2px] or hover:translate-y-[-4px], hover:border-white/25, hover:bg-white/[0.09], and soft specular glow expansion.",
      motion:
        "CSS transitions of 200ms to 300ms using ease-out. Floating background orbs use slow ambient keyframe animations (8s-12s duration).",
      microinteractions:
        "Interactive tab switching with glass indicator sliding or fading, collapsible glass accordions with smooth max-height transitions, and interactive slider controls that update real-time glass opacity/blur.",
      scroll:
        "Smooth scroll navigation targeting section IDs with sticky frosted header retaining backdrop blur across the entire page.",
    },
    responsiveBehavior: {
      mobile:
        "Stack cards vertically, reduce border-radius slightly (from 24px to 16px), convert horizontal nav links into a frosted expandable hamburger drawer, and reduce backdrop-blur to 12px for mobile GPU performance.",
      tablet:
        "2-column grid reflow, maintain backdrop-blur-md, condense horizontal padding.",
      desktop:
        "Full 3-column / 4-column feature grids, floating interactive console with live telemetry, layered ambient orbs.",
    },
    accessibility: [
      "Ensure all body text maintains at least a 4.5:1 contrast ratio against the combined background + glass panel.",
      "Always provide solid fallback background colors for clients with backdrop-filter disabled or unsupported.",
      "Support prefers-reduced-motion by disabling floating orb animations and infinite keyframe loops.",
      "Ensure all interactive glass elements (buttons, inputs, tabs) have clear :focus-visible outlines (e.g. ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-950).",
    ],
    avoid: [
      "Avoid completely flat opaque cards with no backdrop-blur or translucency.",
      "Avoid oversaturated, rainbow gradients that look like chaotic 2020 dribbble shots.",
      "Avoid random decorative gradient blobs that float arbitrarily over content and obscure text.",
      "Avoid unbordered glass panels (without borders, translucent layers blur into an indistinct grey soup).",
      "Avoid generic AI startup tropes like generic floating 3D spheres or purple-on-black neon mush.",
      "Avoid poor contrast grey text on translucent white panels.",
    ],
    rawPrompt: `You are an expert design technologist implementing the Glassmorphism visual language for modern web applications.

Design Rules for Glassmorphism:
1. Surfaces: Use translucent, backdrop-filtered containers. Base styling: bg-white/[0.06] backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]. Add an inner light bevel: shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)].
2. Ambient Lighting: Never place glass panels on flat monochrome backdrops. Place subtle, deep radial gradients (e.g., cyan #06b6d4, violet #8b5cf6, indigo #4338ca) blurred at 100px+ behind the panels so the glass optics refract real color.
3. Borders & Specular Highlights: Glass requires defined edges to separate planes. Use 1px borders with white alpha (border-white/15 to border-white/30) or top-weighted borders (border-t-white/30).
4. Typography & Hierarchy: High-contrast white text (text-white for headings, text-slate-300 for body). Never use low-contrast grey on frosted glass. Maintain clean geometric sans-serif typography with tight letter spacing.
5. Interactive Polish: On hover, elevate cards with translateY(-3px), brighten background alpha slightly (bg-white/[0.10]), and expand the specular border glow.
6. What to Avoid: Do not create muddy grey cards, do not omit borders, do not use excessive saturated rainbow gradients, and never sacrifice accessibility contrast.`,
  },
  codeFiles: [
    {
      filename: "GlassmorphismWebsite.tsx",
      language: "tsx",
      description: "Canonical full website implementation combining all glass sections into a unified responsive application.",
      code: `import React, { useState } from "react";
import { GlassNavbar } from "./components/GlassNavbar";
import { GlassHero } from "./components/GlassHero";
import { GlassFeatures } from "./components/GlassFeatures";
import { GlassInteractiveConsole } from "./components/GlassInteractiveConsole";
import { GlassMetrics } from "./components/GlassMetrics";
import { GlassPricing } from "./components/GlassPricing";
import { GlassModal } from "./components/GlassModal";
import { GlassCTA } from "./components/GlassCTA";
import { GlassFooter } from "./components/GlassFooter";

export const GlassmorphismWebsite: React.FC<{ isEmbedded?: boolean }> = ({ isEmbedded = false }) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen w-full bg-[#070a12] text-white selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden font-sans">
      {/* Dynamic Ambient Optical Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-transparent blur-[120px] animate-pulse-subtle" />
        <div className="absolute top-[35%] -right-40 w-[650px] h-[650px] rounded-full bg-gradient-to-bl from-purple-600/20 via-indigo-600/15 to-transparent blur-[140px] animate-float-slow" />
        <div className="absolute bottom-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-cyan-600/15 via-emerald-500/10 to-transparent blur-[110px]" />
        {/* Subtle optical mesh grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Content Tree */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <GlassNavbar onOpenModal={() => setActiveModal("console")} />
        <main className="flex-grow space-y-24 sm:space-y-32 pb-24">
          <GlassHero onLaunchDemo={() => setActiveModal("console")} />
          <GlassInteractiveConsole />
          <GlassFeatures />
          <GlassMetrics />
          <GlassPricing onSelectPlan={() => setActiveModal("pricing")} />
          <GlassCTA onGetStarted={() => setActiveModal("console")} />
        </main>
        <GlassFooter />
      </div>

      {/* Interactive Glass Modal */}
      {activeModal && (
        <GlassModal
          type={activeModal}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
};`,
    },
    {
      filename: "GlassHero.tsx",
      language: "tsx",
      description: "Hero section featuring translucent badge, multi-layered depth, and interactive prompt bar.",
      code: `import React, { useState } from "react";
import { Sparkles, ArrowRight, Play, Layers, Shield, Cpu } from "lucide-react";

export const GlassHero: React.FC<{ onLaunchDemo: () => void }> = ({ onLaunchDemo }) => {
  const [promptText, setPromptText] = useState("Architect a reactive spatial interface with neural caching");

  return (
    <section className="relative pt-32 sm:pt-40 px-4 sm:px-6 max-w-7xl mx-auto text-center">
      {/* Translucent pill badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] text-xs sm:text-sm text-cyan-200 mb-8 transition-all hover:bg-white/[0.1] hover:border-cyan-400/40">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
        <span className="font-medium">Glassmorphism Canonical Architecture</span>
        <span className="w-1 h-1 rounded-full bg-cyan-400/60" />
        <span className="text-white/60">AetherOS v4.2</span>
      </div>

      {/* Main Headline */}
      <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.1]">
        Optical depth for the <br />
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-white to-purple-300">
          next computing era
        </span>
      </h1>

      <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
        Experience a living visual language built on multi-plane refraction, frosted translucency, and reactive ambient illumination.
      </p>

      {/* Interactive Control / Prompt Bar in Glass */}
      <div className="mt-10 max-w-2xl mx-auto">
        <div className="relative p-1.5 rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.3)] flex flex-col sm:flex-row items-center gap-2 transition-all focus-within:border-cyan-400/60 focus-within:shadow-[0_0_30px_rgba(6,182,212,0.25)]">
          <div className="flex items-center gap-2.5 px-3 py-2 w-full text-left">
            <Cpu className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <input
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              className="bg-transparent text-sm text-white placeholder-white/40 focus:outline-none w-full"
              placeholder="Enter neural telemetry command..."
            />
          </div>
          <button
            onClick={onLaunchDemo}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex-shrink-0 active:scale-[0.98]"
          >
            <span>Execute</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Key Architectural Value Badges */}
      <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto">
        {[
          { icon: Layers, label: "Triple Layer Depth", desc: "Z-axis refractive stacking" },
          { icon: Shield, label: "Specular Highlight", desc: "Inner 1px edge reflections" },
          { icon: Cpu, label: "Ambient Luminescence", desc: "Diffused background illumination" },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-3.5 sm:p-4 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 text-left hover:bg-white/[0.08] hover:border-white/20 transition-all group"
            >
              <Icon className="w-4 h-4 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs sm:text-sm font-semibold text-white">{item.label}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{item.desc}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
};`,
    },
    {
      filename: "GlassInteractiveConsole.tsx",
      language: "tsx",
      description: "Interactive live workspace demonstrating real-time glass controls: blur slider, opacity tuner, and tabbed inspection.",
      code: `import React, { useState } from "react";
import { Sliders, Eye, Code, Layers, Zap, Activity, CheckCircle2 } from "lucide-react";

export const GlassInteractiveConsole: React.FC = () => {
  const [blurLevel, setBlurLevel] = useState<number>(20);
  const [opacityLevel, setOpacityLevel] = useState<number>(8);
  const [activeTab, setActiveTab] = useState<"viewport" | "telemetry" | "tokens">("viewport");

  return (
    <section id="console" className="px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="relative rounded-3xl p-6 sm:p-8 bg-white/[0.05] backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.25)]">
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Live Glassmorphic Engine Lab
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Adjust refractive physics and observe optical blur response in real time.
            </p>
          </div>

          {/* Tab selector */}
          <div className="inline-flex p-1 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-md">
            {(["viewport", "telemetry", "tokens"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={\`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all \${
                  activeTab === tab
                    ? "bg-white/15 text-white shadow-[0_2px_8px_rgba(0,0,0,0.3)] border border-white/20"
                    : "text-slate-400 hover:text-white"
                }\`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Console Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-start">
          {/* Controls column */}
          <div className="lg:col-span-4 space-y-5 bg-white/[0.03] p-5 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300 uppercase tracking-wider">
              <Sliders className="w-3.5 h-3.5" />
              <span>Optical Parameters</span>
            </div>

            {/* Blur Slider */}
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                <span>Backdrop Blur</span>
                <span className="font-mono text-cyan-300">{blurLevel}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={blurLevel}
                onChange={(e) => setBlurLevel(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Opacity Slider */}
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                <span>Surface Alpha</span>
                <span className="font-mono text-cyan-300">{opacityLevel}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="25"
                value={opacityLevel}
                onChange={(e) => setOpacityLevel(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Specular highlights info */}
            <div className="pt-3 border-t border-white/10 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Specular Bevel: 1px top highlight</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Shadow: 0 20px 50px rgba(0,0,0,0.45)</span>
              </div>
            </div>
          </div>

          {/* Interactive Live Surface Testbed */}
          <div className="lg:col-span-8">
            <div className="relative rounded-2xl overflow-hidden p-6 sm:p-8 min-h-[300px] border border-white/10 flex items-center justify-center">
              {/* Background gradient behind the glass target */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/25 via-purple-600/30 to-rose-500/20" />
              <div className="absolute w-32 h-32 rounded-full bg-cyan-400/40 blur-2xl top-4 left-6" />
              <div className="absolute w-40 h-40 rounded-full bg-purple-500/50 blur-3xl bottom-4 right-10" />

              {/* Dynamic Glass Surface being tuned */}
              <div
                style={{
                  backdropFilter: \`blur(\${blurLevel}px)\`,
                  WebkitBackdropFilter: \`blur(\${blurLevel}px)\`,
                  backgroundColor: \`rgba(255, 255, 255, \${opacityLevel / 100})\`,
                }}
                className="relative z-10 w-full max-w-md p-6 rounded-2xl border border-white/25 shadow-[0_16px_36px_rgba(0,0,0,0.4),inset_0_1px_0_0_rgba(255,255,255,0.4)] transition-all duration-150"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
                      <Zap className="w-4 h-4 text-cyan-300" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">Dynamic Glass Tile</div>
                      <div className="text-[11px] text-white/70 font-mono">
                        blur({blurLevel}px) / alpha({opacityLevel}%)
                      </div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-cyan-400/20 text-cyan-200 border border-cyan-400/30">
                    Live Optical
                  </span>
                </div>
                <p className="text-xs text-white/90 leading-relaxed">
                  Notice how the underlying colors bleed softly into this container while text sharpness is preserved by the specular highlight border.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};`,
    },
  ],
};
