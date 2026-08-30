import { CanonicalTheme, ThemeModifier, VisualTokens, AIRecipe, CodeFile } from "@/types/theme";
import { glassmorphismTheme } from "./glassmorphism";
import { TAXONOMY_THEMES, TaxonomyThemeItem } from "./catalogue-taxonomy";
import { THEME_DESIGN_SPECS } from "./design-specs";

export const IMPLEMENTED_THEMES: Record<string, CanonicalTheme> = {
  glassmorphism: glassmorphismTheme,
};

// Cache for generated themes
const themeCache: Record<string, CanonicalTheme> = {
  glassmorphism: glassmorphismTheme,
};

function getTailoredThemeData(item: TaxonomyThemeItem) {
  switch (item.slug) {
    case "bauhaus":
      return {
        bg: "#F4F2EC",
        fg: "#111111",
        accent: "#D02020",
        displayFont: "Herbert Bayer Universal, Futura, sans-serif",
        philosophy: "Form follows function; art and technology: a new unity. Elimination of superfluous ornament in favor of primary geometric solids and structural clarity.",
        rawPrompt: `You are implementing the canonical BAUHAUS design system.
PRIMARY PRINCIPLES:
1. Primary geometric shapes only: Squares, circles, equilateral triangles.
2. Primary color palette: Cadmium Red (#D02020), Chrome Yellow (#F4C430), Cobalt Blue (#1050A0), stark black (#111111), and off-white/cream (#F4F2EC).
3. Asymmetric equilibrium: Dynamic diagonal typographic composition balanced against orthogonal structural grid lines.
4. Structural transparency: Expose the construction. Zero artificial drop shadows, zero organic blur, zero skeuomorphism.
5. Typography: Functional geometric sans-serif (Herbert Bayer Universal / Futura) with strong hierarchical scale contrast.`,
      };

    case "art-nouveau":
      return {
        bg: "#F7F3E9",
        fg: "#243320",
        accent: "#D4AF37",
        displayFont: "Belle Époque Serif, Cormorant Garamond, serif",
        philosophy: "Nature is the supreme architect. Sinuous whiplash linework, botanical contours, and decorative floral unity transform functional spaces into poetic environments.",
        rawPrompt: `You are implementing the canonical ART NOUVEAU design system.
PRIMARY PRINCIPLES:
1. Sinuous organic linework: Elegant whiplash curves, curving botanical stems, and undulating asymmetric framing.
2. Earth & Antique palette: Sage Green (#3D5236), Warm Parchment (#F7F3E9), Antique Gold (#D4AF37), Dusty Rose (#C48286), Deep Olive (#243320).
3. Botanical ornamentation: Intricate floral medallions, carved arch motifs, and organic border flourishes.
4. High-contrast display serif typography: Elongated letterforms, expressive ligatures, and romantic titles.
5. Avoid rigid square grids or brutalist boxiness. Every container should feel organically grown and gracefully framed.`,
      };

    case "y2k":
      return {
        bg: "#CBD5E1",
        fg: "#0F172A",
        accent: "#F43F5E",
        displayFont: "Cyber Techno Display, Arial Black, sans-serif",
        philosophy: "Early-digital optimism celebrating metallic liquid chrome, tactile plastic bubbles, cyber-pill form factors, and futuristic portable media hardware.",
        rawPrompt: `You are implementing the canonical Y2K (CYBER-2000s) design system.
PRIMARY PRINCIPLES:
1. Liquid chrome & metallic gradients: Specular silver bevels, metallic chassis, and reflective pill buttons.
2. Color palette: Liquid Silver (#E2E8F0), Ice Cyan (#38BDF8), Cyber Pink (#F43F5E), Electric Royal Blue (#2563EB), and Deep Navy (#0F172A).
3. Bubble form-factors: Heavy border radii, rounded cyber-pill tags, and plastic candy shells inspired by iMac G3 and early MP3 players.
4. Hardware LCD displays: Monospace digital readouts, equalizer bars, track metadata, and scanline overlays.
5. Avoid modern flat minimalism. Emphasize early-millennium techno-optimism with dimensional bevels and holographic accents.`,
      };

    case "frutiger-aero":
      return {
        bg: "#38BDF8",
        fg: "#0F172A",
        accent: "#0284C7",
        displayFont: "Frutiger, Segoe UI, sans-serif",
        philosophy: "An optimistic convergence of high-gloss translucent technology and clean ecological nature: sky blue atmosphere, lush green hills, water droplets, and glass orbs.",
        rawPrompt: `You are implementing the canonical FRUTIGER AERO (2004-2012) design system.
PRIMARY PRINCIPLES:
1. High-gloss translucent surfaces: Glass window chrome with soft blur, top specular light reflections, and transparent taskbars.
2. Ecological nature palette: Clear Sky Blue (#38BDF8 / #0284C7), Vivid Grass Green (#22C55E), Sunlight Gold (#FACC15), and Pure White (#FFFFFF).
3. Skeuomorphic nature motifs: Realistic water droplets, sunlight lens flares, glass sphere widgets, and open sky horizons.
4. Tactile gel buttons: Dimensional aqua bubble buttons with bright specular highlights on top and rich colored shadows below.
5. Avoid dark dystopian cyberpunk or flat corporate monochrome. Frutiger Aero is clean, radiant, optimistic, and human-friendly.`,
      };

    case "cyberpunk":
      return {
        bg: "#050508",
        fg: "#00F0FF",
        accent: "#FF0055",
        displayFont: "Rajdhani, JetBrains Mono, monospace",
        philosophy: "High tech, low life. Gritty pitch-black canvas violently punctured by radioactive neon laser frequencies, HUD telemetry, and hazard tape diagonals.",
        rawPrompt: `You are implementing the canonical CYBERPUNK design system.
PRIMARY PRINCIPLES:
1. Deep pitch-black substrate: Pure obsidian (#050508) and dark tactical gray (#0B0C14).
2. Radioactive laser accents: Neon Cyan (#00F0FF), Neon Magenta (#FF0055), Hazard Yellow (#FFE600).
3. Tactical framing: Angled chamfered corners (clip-path / 45-deg cuts), industrial hazard tape stripes, and crosshair reticles.
4. CRT scanline visual noise: Subtle horizontal scanlines, glitch chromatic aberration on key headers, and monospace data readouts.
5. Extreme contrast and visual density: Telemetry coordinates, status logs, and high-frequency technical indicators.`,
      };

    case "neo-brutalism":
      return {
        bg: "#FEF08A",
        fg: "#000000",
        accent: "#F472B6",
        displayFont: "Public Sans, Archivo Black, sans-serif",
        philosophy: "High-voltage graphic impact: 4px solid black borders, hard unblended 90-degree drop shadows, electric saturated pastels, and quirky sticker badges.",
        rawPrompt: `You are implementing the canonical NEO-BRUTALISM design system.
PRIMARY PRINCIPLES:
1. 3px-4px solid black borders on all cards, buttons, badges, and structural sections.
2. Hard unblended offset drop shadows: shadow-[5px_5px_0px_#000] or shadow-[6px_6px_0px_#000]. Zero gaussian blur.
3. Saturated color blocking: Acid Yellow (#FEF08A), Bubblegum Pink (#F472B6), Cyan (#67E8F9), Mint (#A7F3D0), Pure White (#FFFFFF).
4. Raw interactive physics: On hover/active, translate-x-1 translate-y-1 and reduce shadow offset for a physical tactile snap.
5. Bold uppercase typography with thick black sticker tags and high contrast.`,
      };

    case "swiss-international":
      return {
        bg: "#FAFAFA",
        fg: "#111111",
        accent: "#E53935",
        displayFont: "Neue Haas Grotesk, Helvetica, sans-serif",
        philosophy: "Objective order and mathematical proportion: strict 12-column asymmetrical grid, massive grotesque headlines, and disciplined vermillion accents.",
        rawPrompt: `You are implementing the canonical SWISS INTERNATIONAL TYPOGRAPHIC STYLE.
PRIMARY PRINCIPLES:
1. Strict mathematical grid: Asymmetric 12-column alignment with disciplined spatial tension.
2. Typography-led hierarchy: Helvetica / Neue Haas Grotesk with massive scale contrast, tight leading (0.95), and flush-left ragged-right text.
3. Restrained color: Neutral white/light-gray canvas, solid black text, and single purposeful accent (Vermillion Red #E53935).
4. Objective clarity: Zero decorative illustration, zero dropshadows, zero gradients. Information presented with architectural authority.`,
      };

    case "terminal":
      return {
        bg: "#080C08",
        fg: "#39FF14",
        accent: "#22c55e",
        displayFont: "JetBrains Mono, Courier New, monospace",
        philosophy: "Authentic phosphor CRT command line computing: monospace typography, live interactive command shell, system telemetry, and green phosphor scanlines.",
        rawPrompt: `You are implementing the canonical TERMINAL design system.
PRIMARY PRINCIPLES:
1. Monospace exclusively: All headlines, body, labels, and prompts must render in JetBrains Mono / Monospace.
2. Phosphor palette: Phosphor Black (#080C08), Electric Neon Green (#39FF14), and Dark Matrix Forest (#1E3A1A).
3. Working interactive CLI prompt: Accepts commands, prints stdout, and maintains history.
4. CRT scanline overlay simulating hardware cathode ray tubes.
5. Zero modern rounded cards or gradients. Pure utilitarian command console.`,
      };

    case "neumorphism":
      return {
        bg: "#E0E5EC",
        fg: "#4D5B7C",
        accent: "#3B82F6",
        displayFont: "Inter, sans-serif",
        philosophy: "Soft extruded physical surfaces emerging organically from the background plane via dual light sources: top-left specular illumination and bottom-right ambient drop occlusion.",
        rawPrompt: `You are implementing the canonical NEUMORPHISM (SOFT UI) design system.
PRIMARY PRINCIPLES:
1. Dual-shadow light physics: Convex surfaces use shadow-[-6px_-6px_12px_rgba(255,255,255,0.8),6px_6px_12px_rgba(163,177,198,0.6)]. Concave surfaces use inset shadows.
2. Background-element unity: Surface color must match background color (#E0E5EC) perfectly.
3. Tactile hardware components: Extruded circular volume dials, physical hardware rocker switches, and recessed slider tracks.
4. Zero solid black borders or stark strokes. Depth is conveyed purely through specular highlights and soft drop shadows.`,
      };

    case "luxury":
      return {
        bg: "#FAF8F5",
        fg: "#1C1A17",
        accent: "#D4AF37",
        displayFont: "Cinzel, Cormorant Garamond, serif",
        philosophy: "Silence is the ultimate expression of luxury: ultra-refined serif typography, spacious warm-charcoal and champagne negative space, and understated gold foil accents.",
        rawPrompt: `You are implementing the canonical QUIET LUXURY / HIGH FASHION design system.
PRIMARY PRINCIPLES:
1. Spacious negative space: Generous margins and deliberate pauses between compositions.
2. Aristocratic palette: Warm Parchment (#FAF8F5), Deep Charcoal (#1C1A17), Muted Cashmere (#E5DFD7), Brushed Gold (#D4AF37).
3. Refined editorial serif typography with light weights, wide letter-spacing, and italic flourishes.
4. Curated lookbook presentations with private atelier consultation modals.
5. Avoid cheap neon gradients, harsh brutalist borders, or aggressive animations.`,
      };

    case "editorial-magazine":
      return {
        bg: "#FBFBFA",
        fg: "#191919",
        accent: "#000000",
        displayFont: "Playfair Display, Georgia, serif",
        philosophy: "Words as architecture: multi-column newspaper print layout, masthead issue headers, pull quotes, literary drop-caps, and reading-oriented composition.",
        rawPrompt: `You are implementing the canonical EDITORIAL MAGAZINE / NEWSPAPER design system.
PRIMARY PRINCIPLES:
1. Print-inspired newspaper columns: Multi-column continuous text flow with authentic pica spacing.
2. Editorial masthead: Volume, issue number, date, publication title, and thin black rule dividers.
3. Literary pull quotes with prominent border-left accent and italic serif emphasis.
4. Drop-caps: First letter of opening paragraph styled with prominent scale.
5. Paper substrate tone: Off-white newsprint (#FBFBFA) and high-contrast deep ink (#191919).`,
      };

    case "minimalism":
      return {
        bg: "#FFFFFF",
        fg: "#000000",
        accent: "#000000",
        displayFont: "Inter, Helvetica Neue, sans-serif",
        philosophy: "Radical reduction and elimination of the superfluous: whitespace is structural matter, 1px hairline rules, zero drop shadows, and pure monochrome restraint.",
        rawPrompt: `You are implementing the canonical MINIMALISM design system.
PRIMARY PRINCIPLES:
1. Elimination of all non-essential elements: Zero drop shadows, zero gradients, zero decorative illustrations.
2. Monochrome discipline: Pure white background (#FFFFFF), absolute black text (#000000), subtle neutral gray dividers.
3. Spatial proportion: Generous whitespace establishes visual gravity and reading focus.
4. Typography: Neutral sans-serif with strict size hierarchy and light-to-medium weights.`,
      };

    case "de-stijl":
      return {
        bg: "#F5F3ED",
        fg: "#111111",
        accent: "#D02020",
        displayFont: "Futura, sans-serif",
        philosophy: "Neoplasticism orthogonal harmony: primary colors (Cadmium Red, Cobalt Blue, Yellow), thick black dividing structural lines, and asymmetric rectangular planar balance.",
        rawPrompt: `You are implementing the canonical DE STIJL design system.
PRIMARY PRINCIPLES:
1. Pure primary palette: Red (#D02020), Blue (#0044EE), Yellow (#FFDD00), Black (#000000), Off-White (#F5F3ED).
2. Orthogonal geometry: Strict horizontal and vertical intersections at 90-degree right angles. Zero diagonals. Zero curves.
3. Structural lines: 6px to 8px solid black borders defining planar boundaries.
4. Planar equilibrium: Spatial balance achieved through asymmetrical proportions.`,
      };

    case "constructivism":
      return {
        bg: "#E8E4D8",
        fg: "#111111",
        accent: "#E52B20",
        displayFont: "Public Sans, Impact, sans-serif",
        philosophy: "Russian avant-garde production art: aggressive diagonal wedges, agitprop typography, rotational tension, and raw industrial red, black, and paper-white.",
        rawPrompt: `You are implementing the canonical CONSTRUCTIVISM design system.
PRIMARY PRINCIPLES:
1. Rotational spatial agitation: Diagonals (rotate -6deg to -15deg) creating dynamic directional tension.
2. Geometric wedges: Angular polygon red and black arrows (El Lissitzky wedge geometry).
3. Industrial propaganda typography: Bold sans-serif block headers with megaphone visual gravity.
4. Material honesty: Unadorned industrial Cadmium Red (#E52B20), Pitch Black (#111111), and Raw Cream (#E8E4D8).`,
      };

    case "accounting":
      return {
        bg: "#F4F6F8",
        fg: "#1E293B",
        accent: "#059669",
        displayFont: "JetBrains Mono, monospace",
        philosophy: "Enterprise double-entry ledger rigor: debit/credit columns balancing to zero variance, green-bar accounting paper bands, and trial balance reconciliation.",
        rawPrompt: `You are implementing the canonical ACCOUNTING / GENERAL LEDGER design system.
PRIMARY PRINCIPLES:
1. Double-entry equation: Strict Debit (DR) and Credit (CR) columnar alignment with zero-variance balance checks.
2. Green-bar continuous paper row alternation (bg-[#F0FDF4] alternating with pure white).
3. Tabular numeric alignment: Monospace figures with right-aligned decimal points.
4. Audit traceability: Reference journal entry IDs (JE-1042) and account chart codes (1010, 2010, 4010).`,
      };

    case "technical":
      return {
        bg: "#030908",
        fg: "#39FF14",
        accent: "#00FF88",
        displayFont: "JetBrains Mono, monospace",
        philosophy: "Naval acoustic submarine sonar console: rotating Plan Position Indicator (PPI) circular sweep, concentric range rings, and hydrophone frequency waterfalls.",
        rawPrompt: `You are implementing the canonical SONAR / NAVAL ACOUSTIC design system.
PRIMARY PRINCIPLES:
1. Circular PPI radar display: Rotating radial sweep arm with concentric range rings and bearing angles (000° to 360°).
2. Phosphor nocturnal palette: Deep sea abyss black (#030908) and glowing phosphor emerald (#00FF88).
3. Hydrophone waterfall spectrogram: Passive acoustic frequency waterfall displaying target propeller cavitation.
4. CRT cathode ray scanlines and target track classification markers.`,
      };

    case "paper-cut":
      return {
        bg: "#F7F5EE",
        fg: "#292524",
        accent: "#E11D48",
        displayFont: "Cinzel, serif",
        philosophy: "Japanese origami paper folding atelier: polygonal facets, mountain and valley crease lines, and 3D cardstock drop shadows.",
        rawPrompt: `You are implementing the canonical ORIGAMI / PAPER CUT design system.
PRIMARY PRINCIPLES:
1. Polygonal paper facets: Geometric triangular paper folds with subtle lighting gradients simulating 3D relief.
2. Crease patterns: Dashed mountain folds and dotted valley folds delineating geometric folding axes.
3. Traditional kami color palette: Echizen Vermillion (#E11D48), Indigo (#1D4ED8), Emerald (#059669), Gold (#D97706) on Washi paper (#F7F5EE).
4. Zero cuts, zero adhesive: Pure planar tension and folded paper architecture.`,
      };

    case "16-bit-rpg":
      return {
        bg: "#050614",
        fg: "#F3F4F6",
        accent: "#FBBF24",
        displayFont: "Courier New, monospace",
        philosophy: "16-Bit Super Nintendo retro RPG: midnight blue double-border dialogue boxes, pixelated bitmap typography, turn-based battle commands, and HP/MP stat gauges.",
        rawPrompt: `You are implementing the canonical 16-BIT RPG design system.
PRIMARY PRINCIPLES:
1. Classic SNES window frames: Midnight blue gradient (#001040) with 4px crisp white borders and corner notches.
2. Turn-based battle menu: Classic command actions (ATTACK, MAGIC, ITEM, DEFEND, RUN).
3. Segmented stat bars: 8-bit segmented health (HP) and mana (MP) gauges with level badges.
4. Dialogue narrative boxes: Typewriter letter cadence and pixel font styling.`,
      };

    case "maximalism":
      return {
        bg: "#FA00FF",
        fg: "#000000",
        accent: "#FFE600",
        displayFont: "Impact, sans-serif",
        philosophy: "Sensory abundance and deliberate visual overload: overlapping rotated sticker badges, clashing animal patterns, chaotic typography, and saturated hyper-pop neons.",
        rawPrompt: `You are implementing the canonical MAXIMALISM design system.
PRIMARY PRINCIPLES:
1. Sensory overload: Layered collage elements refusing polite white negative space.
2. Clashing high-voltage palette: Saturated Magenta (#FA00FF), Acid Yellow (#FFE600), Slime Green (#00FF66), Laser Cyan (#00F0FF).
3. Overlapping sticker badges with heavy borders and chaotic rotation angles.
4. Aggressive typography: Colliding leading, distorted outlines, and scream-scale headings.`,
      };

    case "flat-design":
      return {
        bg: "#ECF0F1",
        fg: "#2C3E50",
        accent: "#1ABC9C",
        displayFont: "Inter, sans-serif",
        philosophy: "Radical 2D flatness: zero gradients, zero drop shadows, zero bevels, solid primary color blocking, and clean geometric typography.",
        rawPrompt: `You are implementing the canonical FLAT DESIGN (2012–2014) design system.
PRIMARY PRINCIPLES:
1. Radical 2D flatness: Absolute elimination of drop shadows, gradients, and specular bevels.
2. Authentic flat color palette: Turquoise (#1ABC9C), Emerald (#2ECC71), Peter River (#3498DB), Alizarin (#E74C3C), Midnight Blue (#2C3E50).
3. Sharp or 2px-4px rounded rectangles defining crisp interactive surfaces.
4. Bold sans-serif typography with clean hierarchy and solid icon silhouettes.`,
      };

    case "claymorphism":
      return {
        bg: "#FFF7ED",
        fg: "#9A3412",
        accent: "#FB923C",
        displayFont: "Nunito, sans-serif",
        philosophy: "3D inflated pillowy clay volumes: dual soft inner shadows simulating rounded rubberized clay, warm pastel tones, and squishy tactile physics.",
        rawPrompt: `You are implementing the canonical CLAYMORPHISM design system.
PRIMARY PRINCIPLES:
1. Inflated pillowy volumes: Rounded-3xl corners with dual directional inner shadows creating 3D rounded thickness.
2. Dual inner lighting: Top-left light specular inner shadow (inset 8px 8px 16px rgba(255,255,255,0.8)) + Bottom-right dark occlusion inner shadow (inset -8px -8px 16px rgba(0,0,0,0.15)).
3. Warm pastel clay palette: Peach (#FED7AA), Mint (#BBF7D0), Lavender (#E9D5FF).
4. Squishy interactive physics: Elements depress like soft plasticine on click.`,
      };

    case "aurora-ui":
      return {
        bg: "#04060E",
        fg: "#F1F5F9",
        accent: "#06B6D4",
        displayFont: "Inter, sans-serif",
        philosophy: "Ethereal luminous spectral blur fields: flowing ambient aurora gradients drifting across deep space with frosted glass floating panels.",
        rawPrompt: `You are implementing the canonical AURORA UI design system.
PRIMARY PRINCIPLES:
1. Multi-chromatic radial light fields: Violet, Cyan, Emerald, and Magenta blending with extreme gaussian blur radii (120px–150px).
2. Deep space substrate: Deep obsidian background (#04060E) maximizing perceived spectral vibrance.
3. Frosted glass floating panels: High optical background blur (backdrop-blur-2xl) with subtle 1px white border reflections.
4. Atmospheric ambient motion and glowing interactive triggers.`,
      };

    case "skeuomorphism":
      return {
        bg: "#1A1817",
        fg: "#E8E6E3",
        accent: "#B3804D",
        displayFont: "Playfair Display, serif",
        philosophy: "Physical analog craftsmanship: textured pebble saddle leather, brushed stainless steel knurled dials, and glass lens reflections.",
        rawPrompt: `You are implementing the canonical SKEUOMORPHISM design system.
PRIMARY PRINCIPLES:
1. Physical tactile materials: Textured saddle leather (#1A1817), milled brass (#B3804D), and brushed steel bezels.
2. Directional lighting & shadows: Multiple bevels and inset drop-shadows creating real mechanical depth.
3. Realistic mechanical controls: Rotary click-dials, tactile shutter buttons, and analog indicators.
4. Glass refraction and specular lens flare reflections.`,
      };

    case "material-design":
      return {
        bg: "#ECEFF1",
        fg: "#263238",
        accent: "#E91E63",
        displayFont: "Roboto, sans-serif",
        philosophy: "Quantum paper surfaces: physical z-index elevation shadows (1dp to 24dp), ink ripples, and floating action button hierarchy.",
        rawPrompt: `You are implementing the canonical MATERIAL DESIGN (2.0) design system.
PRIMARY PRINCIPLES:
1. Surfaces as paper sheets: Thickness (1dp) and cast shadows modeling physical elevation off the desk.
2. Primary Indigo (#3F51B5) with high-contrast secondary Pink (#E91E63) accent.
3. Floating Action Button (FAB) anchored for primary screen actions.
4. Strict 8dp spatial grid and Roboto typography.`,
      };

    case "fluent-design":
      return {
        bg: "#1C1F26",
        fg: "#FFFFFF",
        accent: "#0078D4",
        displayFont: "Segoe UI, sans-serif",
        philosophy: "Harmonious digital light: translucent acrylic materials with micro-noise texture, and Reveal lighting following user cursor coordinates.",
        rawPrompt: `You are implementing the canonical FLUENT DESIGN system.
PRIMARY PRINCIPLES:
1. Acrylic material: Tint wash + 30px gaussian blur + micro-noise texture + specular border.
2. Reveal highlight: Dynamic cursor illumination guiding focus across adjacent buttons.
3. Connected animations and depth layers.
4. Microsoft Blue (#0078D4) with neutral translucent glass ribbons.`,
      };

    case "brutalism":
      return {
        bg: "#FFFFFF",
        fg: "#000000",
        accent: "#FF0000",
        displayFont: "Times New Roman, serif",
        philosophy: "Anti-design ethical stance: raw unstyled HTML tables, default browser blue links, 0px sharp corners, and honest unpadded typography.",
        rawPrompt: `You are implementing the canonical RAW BRUTALISM design system.
PRIMARY PRINCIPLES:
1. Raw HTML honesty: Standard browser Times New Roman, default #0000EE blue links, and raw unstyled form inputs.
2. Absolute 0px border radius: Rejection of comforting rounded corners.
3. Zero artificial drop shadows or gradients.
4. Heavy black table rules and unaligned structural tension.`,
      };

    case "newspaper":
      return {
        bg: "#F4EFE6",
        fg: "#1A1815",
        accent: "#1A1815",
        displayFont: "Playfair Display, Georgia, serif",
        philosophy: "Historical broadsheet newsprint: vintage masthead, multi-column justified pica typography with vertical divider rules, and serif drop-caps.",
        rawPrompt: `You are implementing the canonical BROADSHEET NEWSPAPER design system.
PRIMARY PRINCIPLES:
1. Vintage newsprint paper tone (#F4EFE6) and high-contrast deep ink (#1A1815).
2. Multi-column justified pica layout with 1px black vertical dividing rules.
3. Traditional newspaper masthead with volume, date, and double-rule borders.
4. Large serif drop-caps establishing opening paragraph hierarchy.`,
      };

    case "high-fashion":
      return {
        bg: "#0D0D0D",
        fg: "#F5F5F5",
        accent: "#D4AF37",
        displayFont: "Didot, Bodoni MT, serif",
        philosophy: "Haute Couture Parisian runway lookbook: towering Bodoni serif, dramatic negative space, and understated champagne gold foil accents.",
        rawPrompt: `You are implementing the canonical HAUTE COUTURE / HIGH FASHION design system.
PRIMARY PRINCIPLES:
1. Stark black & white negative space with champagne gold foil (#D4AF37) accents.
2. Towering Bodoni / Didot editorial serif typography with light weights and wide tracking.
3. Curated runway silhouette lookbook gallery with fabric specification tags.
4. Private atelier consultation booking interface.`,
      };

    case "industrial":
      return {
        bg: "#1C2024",
        fg: "#E0E2E5",
        accent: "#F59E0B",
        displayFont: "Space Mono, monospace",
        philosophy: "Heavy factory floor HMI: yellow & black diagonal hazard stripes, analog pressure gauge dials (PSI), and emergency stop (E-STOP) controls.",
        rawPrompt: `You are implementing the canonical HEAVY INDUSTRIAL / FACTORY HMI design system.
PRIMARY PRINCIPLES:
1. Safety hazard striping: Repeating 45-degree yellow (#F59E0B) and black diagonal warning stripes.
2. Analog circular pressure gauges and temperature indicators.
3. Prominent Emergency Stop (E-STOP) mushroom button.
4. Riveted steel plate framing (#282E33) with high-contrast status badges.`,
      };

    case "hacker-terminal":
      return {
        bg: "#08090C",
        fg: "#00FF66",
        accent: "#FF003C",
        displayFont: "Courier New, monospace",
        philosophy: "Offensive security red-team shell: poison emerald and blood crimson code buffer, CVE exploit staging, and live interactive bash TTY prompt.",
        rawPrompt: `You are implementing the canonical HACKER TERMINAL / RED TEAM design system.
PRIMARY PRINCIPLES:
1. Nocturnal obsidian (#08090C) with blood crimson (#FF003C) and poison emerald (#00FF66).
2. Live interactive command prompt (root@kali:~#) supporting commands like 'scan', 'inject', 'pwn'.
3. Network port scan recon tables and exploit memory buffers.
4. CRT cathode ray scanline texture.`,
      };

    case "spacecraft":
      return {
        bg: "#02040A",
        fg: "#E0F2FE",
        accent: "#00F0FF",
        displayFont: "Share Tech Mono, monospace",
        philosophy: "Orbital flight avionics: artificial horizon attitude director, orbital trajectory vectors, and RCS thruster propellant telemetry.",
        rawPrompt: `You are implementing the canonical SPACECRAFT FLIGHT AVIONICS design system.
PRIMARY PRINCIPLES:
1. Deep space black (#02040A) with electric cyan (#00F0FF) telemetry vectors.
2. Artificial horizon attitude director indicator with pitch/roll ladders.
3. Consumable telemetry: Hydrazine RCS propellant gauges and mission delta-v budget.
4. Stage separation status and flight director HUD crosshairs.`,
      };

    case "web-1-0":
      return {
        bg: "#000033",
        fg: "#FFFF00",
        accent: "#00FFFF",
        displayFont: "Arial, sans-serif",
        philosophy: "1996 GeoCities nostalgic homepage: tiled starfield dot pattern, blinking under-construction GIF banner, 88x31 button badges, and hit counter.",
        rawPrompt: `You are implementing the canonical WEB 1.0 (1996) design system.
PRIMARY PRINCIPLES:
1. High-saturation 90s web colors: Yellow (#FFFF00), Cyan (#00FFFF), Magenta (#FF00FF), Midnight Blue (#000033).
2. Tiled starfield background and blinking UNDER CONSTRUCTION alert.
3. 88x31 button badges ("Netscape Now", "Made with Notepad", "800x600").
4. Odometer visitor hit counter and interactive guestbook signature form.`,
      };

    default: {
      const fam = (item as any).familyId;
      if (fam === "financial") {
        return {
          bg: "#080B11",
          fg: "#E2E8F0",
          accent: "#10B981",
          displayFont: "JetBrains Mono, Roboto Mono, monospace",
          philosophy: `High-density quantitative telemetry and algorithmic precision: real-time candlestick charts, live order books, and execution interfaces tailored for ${item.name}.`,
          rawPrompt: `You are implementing the ${item.name.toUpperCase()} financial terminal design system.
PRIMARY PRINCIPLES:
1. High information density: Multi-pane workspaces with real-time tickers and depth order books.
2. Monospace numerical tabular figures: Strict decimal alignment for currency and percentage fluctuations.
3. Semantic price shifts: High-visibility Emerald (#10B981) for gains and Crimson (#EF4444) for losses on Obsidian (#080B11).
4. Sub-second feedback: Instant order routing feedback and zero ornamental animations.`,
        };
      }
      if (fam === "gaming") {
        return {
          bg: "#07050F",
          fg: "#F3E8FF",
          accent: "#8B5CF6",
          displayFont: "Rajdhani, Orbitron, sans-serif",
          philosophy: `Tactical esports combat HUD: angular polygon health and shield meters, inventory loot slots, and high-energy neon violet telemetry for ${item.name}.`,
          rawPrompt: `You are implementing the ${item.name.toUpperCase()} gaming interface design system.
PRIMARY PRINCIPLES:
1. Angular HUD framing: Chamfered polygon frames, health/shield status meters, and combat telemetry.
2. High-contrast neon accents: Electric Violet (#8B5CF6), Gold (#EAB308), and Cyan (#06B6D4) against deep obsidian (#07050F).
3. Tactical equipment grids: Grid-based inventory slots with rarity tier borders and stat callouts.
4. High-velocity visual feedback: Dynamic combat notifications and glow status borders.`,
        };
      }
      if (fam === "paper") {
        return {
          bg: "#EFE6D5",
          fg: "#332A22",
          accent: "#B45309",
          displayFont: "Special Elite, Courier Prime, monospace",
          philosophy: `Tactile analog imperfection: torn deckled paper edges, washi tape strips, typewriter typography, and archival rubber stamp badges expressing ${item.name}.`,
          rawPrompt: `You are implementing the ${item.name.toUpperCase()} paper and collage design system.
PRIMARY PRINCIPLES:
1. Physical paper substrates: Warm cream cardstock (#FFFDF8) on rough kraft paper (#EFE6D5).
2. Collage elements: Translucent washi tape strips, paperclip accents, and angled stamps.
3. Typewriter monospace typography with typewriter ribbon ink variation.
4. Handcrafted imperfection: Slight rotation offsets (rotate-[-1deg]) celebrating analog craft.`,
        };
      }
      if (fam === "industrial") {
        return {
          bg: "#00243D",
          fg: "#E0F2FE",
          accent: "#00A3FF",
          displayFont: "Share Tech Mono, Space Mono, monospace",
          philosophy: `Orthographic drafting and mechanical precision: cyan drafting coordinate grids, architectural caliper annotations, and industrial pressure gauges for ${item.name}.`,
          rawPrompt: `You are implementing the ${item.name.toUpperCase()} industrial blueprint design system.
PRIMARY PRINCIPLES:
1. Coordinate drafting grid: Millimeter background grid lines with 24px and 120px subdivisions.
2. Technical blueprint palette: Deep Blueprint Navy (#00243D), Cyan Drafting Lines (#00A3FF), Pure White text.
3. Mechanical instrumentation: Gauge readouts, tolerance annotations (±0.005mm), and title block spec cards.
4. Functional clarity: Elimination of decorative blur in favor of exact dimensional accuracy.`,
        };
      }
      if (fam === "glitch") {
        return {
          bg: "#08080C",
          fg: "#00FFCC",
          accent: "#FF0055",
          displayFont: "VT323, JetBrains Mono, monospace",
          philosophy: `Digital corruption as an expressive aesthetic: RGB channel chromatic aberration, analog VHS tracking lines, buffer overruns, and raw silicon vulnerability for ${item.name}.`,
          rawPrompt: `You are implementing the ${item.name.toUpperCase()} glitch degradation design system.
PRIMARY PRINCIPLES:
1. Chromatic RGB splitting: Red and cyan sub-pixel displacement (text-shadow: -2px 0 red, 2px 0 cyan).
2. VHS tracking scanlines: Horizontal interference lines simulating dropped frame synchronization.
3. Memory buffer artifacts: Corrupted hexadecimal strings, broken border boundaries, and data distortion.
4. High-frequency digital noise on deep obsidian (#08080C).`,
        };
      }
      if (fam === "playful") {
        return {
          bg: "#FFFBEB",
          fg: "#1E293B",
          accent: "#EC4899",
          displayFont: "Fredoka, Nunito, sans-serif",
          philosophy: `Dopamine-infused joy and consumer friendliness: bubbly rounded pills, Memphis geometric squiggles, vibrant pastel color blocks, and bouncy microinteractions for ${item.name}.`,
          rawPrompt: `You are implementing the ${item.name.toUpperCase()} playful friendly design system.
PRIMARY PRINCIPLES:
1. Chunky rounded pills: Large border radii (rounded-3xl, rounded-full) that invite touch engagement.
2. Dopamine-rich palette: Bubblegum Pink (#EC4899), Warm Sun Yellow (#FBBF24), Sky Cyan (#38BDF8) on Warm Cream (#FFFBEB).
3. Bouncy physics: Active shadow depression (shadow-[0_6px_0px] active:translate-y-1 active:shadow-none).
4. Cheerful celebratory microinteractions and emoji accents.`,
        };
      }
      if (fam === "agentic") {
        return {
          bg: "#0A0D14",
          fg: "#E2E8F0",
          accent: "#A855F7",
          displayFont: "Space Grotesk, Inter, sans-serif",
          philosophy: `Autonomous AI-native living canvas: multi-agent execution streams, reactive thought-tree node graphs, and real-time interface self-reconfiguration for ${item.name}.`,
          rawPrompt: `You are implementing the ${item.name.toUpperCase()} agentic living interface design system.
PRIMARY PRINCIPLES:
1. Living canvas: Multi-agent asynchronous thought streams with real-time status telemetry.
2. Reactive node graphs: Connected thought-tree visualizations demonstrating reasoning steps.
3. Neural palette: Deep Space Navy (#0A0D14), Electric Purple (#A855F7), Cyber Cyan (#06B6D4).
4. Self-reconfiguring interface cards based on autonomous agent output.`,
        };
      }
      return null;
    }
  }
}

function generateCanonicalTheme(item: TaxonomyThemeItem): CanonicalTheme {
  if (item.slug === "glassmorphism") {
    return glassmorphismTheme;
  }

  const spec = THEME_DESIGN_SPECS[item.slug];
  const tailored = getTailoredThemeData(item);

  const bg = spec ? spec.tokens.bg : (tailored ? tailored.bg : (item.category.toLowerCase().includes("dark") ? "#0D1117" : "#FFFFFF"));
  const fg = spec ? spec.tokens.fg : (tailored ? tailored.fg : (item.category.toLowerCase().includes("dark") ? "#F0F6FC" : "#111827"));
  const accent = spec ? spec.tokens.accent : (tailored ? tailored.accent : "#3B82F6");
  const isDark = bg.startsWith("#0") || bg.startsWith("#1");
  const philosophy = spec ? spec.heroNarrative : (tailored ? tailored.philosophy : `${item.name} is a canonical visual system prioritizing ${item.summary.toLowerCase()}`);
  const displayFont = spec ? spec.tokens.headingFont : (tailored ? tailored.displayFont : "Outfit, Inter, sans-serif");

  const modifiers: ThemeModifier[] = [
    { category: "Color", name: isDark ? "High-Contrast Dark" : "Pure Light", value: isDark ? "dark-pure" : "light-pure" },
    { category: "Typography", name: spec ? spec.tokens.headingFont : (tailored ? displayFont.split(",")[0] : "Geometric Sans"), value: "typography" },
    { category: "Geometry", name: spec ? spec.layoutStructure : (item.slug === "bauhaus" ? "Strict Primary Solids" : "Balanced 8px"), value: "geometry" },
    { category: "Density", name: "Structured Density", value: "density-balanced" },
    { category: "Depth", name: spec ? (spec.tokens.shadow || "Flat Plane") : "Flat Plane", value: "depth" },
    { category: "Motion", name: "Snappy 200ms", value: "motion-snappy" },
    { category: "Texture", name: spec ? Object.keys(spec.primitives || {}).filter(k => spec.primitives[k]).join(", ") || "Clean Matte" : "Clean Matte", value: "texture" },
  ];

  const rawPrompt = tailored ? tailored.rawPrompt : `You are implementing the canonical ${item.name.toUpperCase()} visual system.
Category: ${item.category}
Archetype: ${item.archetype}

PHILOSOPHY & SPECIFICATION:
${item.summary}

DESIGN TOKENS:
- Background: ${bg}
- Foreground: ${fg}
- Accents: ${accent}
- Typography: ${displayFont}
- Structure: Responsive 12-column grid, mobile-first single-column reflow`;

  const aiRecipe: AIRecipe = {
    designPhilosophy: philosophy,
    visualDirection: `A distinct digital experience characterized by ${item.summary.toLowerCase()} Surfaces maintain strict discipline with calibrated contrast and purposeful hierarchy.`,
    colorSystem: {
      background: bg,
      foreground: fg,
      surfaces: isDark ? "#161B22" : "#F6F8FA",
      accents: accent,
      borders: isDark ? "#30363D" : "#E5E7EB",
      glows: isDark ? "rgba(88, 166, 255, 0.15)" : "none",
      restrictions: ["Avoid muddy pastels", "No illegible contrast", "Preserve visual clarity"],
    },
    typography: {
      display: displayFont,
      body: "Inter, system-ui, sans-serif",
      hierarchy: "Tight leading with bold weight contrast",
      letterSpacing: "tracking-tight",
    },
    layout: {
      grid: "12-column rigid mathematical grid",
      spacing: "4px base grid multiples (p-4, p-6, p-8)",
      composition: "Asymmetric equilibrium with clear focal gravity",
      density: "Functional, structured density",
    },
    surfaces: {
      backdropFilter: item.slug === "glassmorphism" ? "blur(16px)" : "none",
      transparency: item.slug === "glassmorphism" ? "rgba(255,255,255,0.08)" : "solid opaque",
      borders: `1px solid ${isDark ? "#30363D" : "#E5E7EB"}`,
      depth: item.slug === "neo-brutalism" ? "5px offset solid shadow" : "flat zero-depth plane",
      specularReflections: item.slug === "y2k" || item.slug === "frutiger-aero" ? "Specular Highlight" : "Matte",
    },
    components: {
      navigation: "High-contrast header with sticky positioning and clean section anchor links",
      cards: "Solid color-block surfaces with distinct hierarchy and responsive padding",
      buttons: "Tactile action targets with clear hover scale (hover:scale-105) and active depression",
      modals: "Center-aligned focus overlay with clean backdrop dismissal",
      inputs: "High-visibility fields with solid focus border indication",
      dataSurfaces: "Structured key-value telemetry grids with monospace labels",
    },
    interaction: {
      hoverBehavior: "Snappy color shifting and scale transforms (scale-105)",
      motion: "GPU-accelerated CSS transitions (transition-all duration-200)",
      microinteractions: "Active state depression and icon displacement",
      scroll: "Smooth native scrolling with section snap points",
    },
    responsiveBehavior: {
      mobile: "Single-column fluid flow (grid-cols-1) with full-width inputs and touch-friendly targets",
      tablet: "Two-column balanced layout with collapsed navigation drawer",
      desktop: "Full 12-column multi-panel layout with dedicated inspector panels",
    },
    accessibility: [
      "Strict WCAG AA/AAA foreground-to-background contrast ratio",
      "Keyboard navigable interactive controls with visible focus rings",
      "Semantic HTML tags (header, main, section, nav, article, footer)",
      "Reduced motion media query respect (prefers-reduced-motion: reduce)",
    ],
    avoid: [
      "Do not invent artificial drop shadows if the style is flat, swiss, or brutalist",
      "Do not use generic purple startup gradients",
      "Do not create unreadable low-contrast text",
      "Avoid cluttered decorative geometry without communicative function",
    ],
    rawPrompt,
  };

  const codeFiles: CodeFile[] = [
    {
      filename: `${item.slug}-theme.tsx`,
      language: "typescript",
      description: `React implementation of the ${item.name} design system`,
      code: `import React from 'react';

export const ${item.name.replace(/[^a-zA-Z0-9]/g, "")}Website: React.FC = () => {
  return (
    <div className="min-h-screen bg-[${bg}] text-[${fg}] p-6 sm:p-12">
      <header className="max-w-5xl mx-auto flex items-center justify-between border-b pb-4">
        <h1 className="text-xl font-bold tracking-tight">${item.name}</h1>
        <span className="text-xs uppercase">${item.archetype}</span>
      </header>
      <main className="max-w-5xl mx-auto pt-12 space-y-8">
        <h2 className="text-4xl font-extrabold tracking-tight">
          ${item.name}
        </h2>
        <p className="text-base opacity-80 max-w-xl">
          ${philosophy}
        </p>
      </main>
    </div>
  );
};`,
    },
    {
      filename: "tailwind.config.ts",
      language: "typescript",
      description: `Tailwind token configuration for ${item.name}`,
      code: `import type { Config } from 'tailwindcss';

const config: Config = {
  theme: {
    extend: {
      colors: {
        '${item.slug}-bg': '${bg}',
        '${item.slug}-fg': '${fg}',
        '${item.slug}-accent': '${accent}',
      },
    },
  },
};
export default config;`,
    },
  ];

  return {
    id: item.id,
    name: item.name,
    slug: item.slug,
    category: item.category,
    categoryNumber: item.categoryNumber,
    description: item.summary,
    philosophy,
    tags: item.tags,
    status: item.status,
    archetype: item.archetype,
    visualTokens: {
      surfaceBlur: item.slug === "glassmorphism" ? "16px" : "0px",
      translucency: item.slug === "glassmorphism" ? "0.08" : "1.0",
      borderSpec: `1px solid ${isDark ? "#30363D" : "#E5E7EB"}`,
      specularHighlight: item.slug === "y2k" || item.slug === "frutiger-aero" ? "1px inset rgba(255,255,255,0.4)" : "none",
      shadowDepth: item.slug === "neo-brutalism" ? "5px 5px 0px #000" : "none",
      ambientLight: isDark ? "rgba(88, 166, 255, 0.15)" : "none",
      primaryColors: [bg, fg, accent],
      accentGlow: accent,
      typography: {
        display: displayFont.split(",")[0],
        body: "Inter",
      },
    },
    modifiers,
    context: {
      application: item.archetype,
      archetype: item.archetype,
      recommendedUseCases: [
        item.archetype,
        "Production Applications",
        "Interactive Dashboards",
        "Landing Pages",
      ],
    },
    relatedThemes: TAXONOMY_THEMES.filter(
      (t) => t.category === item.category && t.slug !== item.slug
    )
      .slice(0, 3)
      .map((t) => t.name),
    aiRecipe,
    codeFiles,
  };
}

export function getThemeBySlug(slug: string): CanonicalTheme | null {
  if (themeCache[slug]) {
    return themeCache[slug];
  }

  const found = TAXONOMY_THEMES.find((t) => t.slug === slug);
  if (!found) {
    return null;
  }

  const generated = generateCanonicalTheme(found);
  themeCache[slug] = generated;
  return generated;
}

export function getAllCanonicalThemes(): CanonicalTheme[] {
  return TAXONOMY_THEMES.map((item) => getThemeBySlug(item.slug)!);
}

export function getAllTaxonomyThemes(): TaxonomyThemeItem[] {
  return TAXONOMY_THEMES;
}
