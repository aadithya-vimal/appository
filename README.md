# Appository — Theme Warehouse

> Free and open-source visual repository for developers building applications with AI coding agents.

Appository is a living repository where themes are not static screenshots, but real, responsive, scrollable, interactive websites. Developers can browse themes, experience them live, inspect actual code implementations, copy structured AI-ready recipes, and open them standalone.

---

## Core Architecture

```
src/
├── app/
│   ├── page.tsx                    # Theme Warehouse discovery interface (/)
│   ├── glassmorphism/page.tsx      # Canonical standalone theme route (/glassmorphism)
│   ├── layout.tsx                  # Root layout & font configuration
│   └── globals.css                 # Base Tailwind directives & glass utilities
├── types/
│   └── theme.ts                    # Reusable TypeScript data contracts (Theme, Modifiers, AIRecipe, etc.)
├── data/
│   └── themes/
│       ├── glassmorphism.ts        # Canonical Glassmorphism metadata, AI recipe, & code files
│       ├── catalogue-taxonomy.ts   # Master 34-category taxonomy items for browsing
│       └── index.ts                # Central registry & resolver functions
└── components/
    ├── warehouse/                  # Theme Warehouse developer tools (Header, Sidebar, Viewport, Code, Recipe)
    └── themes/
        └── glassmorphism/          # Canonical theme implementation powering both preview and standalone
```

---

## How to Add the Next Theme in 4 Simple Steps

Adding a new theme (e.g. `neumorphism`, `neo-brutalism`, or `swiss`) requires zero architectural changes:

### 1. Define the Theme Metadata & AI Recipe
Create a new file under `src/data/themes/<slug>.ts` (e.g. `src/data/themes/neumorphism.ts`):
```typescript
import { CanonicalTheme } from "@/types/theme";

export const neumorphismTheme: CanonicalTheme = {
  id: "neumorphism",
  name: "Neumorphism",
  slug: "neumorphism",
  category: "01. Foundational / Core UI",
  categoryNumber: "01",
  status: "implemented",
  archetype: "Audio Workstation / Haptic Console",
  description: "Soft extruded surfaces, dual-directional highlights, and tactile low-contrast physical depth.",
  philosophy: "...",
  tags: ["Soft Shadows", "Tactile", "Extrusion", "Minimalist"],
  visualTokens: { ... },
  modifiers: [ ... ],
  context: { ... },
  relatedThemes: ["Glassmorphism", "Claymorphism"],
  aiRecipe: {
    designPhilosophy: "...",
    visualDirection: "...",
    colorSystem: { ... },
    typography: { ... },
    layout: { ... },
    surfaces: { ... },
    components: { ... },
    interaction: { ... },
    responsiveBehavior: { ... },
    accessibility: [ ... ],
    avoid: [ ... ],
    rawPrompt: "..."
  },
  codeFiles: [ ... ]
};
```

### 2. Implement the Theme Website Component
Create `src/components/themes/<slug>/<Name>Website.tsx`:
```typescript
export const NeumorphismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  return (
    <div className="min-h-screen bg-[#e0e5ec] text-slate-800 ...">
      {/* Real responsive navbar, hero, features, console, pricing, cta, and footer */}
    </div>
  );
};
```

### 3. Create the Standalone Route
Create `src/app/<slug>/page.tsx`:
```typescript
import { NeumorphismWebsite } from "@/components/themes/neumorphism/NeumorphismWebsite";

export default function NeumorphismPage() {
  return <NeumorphismWebsite isStandalone={true} />;
}
```

### 4. Register in the Catalogue Index
In `src/data/themes/index.ts`:
```typescript
import { neumorphismTheme } from "./neumorphism";

export const IMPLEMENTED_THEMES: Record<string, CanonicalTheme> = {
  glassmorphism: glassmorphismTheme,
  neumorphism: neumorphismTheme, // <-- Registered here!
};
```

Update its status to `"implemented"` in `src/data/themes/catalogue-taxonomy.ts`. The Theme Warehouse automatically discovers and renders it.

---

## Development & Deployment

### Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the Theme Warehouse, and [http://localhost:3000/glassmorphism](http://localhost:3000/glassmorphism) for the standalone theme.

### Production Static Build (Cloudflare Pages)
```bash
npm run build
```
Generates an optimized static export in the `out/` directory ready for immediate deployment to `appository.pages.dev`.
