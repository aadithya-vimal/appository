import json

with open(r'c:\Users\aadit\OneDrive\Desktop\appository\src\data\themes\catalogue-taxonomy.ts', 'r', encoding='utf-8') as f:
    content = f.read()

prefix = 'export const TAXONOMY_THEMES: TaxonomyThemeItem[] = '
split_idx = content.find(prefix)
themes_json = content[split_idx + len(prefix):].rstrip().rstrip(';')
themes = json.loads(themes_json)

GENUINE_13 = {
    'glassmorphism', 'bauhaus', 'art-nouveau', 'y2k', 'frutiger-aero',
    'cyberpunk', 'neo-brutalism', 'swiss-international', 'terminal',
    'neumorphism', 'luxury', 'editorial-magazine', 'minimalism'
}

remaining = [t for t in themes if t['slug'] not in GENUINE_13]

def determine_layout_and_tokens(t):
    name = t['name'].lower()
    cat = t['category'].lower()
    summary = t['summary']
    comb = f"{t['slug']} {name} {cat} {summary}".lower()

    # 1. Newspaper / Editorial / Literary
    if any(k in comb for k in ['newspaper', 'broadsheet', 'editorial', 'journal', 'gazette', 'publishing', 'chronicle', 'literary', 'bookish', 'essay', 'reading', 'pica', 'zines', 'zine']):
        return {
            'layoutStructure': 'editorial-broadsheet',
            'archetype': f"{t['name']} Gazette & Cultural Journal",
            'brandTitle': f"THE {t['name'].upper()} CHRONICLE",
            'tagline': "LITERARY INQUIRY · CRITICAL ESSAYS · EDITORIAL RIGOR",
            'heroHeadline': "Words as architectural monument.",
            'heroNarrative': f"Rooted in {summary}, this interface abandons transient digital gimmicks in favor of authentic typographic cadence, disciplined pica margins, and contemplative readability.",
            'tokens': {
                'bg': '#FBF9F5',
                'fg': '#1A1815',
                'accent': '#991B1B',
                'surface': '#FFFFFF',
                'border': '1px solid #E2D9C8',
                'shadow': 'shadow-sm',
                'headingFont': 'font-serif',
                'bodyFont': 'font-serif',
            },
            'primitives': {'useMasthead': True, 'useDropCap': True},
            'features': [
                {'title': 'Multi-Column Pica Flow', 'description': 'Typeset text balanced across strict architectural reading channels.', 'metric': '12 PICA'},
                {'title': 'Authentic Masthead Rules', 'description': 'Double-rule borders delineating date, volume, and editorial manifesto.', 'metric': 'VOL. 48'},
                {'title': 'Serif Drop-Cap Accents', 'description': 'Historical letterforms establishing immediate paragraph hierarchy.', 'metric': '54PT SERIF'}
            ],
            'interactiveAction': {'label': 'READ COMPLETE FOLIO', 'badge': 'ARCHIVAL', 'type': 'trigger'}
        }

    # 2. Terminal / UNIX / Command Console
    if any(k in comb for k in ['terminal', 'unix', 'command', 'cli', 'console', 'hacker', 'shell', 'bash', 'crt', 'phosphor', 'matrix', 'mainframe']):
        return {
            'layoutStructure': 'terminal-console',
            'archetype': f"{t['name']} Diagnostic Shell & Sysadmin Tool",
            'brandTitle': f"{t['name'].upper()} // TTY01",
            'tagline': "ROOT PRIVILEGES ACTIVE · PHOSPHOR MATRIX STABLE",
            'heroHeadline': "Zero abstraction. Direct silicon execution.",
            'heroNarrative': f"Engineered around {summary}, this environment bypasses decorative desktop chrome in favor of high-throughput command lines and raw system telemetry.",
            'tokens': {
                'bg': '#070A07',
                'fg': '#39FF14',
                'accent': '#22C55E',
                'surface': '#0D140D',
                'border': '1px solid #1E3A1A',
                'shadow': 'shadow-[0_0_15px_rgba(57,255,20,0.15)]',
                'headingFont': 'font-mono',
                'bodyFont': 'font-mono',
            },
            'primitives': {'useCRTScanlines': True, 'useHUDTelemetry': True},
            'features': [
                {'title': 'Phosphor CRT Scanlines', 'description': 'Hardware cathode ray raster lines simulating physical glass terminals.', 'metric': '60 HZ'},
                {'title': 'Standard Out Stream', 'description': 'Unbuffered textual telemetry displaying memory allocation in real time.', 'metric': '0.14 MS'},
                {'title': 'Direct Shell Pipes', 'description': 'Composable UNIX pipeline commands for sub-second system orchestration.', 'metric': 'TTY_RAW'}
            ],
            'interactiveAction': {'label': 'DISPATCH COMMAND BUFFER', 'badge': 'SYS_EXEC', 'type': 'trigger'}
        }

    # 3. Blueprint / Machinery / Engineering
    if any(k in comb for k in ['blueprint', 'machinery', 'caliper', 'industrial', 'engineering', 'hydraulic', 'schematic', 'aircraft', 'submarine', 'cad', 'operator']):
        return {
            'layoutStructure': 'blueprint-schematic',
            'archetype': f"{t['name']} Engineering CAD & Equipment Rig",
            'brandTitle': f"{t['name'].upper()} // SCHEMATICS",
            'tagline': "METRIC DRAFTING · SPEC DWG-8412 · REVISION C",
            'heroHeadline': "Precision tolerances without ornamentation.",
            'heroNarrative': f"Drawing directly from {summary}, this schematic layout eliminates subjective embellishment. Every line conforms to orthographic projection and millimeter fabrication standards.",
            'tokens': {
                'bg': '#002238',
                'fg': '#E0F2FE',
                'accent': '#00A3FF',
                'surface': '#001A2C',
                'border': '2px solid #00A3FF',
                'shadow': 'shadow-[0_0_30px_rgba(0,163,255,0.2)]',
                'headingFont': 'font-mono',
                'bodyFont': 'font-mono',
            },
            'primitives': {'useBlueprintGrid': True, 'useHUDTelemetry': True},
            'features': [
                {'title': 'Millimeter Drafting Grid', 'description': 'Subdivided Cartesian coordinate planes for exact mechanical alignment.', 'metric': '±0.005 MM'},
                {'title': 'Hydraulic Instrumentation', 'description': 'Calibrated high-pressure sensor telemetry and structural load curves.', 'metric': '640 PSI'},
                {'title': 'Engineering Title Block', 'description': 'Standardized drawing index cards with revision timestamps and material specs.', 'metric': 'AISI 4140'}
            ],
            'interactiveAction': {'label': 'CALIBRATE SENSOR PROBE', 'badge': 'PRESSURE_OK', 'type': 'dial'}
        }

    # 4. Financial / Quantitative / Analytics
    if any(k in comb for k in ['finance', 'financial', 'trading', 'ticker', 'crypto', 'fintech', 'quantitative', 'market', 'order-book', 'wealth', 'stock', 'analytics', 'data-dense']):
        return {
            'layoutStructure': 'financial-quant',
            'archetype': f"{t['name']} High-Frequency Trading Desk",
            'brandTitle': f"{t['name'].upper()} // QUANT TERMINAL",
            'tagline': "MICROSECOND ROUTING · DEPTH LADDER · DIRECT MARKET ACCESS",
            'heroHeadline': "Sub-millisecond clarity for capital markets.",
            'heroNarrative': f"Built around {summary}, this trading interface provides uncompromising information density, color-coded price deltas, and multi-asset liquidity ladders.",
            'tokens': {
                'bg': '#080B11',
                'fg': '#E2E8F0',
                'accent': '#10B981',
                'surface': '#0E131F',
                'border': '1px solid #1E293B',
                'shadow': 'shadow-md',
                'headingFont': 'font-mono',
                'bodyFont': 'font-mono',
            },
            'primitives': {'useCandlestick': True, 'useHUDTelemetry': True},
            'features': [
                {'title': 'Multi-Pair Order Book', 'description': 'Aggregated L2 bid/ask liquidity with sub-second spread calculation.', 'metric': '$4.12M'},
                {'title': 'Candlestick Synthesizer', 'description': 'Dynamic OHLC price movement candles with high/low wick telemetry.', 'metric': '+14.2%'},
                {'title': 'Instant Limit Routing', 'description': 'Zero-lag order submission with deterministic execution confirmation.', 'metric': '0.12 MS'}
            ],
            'interactiveAction': {'label': 'ROUTE LIMIT ORDER', 'badge': 'DMA_ACTIVE', 'type': 'counter'}
        }

    # 5. Paper / Collage / Wabi-Sabi / Craft
    if any(k in comb for k in ['paper', 'collage', 'scrapbook', 'handmade', 'wabi-sabi', 'kraft', 'craft', 'letterpress', 'stamp', 'tape', 'cutout']):
        return {
            'layoutStructure': 'washi-scrapbook',
            'archetype': f"{t['name']} Handcrafted Workshop & Atelier",
            'brandTitle': f"{t['name'].upper()} // ATELIER PRESS",
            'tagline': "HAND-PRESSED PAPER · INK STAMPS · TACTILE IMPERFECTION",
            'heroHeadline': "Human warmth in a sanitized digital world.",
            'heroNarrative': f"Reflecting {summary}, this tactile composition celebrates physical vulnerability: torn fibers, washi masking tape, typewriter strike marks, and archival rubber stamps.",
            'tokens': {
                'bg': '#EFE6D5',
                'fg': '#332A22',
                'accent': '#B45309',
                'surface': '#FCF8EE',
                'border': '2px solid #D6C7AA',
                'shadow': 'shadow-[6px_6px_20px_rgba(51,42,34,0.12)]',
                'headingFont': 'font-mono',
                'bodyFont': 'font-mono',
            },
            'primitives': {'useWashiTape': True, 'useRubberStamp': True},
            'features': [
                {'title': 'Deckled Fiber Contours', 'description': 'Irregular paper margins celebrating analog texture and organic deckle.', 'metric': '300 GSM'},
                {'title': 'Washi Tape Fasteners', 'description': 'Translucent masking tape holding disparate fragments in balance.', 'metric': 'RAGGED'},
                {'title': 'Archival Rubber Stamps', 'description': 'Hand-pressed ink stamps asserting workshop authenticity.', 'metric': 'CERTIFIED'}
            ],
            'interactiveAction': {'label': 'PIN NEW SPECIMEN', 'badge': 'CRAFTED', 'type': 'trigger'}
        }

    # 6. Luxury / Haute Couture / Old Money
    if any(k in comb for k in ['luxury', 'haute', 'couture', 'old-money', 'jewelry', 'parfum', 'boutique', 'penthouse', 'yacht', 'champagne', 'velvet', 'cashmere', 'prestige']):
        return {
            'layoutStructure': 'monochrome-editorial',
            'archetype': f"{t['name']} Maison & Haute Horlogerie Lookbook",
            'brandTitle': f"{t['name'].upper()} // MAISON",
            'tagline': "SILENCE AS LUXURY · BESPOKE ATELIER · PRIVATE RESERVE",
            'heroHeadline': "True luxury speaks in deliberate whispers.",
            'heroNarrative': f"Honoring {summary}, this atelier interface prioritizes expansive champagne negative space, aristocratic serif typography, and brushed gold accents.",
            'tokens': {
                'bg': '#FAF8F5',
                'fg': '#1C1A17',
                'accent': '#D4AF37',
                'surface': '#FFFFFF',
                'border': '1px solid #E7E2D9',
                'shadow': 'shadow-[0_10px_35px_rgba(0,0,0,0.04)]',
                'headingFont': 'font-serif',
                'bodyFont': 'font-serif',
            },
            'primitives': {'useDropCap': True},
            'features': [
                {'title': 'Expansive Negative Space', 'description': 'Deliberate pauses between curated pieces allowing form to breathe.', 'metric': 'GENEROUS'},
                {'title': 'Gold Leaf Foiling', 'description': 'Subtle metallic leaf highlights contrasting warm charcoal foundations.', 'metric': '24 KARAT'},
                {'title': 'Private Salon Appointment', 'description': 'Discreet consultation access reserved for verified clientele.', 'metric': 'CONFIDENTIAL'}
            ],
            'interactiveAction': {'label': 'REQUEST PRIVATE CONSULTATION', 'badge': 'CONCIERGE', 'type': 'trigger'}
        }

    # 7. Playful / Toy / Memphis / Consumer Joy
    if any(k in comb for k in ['playful', 'toy', 'cartoon', 'memphis', 'friendly', 'candy', 'cute', 'bubble', 'fun', 'happy', 'confetti', 'pop-art']):
        return {
            'layoutStructure': 'pop-delight',
            'archetype': f"{t['name']} Consumer Delight & Joy Platform",
            'brandTitle': f"{t['name'].upper()} // JOY STUDIO",
            'tagline': "PURE DOPAMINE · CHUNKY PILLS · ZERO DULL BUREAUCRACY",
            'heroHeadline': "Design that triggers spontaneous smiles.",
            'heroNarrative': f"Inspired by {summary}, this interface banishes clinical gray minimalism in celebration of touchable toy-like pills, vibrant pastel color-blocking, and bouncy physics.",
            'tokens': {
                'bg': '#FFFBEB',
                'fg': '#0F172A',
                'accent': '#EC4899',
                'surface': '#FFFFFF',
                'border': '3px solid #FBBF24',
                'shadow': 'shadow-[0_8px_0px_#F59E0B]',
                'headingFont': 'font-sans',
                'bodyFont': 'font-sans',
            },
            'primitives': {'useAquaButton': True},
            'features': [
                {'title': 'Chunky Pill Geometry', 'description': 'Exaggerated border radii transforming buttons into tactile physical candies.', 'metric': '99% DELIGHT'},
                {'title': 'Dopamine-Infused Pastels', 'description': 'Vibrant bubblegum and sunshine tones triggering visual optimism.', 'metric': 'HIGH ENERGY'},
                {'title': 'Bouncy Tactile Physics', 'description': 'Spring animations and active shadow compressions on every tap.', 'metric': 'SPRING_200'}
            ],
            'interactiveAction': {'label': 'TRIGGER JOY EXPLOSION', 'badge': 'DOPAMINE', 'type': 'counter'}
        }

    # 8. Glitch / VHS / Noise / Digital Degradation
    if any(k in comb for k in ['glitch', 'vhs', 'noise', 'corrupt', 'degradation', 'decay', 'distortion', 'artifact', 'broken', 'error']):
        return {
            'layoutStructure': 'glitch-decay',
            'archetype': f"{t['name']} Signal Degradation & Glitch Lab",
            'brandTitle': f"{t['name'].upper()} // CORRUPTED",
            'tagline': "FRAME SYNC UNLOCKED · RGB CHANNEL SPLIT · BUFFER DUMP",
            'heroHeadline': "The error is the design statement.",
            'heroNarrative': f"Rooted in {summary}, this aesthetic challenges pristine software perfection by violently exposing broken raster lines, chromatic channel displacement, and memory buffer artifacts.",
            'tokens': {
                'bg': '#08080C',
                'fg': '#00FFCC',
                'accent': '#FF0055',
                'surface': '#10101A',
                'border': '2px solid #FF0055',
                'shadow': 'shadow-[0_0_25px_rgba(255,0,85,0.3)]',
                'headingFont': 'font-mono',
                'bodyFont': 'font-mono',
            },
            'primitives': {'useCRTScanlines': True, 'useHUDTelemetry': True},
            'features': [
                {'title': 'Chromatic Aberration', 'description': 'Opposing red and cyan sub-pixel displacement producing optical tension.', 'metric': '±4 PX RGB'},
                {'title': 'VHS Tracking Flaws', 'description': 'Magnetic tape synchronization slips cutting horizontally across frames.', 'metric': 'FRAME_DROP'},
                {'title': 'Memory Overrun Logs', 'description': 'Exposed hexadecimal memory addresses revealing the hardware engine.', 'metric': '0xDEAD_BEEF'}
            ],
            'interactiveAction': {'label': 'CORRUPT FRAME BUFFER', 'badge': 'FATAL_ERR', 'type': 'trigger'}
        }

    # 9. Gaming / Esports / Combat HUD
    if any(k in comb for k in ['gaming', 'esports', 'arcade', 'combat', 'rpg', 'mmo', 'game', 'quest', 'loot', 'hud', 'fps']):
        return {
            'layoutStructure': 'esports-arena',
            'archetype': f"{t['name']} Cyber Arena Esports HUD",
            'brandTitle': f"{t['name'].upper()} // COMBAT HUD",
            'tagline': "RANK: GRANDMASTER · LOW LATENCY · CRITICAL STRIKE READY",
            'heroHeadline': "Tactical reflex under maximum stress.",
            'heroNarrative': f"Derived from {summary}, this combat interface incorporates chamfered polygon gauges, high-voltage violet telemetry, and rarity-bordered loadout slots.",
            'tokens': {
                'bg': '#07050F',
                'fg': '#F3E8FF',
                'accent': '#8B5CF6',
                'surface': '#120B24',
                'border': '2px solid #8B5CF6',
                'shadow': 'shadow-[0_0_25px_rgba(139,92,246,0.3)]',
                'headingFont': 'font-sans',
                'bodyFont': 'font-sans',
            },
            'primitives': {'useHealthGauge': True, 'useHUDTelemetry': True},
            'features': [
                {'title': 'Chamfered Health Gauges', 'description': 'Angular polygon vitality and shield meters with instant damage feedback.', 'metric': '100% HP'},
                {'title': 'Rarity Tier Inventory', 'description': 'Color-coded equipment slots displaying DPS, damage resistance, and buffs.', 'metric': 'MYTHIC TIER'},
                {'title': 'Live Match Telemetry', 'description': 'Low-latency combat feed tracking tactical objectives in real time.', 'metric': '0.04 MS'}
            ],
            'interactiveAction': {'label': 'DEPLOY OVERCLOCK LOADOUT', 'badge': 'READY', 'type': 'trigger'}
        }

    # 10. Brutalism / Neo-Brutalist / Anti-Design
    if any(k in comb for k in ['brutal', 'anti-design', 'raw', 'awkward', 'hard-shadow', 'sticker', 'bold-contrast']):
        return {
            'layoutStructure': 'asymmetric-geometric',
            'archetype': f"{t['name']} Raw Digital Hub",
            'brandTitle': f"{t['name'].upper()} // RAW",
            'tagline': "4PX BLACK BORDERS · 0PX BLUR SHADOWS · UNAPOLOGETIC RAWNESS",
            'heroHeadline': "Zero polish. Pure functional graphic velocity.",
            'heroNarrative': f"Embodying {summary}, this interface rejects sterile corporate perfection in favor of 4px solid black framing, hard unblended drop shadows, and saturated pastels.",
            'tokens': {
                'bg': '#FEF08A',
                'fg': '#000000',
                'accent': '#F472B6',
                'surface': '#FFFFFF',
                'border': '4px solid #000000',
                'shadow': 'shadow-[6px_6px_0px_#000]',
                'headingFont': 'font-sans',
                'bodyFont': 'font-sans',
            },
            'primitives': {'useBrutalistCard': True, 'useDiagonalBanner': True},
            'features': [
                {'title': '4px Solid Outlines', 'description': 'Uncompromising black framing establishing aggressive spatial hierarchy.', 'metric': '4PX SOLID'},
                {'title': 'Hard Offset Shadows', 'description': 'Zero gaussian blur. 90-degree tactile offsets creating raw depth.', 'metric': 'SHADOW_6PX'},
                {'title': 'Saturated Color Blocks', 'description': 'High-contrast pastels refusing to disappear into polite grayscale.', 'metric': 'ACID YELLOW'}
            ],
            'interactiveAction': {'label': 'SMASH INTERACTION', 'badge': 'RAW_SNAP', 'type': 'trigger'}
        }

    # Default Architectural Fallback: Clean / Minimalist / Geometric Form
    return {
        'layoutStructure': 'asymmetric-geometric',
        'archetype': f"{t['name']} Digital Architecture Studio",
        'brandTitle': f"{t['name'].upper()}",
        'tagline': f"DISCIPLINED VISUAL SYSTEM · {t['category'].upper()}",
        'heroHeadline': f"Intentional form expressing {t['name']}.",
        'heroNarrative': f"Designed specifically for {summary}, this composition uses calibrated contrast, structural grid discipline, and purposeful geometry to communicate without ambiguity.",
        'tokens': {
            'bg': '#0D1117' if 'dark' in comb else '#F8FAFC',
            'fg': '#F0F6FC' if 'dark' in comb else '#0F172A',
            'accent': '#38BDF8' if 'dark' in comb else '#2563EB',
            'surface': '#161B22' if 'dark' in comb else '#FFFFFF',
            'border': '1px solid #30363D' if 'dark' in comb else '1px solid #E2E8F0',
            'shadow': 'shadow-lg',
            'headingFont': 'font-sans',
            'bodyFont': 'font-sans',
        },
        'primitives': {'useFrostedGlass': True if 'glass' in comb or 'aurora' in comb else False},
        'features': [
            {'title': 'Calibrated Contrast', 'description': 'Balanced typographic gravity and surface hierarchy.', 'metric': 'RATIO 14:1'},
            {'title': 'Grid Equilibrium', 'description': 'Disciplined alignment reflecting the core philosophy.', 'metric': '12-COL'},
            {'title': 'Purposeful Geometry', 'description': 'Elimination of superficial clutter in favor of communicative clarity.', 'metric': 'FOCUSED'}
        ],
        'interactiveAction': {'label': 'EXPLORE SYSTEM SPEC', 'badge': 'ACTIVE', 'type': 'trigger'}
    }

design_specs = {}
for t in remaining:
    spec = determine_layout_and_tokens(t)
    spec['slug'] = t['slug']
    spec['name'] = t['name']
    spec['category'] = t['category']
    design_specs[t['slug']] = spec

print(f"Generated design specs for {len(design_specs)} remaining themes.")

file_content = "// Authed ThemeDesignSpecs for all remaining taxonomy themes\n"
file_content += "// Built using low-level primitives: surfaces, typography, controls\n\n"
file_content += "export interface ThemeDesignSpec {\n"
file_content += "  slug: string;\n"
file_content += "  name: string;\n"
file_content += "  category: string;\n"
file_content += "  archetype: string;\n"
file_content += "  brandTitle: string;\n"
file_content += "  tagline: string;\n"
file_content += "  heroHeadline: string;\n"
file_content += "  heroNarrative: string;\n"
file_content += "  layoutStructure: string;\n"
file_content += "  tokens: {\n"
file_content += "    bg: string;\n"
file_content += "    fg: string;\n"
file_content += "    accent: string;\n"
file_content += "    surface: string;\n"
file_content += "    border: string;\n"
file_content += "    shadow: string;\n"
file_content += "    headingFont: string;\n"
file_content += "    bodyFont: string;\n"
file_content += "  };\n"
file_content += "  primitives: Record<string, boolean>;\n"
file_content += "  features: Array<{ title: string; description: string; metric: string }>;\n"
file_content += "  interactiveAction: { label: string; badge: string; type: string };\n"
file_content += "}\n\n"
file_content += "export const THEME_DESIGN_SPECS: Record<string, ThemeDesignSpec> = " + json.dumps(design_specs, indent=2) + ";\n"

with open(r'c:\Users\aadit\OneDrive\Desktop\appository\src\data\themes\design-specs.ts', 'w', encoding='utf-8') as f:
    f.write(file_content)

print("Saved src/data/themes/design-specs.ts successfully.")
