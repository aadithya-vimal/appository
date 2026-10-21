# Appository

A warehouse of **716 live, responsive theme websites** — not screenshots. Browse themes, preview them at desktop/tablet/mobile widths, read the real shipped source, and copy an AI recipe derived from that source.

## Architecture

```
src/
├── app/
│   ├── page.tsx                  # Warehouse UI (/)
│   ├── [slug]/page.tsx           # Standalone theme route (716 static pages)
│   └── layout.tsx                # Root layout, metadata, color-mode provider
├── types/theme.ts                # CanonicalTheme, AIRecipe, VisualTokens contracts
├── data/themes/
│   ├── catalogue-taxonomy.ts     # Theme identity: id, name, slug, category, tags
│   ├── theme-facts.ts            # GENERATED — facts extracted from real components
│   ├── recipe.ts                 # Builds honest AI recipes from taxonomy + facts
│   ├── glassmorphism.ts          # Hand-tuned overrides for the canonical theme
│   └── index.ts                  # Assembly: getThemeBySlug, getAllTaxonomyThemes
└── components/
    ├── viewport/ViewportContext.tsx   # Shared viewport context (desktop/mobile)
    ├── warehouse/                     # App shell (header, sidebar, viewers)
    └── themes/
        ├── registry.ts            # slug → component map (single source of truth)
        ├── ThemeRenderer.tsx      # Thin: registry lookup + ViewportProvider
        ├── glassmorphism/         # Multi-section reference implementation
        ├── archetypes/            # Hand-crafted foundational themes
        └── implementations/       # One component per catalogue theme
```

`public/theme-code/` holds verbatim copies of each theme's source, served to the Code tab. It is generated and gitignored.

## Data pipeline

`scripts/generate-theme-data.mjs` extracts real facts (palette, fonts, headings, grids, interaction, contrast) from every implementation component and writes:

- `src/data/themes/theme-facts.ts` — the data the app imports
- `public/theme-code/*` — source files for the Code tab (+ `manifest.json`)

Recipes, summaries, tags, archetypes and metadata are all derived from these facts — nothing is templated or fabricated. Regenerate after changing any theme component:

```bash
npm run generate:theme-data            # refresh facts + code copies
npm run generate:theme-data -- --update-taxonomy   # also rewrite summaries/tags in the taxonomy
```

`predev` and `prebuild` run the generator automatically.

## Adding a theme

1. Add an entry to `TAXONOMY_THEMES` in `src/data/themes/catalogue-taxonomy.ts` (unique `id`, `slug`, `name`, `category`).
2. Implement `src/components/themes/implementations/<Name>Website.tsx` as `React.FC<{ isStandalone?: boolean }>`. Use `useViewport()` from `@/components/viewport/ViewportContext` if you need mobile-aware layout.
3. Register it in `src/components/themes/registry.ts`: import the component and add `"<slug>": ComponentName,`.
4. Run `npm run generate:theme-data -- --update-taxonomy`.

The warehouse picks it up automatically — no route files to create (`[slug]` is dynamic) and no per-theme metadata files.

## Develop & build

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

Typecheck with `npx tsc --noEmit`.
