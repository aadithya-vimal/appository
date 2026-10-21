// Master Taxonomy Catalogue extracted from THEME WAREHOUSE.docx
// All 34 Master Categories and 716 Canonical Themes

export interface TaxonomyThemeItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  categoryNumber: string;
  summary: string;
  tags: string[];
  archetype: string;
  archetypeFamily: string;
  familyId?: string;
  status: 'implemented' | 'planned';
}

export const CANONICAL_CATEGORIES: string[] = [
  'All Themes',
  "01. FOUNDATIONAL / CORE UI THEMES",
  "02. MODERN DIGITAL AESTHETICS",
  "03. TYPOGRAPHIC / EDITORIAL THEMES",
  "04. LUXURY / PREMIUM THEMES",
  "05. INDUSTRIAL / RAW / UTILITARIAN",
  "06. TERMINAL / COMPUTING / CYBER THEMES",
  "07. FUTURISTIC / SCI-FI",
  "08. RETRO / HISTORICAL",
  "09. POP / CULTURAL / EXPRESSIVE",
  "10. ORGANIC / NATURAL / CALM",
  "11. ARCHITECTURAL / SPATIAL",
  "12. DESIGN MOVEMENTS",
  "13. GLAMOR / FASHION / BEAUTY",
  "14. GAMING",
  "15. DARK THEMES",
  "16. LIGHT THEMES",
  "17. PAPER / PHYSICAL / HANDMADE",
  "18. METALLIC / MATERIAL THEMES",
  "19. ENERGY / GLOW / LIGHT",
  "20. ABSTRACT / ARTISTIC",
  "21. GLITCH / DIGITAL DEGRADATION",
  "22. PLAYFUL / FRIENDLY / CONSUMER",
  "23. CORPORATE / BUSINESS / PROFESSIONAL",
  "24. FINANCE / DATA / ANALYTICS",
  "25. MEDICAL / SCIENTIFIC",
  "26. EDUCATION / KNOWLEDGE",
  "27. TRAVEL / LOCATION / EXPLORATION",
  "28. FOOD / HOSPITALITY / LIFESTYLE",
  "29. FASHIONABLE INTERNET / CULTURE",
  "30. SPECIALIZED VISUAL SYSTEMS",
  "31. EXTREME / EXPERIMENTAL THEMES",
  "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
  "33. PERIOD / ERA SYSTEMS",
  "34. FUTURE / EMERGING VISUAL LANGUAGES",
];

export const TAXONOMY_THEMES: TaxonomyThemeItem[] = [
  {
    "id": "theme-1",
    "name": "Minimalism",
    "slug": "minimalism",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Near-white dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "foundational"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented",
    "familyId": "minimalism"
  },
  {
    "id": "theme-2",
    "name": "Maximalism",
    "slug": "maximalism",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid magenta dark minimal theme, sans-driven typography with interactive widgets.",
    "tags": [
      "dark",
      "interactive",
      "foundational"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-3",
    "name": "Glassmorphism",
    "slug": "glassmorphism",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Cyan cinematic dark theme, sans-driven typography with pricing, modal dialogs.",
    "tags": [
      "cinematic",
      "dark",
      "pricing",
      "modal",
      "gradient",
      "foundational"
    ],
    "archetype": "Spatial & Refractive Platform",
    "archetypeFamily": "glassmorphism",
    "status": "implemented",
    "familyId": "glass"
  },
  {
    "id": "theme-4",
    "name": "Neumorphism",
    "slug": "neumorphism",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Muted blue light product theme, sans-driven typography with forms, interactive widgets.",
    "tags": [
      "light",
      "forms",
      "interactive",
      "foundational"
    ],
    "archetype": "Tactile App & Audio Studio",
    "archetypeFamily": "neumorphism",
    "status": "implemented",
    "familyId": "neumorphism"
  },
  {
    "id": "theme-5",
    "name": "Skeuomorphism",
    "slug": "skeuomorphism",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Amber soft gradient product theme, monospace typography with interactive widgets.",
    "tags": [
      "soft",
      "mono",
      "serif",
      "dark",
      "gradient",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-6",
    "name": "Flat Design",
    "slug": "flat-design",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Blue light product theme, sans-driven typography.",
    "tags": [
      "light",
      "foundational"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-7",
    "name": "Material Design",
    "slug": "material-design",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid magenta layered depth theme, sans-driven typography with interactive widgets.",
    "tags": [
      "layered",
      "light",
      "interactive",
      "foundational"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-8",
    "name": "Fluent Design",
    "slug": "fluent-design",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid blue dark minimal theme, sans-driven typography with interactive widgets.",
    "tags": [
      "dark",
      "glass",
      "interactive",
      "foundational"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-9",
    "name": "Claymorphism",
    "slug": "claymorphism",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid green light product theme, sans-driven typography with interactive widgets.",
    "tags": [
      "light",
      "interactive",
      "foundational"
    ],
    "archetype": "Tactile App & Audio Studio",
    "archetypeFamily": "neumorphism",
    "status": "implemented"
  },
  {
    "id": "theme-10",
    "name": "Aurora UI",
    "slug": "aurora-ui",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid violet luminous glass theme, sans-driven typography with interactive widgets.",
    "tags": [
      "luminous",
      "dark",
      "glass",
      "interactive",
      "foundational"
    ],
    "archetype": "Spatial & Refractive Platform",
    "archetypeFamily": "glassmorphism",
    "status": "implemented"
  },
  {
    "id": "theme-11",
    "name": "Soft UI",
    "slug": "soft-ui",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Soft gray light product theme, sans-driven typography with forms, interactive widgets.",
    "tags": [
      "light",
      "forms",
      "interactive",
      "foundational"
    ],
    "archetype": "Tactile App & Audio Studio",
    "archetypeFamily": "neumorphism",
    "status": "implemented"
  },
  {
    "id": "theme-12",
    "name": "Hard UI",
    "slug": "hard-ui",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "foundational"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-13",
    "name": "Brutalism",
    "slug": "brutalism",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid blue terminal console theme, monospace typography with tabular data, forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "data",
      "forms",
      "interactive"
    ],
    "archetype": "Digital Product Hub",
    "archetypeFamily": "neo-brutalism",
    "status": "implemented"
  },
  {
    "id": "theme-14",
    "name": "Neo-Brutalism",
    "slug": "neo-brutalism",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Magenta layered depth theme, sans-driven typography with interactive widgets.",
    "tags": [
      "layered",
      "light",
      "interactive",
      "foundational"
    ],
    "archetype": "Digital Product Hub",
    "archetypeFamily": "neo-brutalism",
    "status": "implemented",
    "familyId": "neo-brutalism"
  },
  {
    "id": "theme-15",
    "name": "New Skeuomorphism",
    "slug": "new-skeuomorphism",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid blue light product theme, sans-driven typography.",
    "tags": [
      "light",
      "foundational"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-16",
    "name": "Organic UI",
    "slug": "organic-ui",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Charcoal light product theme, sans-driven typography.",
    "tags": [
      "light",
      "foundational"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-17",
    "name": "Geometric UI",
    "slug": "geometric-ui",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "foundational"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-18",
    "name": "Abstract UI",
    "slug": "abstract-ui",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid violet dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "foundational"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-19",
    "name": "Experimental UI",
    "slug": "experimental-ui",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "foundational"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-20",
    "name": "Editorial UI",
    "slug": "editorial-ui",
    "category": "01. FOUNDATIONAL / CORE UI THEMES",
    "categoryNumber": "01",
    "summary": "Near-black editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "foundational"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-21",
    "name": "Modern Dark",
    "slug": "modern-dark",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Vivid blue dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "modern"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-22",
    "name": "Modern Light",
    "slug": "modern-light",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Amber light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "modern"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-23",
    "name": "Modern Monochrome",
    "slug": "modern-monochrome",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Near-white dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "modern"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-24",
    "name": "Modern Gradient",
    "slug": "modern-gradient",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Vivid violet cinematic dark theme, sans-driven typography.",
    "tags": [
      "cinematic",
      "dark",
      "glass",
      "gradient",
      "modern"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-25",
    "name": "Digital Luxury",
    "slug": "digital-luxury",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "modern"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-26",
    "name": "Contemporary Minimal",
    "slug": "contemporary-minimal",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Near-black light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "modern"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-27",
    "name": "Premium SaaS",
    "slug": "premium-saas",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Blue dark minimal theme, sans-driven typography with pricing.",
    "tags": [
      "dark",
      "pricing",
      "modern"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-28",
    "name": "Clean Tech",
    "slug": "clean-tech",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Vivid cyan dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "modern"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-29",
    "name": "High-Tech Minimal",
    "slug": "high-tech-minimal",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "modern"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-30",
    "name": "Futuristic Minimal",
    "slug": "futuristic-minimal",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Blue dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "modern"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-31",
    "name": "Digital Brutalism",
    "slug": "digital-brutalism",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Vivid green monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "modern"
    ],
    "archetype": "Digital Product Hub",
    "archetypeFamily": "neo-brutalism",
    "status": "implemented"
  },
  {
    "id": "theme-32",
    "name": "Cyber Minimal",
    "slug": "cyber-minimal",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "modern"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-33",
    "name": "Modern Industrial",
    "slug": "modern-industrial",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "modern"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-34",
    "name": "Modern Editorial",
    "slug": "modern-editorial",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Near-black editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "modern"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-35",
    "name": "Modern Corporate",
    "slug": "modern-corporate",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Muted blue light product theme, sans-driven typography with pricing.",
    "tags": [
      "light",
      "pricing",
      "modern"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-36",
    "name": "Modern Luxury",
    "slug": "modern-luxury",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Amber light product theme, sans-driven typography.",
    "tags": [
      "light",
      "modern"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-37",
    "name": "Modern Organic",
    "slug": "modern-organic",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Cyan light product theme, sans-driven typography.",
    "tags": [
      "light",
      "modern"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-38",
    "name": "Modern Geometric",
    "slug": "modern-geometric",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Vivid magenta light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "modern"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-39",
    "name": "Modern Experimental",
    "slug": "modern-experimental",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "modern"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-40",
    "name": "Modern Art Direction",
    "slug": "modern-art-direction",
    "category": "02. MODERN DIGITAL AESTHETICS",
    "categoryNumber": "02",
    "summary": "Near-white dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "modern"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-41",
    "name": "Swiss International",
    "slug": "swiss-international",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Vivid amber light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented",
    "familyId": "swiss"
  },
  {
    "id": "theme-42",
    "name": "Swiss Minimalism",
    "slug": "swiss-minimalism",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Vivid magenta swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-43",
    "name": "International Typographic Style",
    "slug": "international-typographic-style",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Vivid magenta light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-44",
    "name": "Editorial Magazine",
    "slug": "editorial-magazine",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Charcoal editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented",
    "familyId": "editorial"
  },
  {
    "id": "theme-45",
    "name": "Newspaper",
    "slug": "newspaper",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black red editorial print theme, serif-driven typography with interactive widgets.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "interactive",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-46",
    "name": "Newspaper Modern",
    "slug": "newspaper-modern",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Vivid amber editorial print theme, serif-driven typography with pricing.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "pricing",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-47",
    "name": "Fashion Editorial",
    "slug": "fashion-editorial",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-48",
    "name": "Luxury Editorial",
    "slug": "luxury-editorial",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-49",
    "name": "Art Direction",
    "slug": "art-direction",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-white dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-50",
    "name": "Typography-First",
    "slug": "typography-first",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-51",
    "name": "Type Specimen",
    "slug": "type-specimen",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Vivid amber light product theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "light",
      "mono",
      "forms",
      "interactive",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-52",
    "name": "Brutalist Typography",
    "slug": "brutalist-typography",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Vivid amber dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "typographic"
    ],
    "archetype": "Digital Product Hub",
    "archetypeFamily": "neo-brutalism",
    "status": "implemented"
  },
  {
    "id": "theme-53",
    "name": "Expressive Typography",
    "slug": "expressive-typography",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Vivid magenta light product theme, sans-driven typography.",
    "tags": [
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-54",
    "name": "Oversized Typography",
    "slug": "oversized-typography",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-55",
    "name": "Kinetic Typography",
    "slug": "kinetic-typography",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-white dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-56",
    "name": "Serif Editorial",
    "slug": "serif-editorial",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-57",
    "name": "Sans Editorial",
    "slug": "sans-editorial",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-58",
    "name": "Neo-Editorial",
    "slug": "neo-editorial",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-white dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-59",
    "name": "Contemporary Publishing",
    "slug": "contemporary-publishing",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-60",
    "name": "Bookish",
    "slug": "bookish",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-61",
    "name": "Literary",
    "slug": "literary",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-62",
    "name": "Academic",
    "slug": "academic",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Muted blue editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-63",
    "name": "Institutional Editorial",
    "slug": "institutional-editorial",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Vivid blue light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-64",
    "name": "Catalog",
    "slug": "catalog",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black light product theme, monospace typography with pricing.",
    "tags": [
      "light",
      "mono",
      "pricing",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-65",
    "name": "Archive",
    "slug": "archive",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-66",
    "name": "Independent Magazine",
    "slug": "independent-magazine",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Vivid amber light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-67",
    "name": "Zine",
    "slug": "zine",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Vivid magenta monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-68",
    "name": "Art Journal",
    "slug": "art-journal",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-69",
    "name": "Newspaper Column",
    "slug": "newspaper-column",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-70",
    "name": "Poster Typography",
    "slug": "poster-typography",
    "category": "03. TYPOGRAPHIC / EDITORIAL THEMES",
    "categoryNumber": "03",
    "summary": "Near-black light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "typographic"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-71",
    "name": "Luxury",
    "slug": "luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Amber editorial print theme, serif-driven typography with modal dialogs.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "modal",
      "glass",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented",
    "familyId": "luxury"
  },
  {
    "id": "theme-72",
    "name": "Quiet Luxury",
    "slug": "quiet-luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glass",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-73",
    "name": "Old Money",
    "slug": "old-money",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-74",
    "name": "New Money",
    "slug": "new-money",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Vivid amber cinematic dark theme, monospace typography with pricing.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "pricing",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-75",
    "name": "High Fashion",
    "slug": "high-fashion",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Vivid amber editorial print theme, serif-driven typography with interactive widgets.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "interactive",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-76",
    "name": "Haute Couture",
    "slug": "haute-couture",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-77",
    "name": "Jewelry Luxury",
    "slug": "jewelry-luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-78",
    "name": "Automotive Luxury",
    "slug": "automotive-luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Vivid magenta dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-79",
    "name": "Hospitality Luxury",
    "slug": "hospitality-luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-80",
    "name": "Private Club",
    "slug": "private-club",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-81",
    "name": "Executive",
    "slug": "executive",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Vivid blue dark minimal theme, monospace typography with pricing.",
    "tags": [
      "dark",
      "mono",
      "pricing",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-82",
    "name": "Prestige",
    "slug": "prestige",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Violet editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-83",
    "name": "Minimal Luxury",
    "slug": "minimal-luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Near-black light product theme, sans-driven typography.",
    "tags": [
      "light",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-84",
    "name": "Dark Luxury",
    "slug": "dark-luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-85",
    "name": "Monochrome Luxury",
    "slug": "monochrome-luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Near-white editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-86",
    "name": "Gold Luxury",
    "slug": "gold-luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-87",
    "name": "Black Label",
    "slug": "black-label",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Soft gray dark minimal theme, monospace typography with pricing.",
    "tags": [
      "dark",
      "mono",
      "pricing",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-88",
    "name": "Boutique",
    "slug": "boutique",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Amber editorial print theme, serif-driven typography with pricing.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "pricing",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-89",
    "name": "Cosmetics Luxury",
    "slug": "cosmetics-luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Amber light product theme, serif-driven typography.",
    "tags": [
      "light",
      "serif",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-90",
    "name": "Architectural Luxury",
    "slug": "architectural-luxury",
    "category": "04. LUXURY / PREMIUM THEMES",
    "categoryNumber": "04",
    "summary": "Near-black monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "luxury"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-91",
    "name": "Industrial",
    "slug": "industrial",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid amber terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-92",
    "name": "Industrial Brutalism",
    "slug": "industrial-brutalism",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Digital Product Hub",
    "archetypeFamily": "neo-brutalism",
    "status": "implemented"
  },
  {
    "id": "theme-93",
    "name": "Utilitarian",
    "slug": "utilitarian",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Near-black monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-94",
    "name": "Functionalist",
    "slug": "functionalist",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid amber light product theme, monospace typography with interactive widgets.",
    "tags": [
      "light",
      "mono",
      "interactive",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-95",
    "name": "Engineering",
    "slug": "engineering",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-96",
    "name": "Technical",
    "slug": "technical",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid green terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-97",
    "name": "Workshop",
    "slug": "workshop",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-98",
    "name": "Factory",
    "slug": "factory",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-99",
    "name": "Machinery",
    "slug": "machinery",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid amber terminal console theme, monospace typography with forms.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-100",
    "name": "Construction",
    "slug": "construction",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-101",
    "name": "Blueprint",
    "slug": "blueprint",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-102",
    "name": "Infrastructure",
    "slug": "infrastructure",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-103",
    "name": "Utility Console",
    "slug": "utility-console",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-104",
    "name": "Operator Interface",
    "slug": "operator-interface",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid amber terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-105",
    "name": "Control Room",
    "slug": "control-room",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-106",
    "name": "Military Utility",
    "slug": "military-utility",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-107",
    "name": "Field Equipment",
    "slug": "field-equipment",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-108",
    "name": "Aviation Instrument",
    "slug": "aviation-instrument",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-109",
    "name": "Mechanical",
    "slug": "mechanical",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-110",
    "name": "Industrial Dashboard",
    "slug": "industrial-dashboard",
    "category": "05. INDUSTRIAL / RAW / UTILITARIAN",
    "categoryNumber": "05",
    "summary": "Vivid blue dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "industrial"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-111",
    "name": "Terminal",
    "slug": "terminal",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Green terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented",
    "familyId": "terminal"
  },
  {
    "id": "theme-112",
    "name": "Retro Terminal",
    "slug": "retro-terminal",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid amber terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-113",
    "name": "Hacker Terminal",
    "slug": "hacker-terminal",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid magenta terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-114",
    "name": "Unix",
    "slug": "unix",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-115",
    "name": "Command Line",
    "slug": "command-line",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid blue terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-116",
    "name": "Developer Console",
    "slug": "developer-console",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid violet dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "terminal"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-117",
    "name": "Cybersecurity",
    "slug": "cybersecurity",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-118",
    "name": "Cyberpunk",
    "slug": "cyberpunk",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid magenta terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented",
    "familyId": "cyberpunk"
  },
  {
    "id": "theme-119",
    "name": "Cyber-Noir",
    "slug": "cyber-noir",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-120",
    "name": "Vector Stream",
    "slug": "cyber-minimal-2",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-121",
    "name": "Matrix",
    "slug": "matrix",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-122",
    "name": "Digital Grid",
    "slug": "digital-grid",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-123",
    "name": "Data Grid",
    "slug": "data-grid",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid blue terminal console theme, monospace typography with pricing, tabular data, forms.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "data",
      "forms"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-124",
    "name": "Network Operations",
    "slug": "network-operations",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-125",
    "name": "SOC Interface",
    "slug": "soc-interface",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-126",
    "name": "Threat Intelligence",
    "slug": "threat-intelligence",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-127",
    "name": "Mission Control",
    "slug": "mission-control",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-128",
    "name": "Mainframe",
    "slug": "mainframe",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-129",
    "name": "CRT",
    "slug": "crt",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-130",
    "name": "Monospace",
    "slug": "monospace",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Near-black monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "terminal"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-131",
    "name": "Code Editor",
    "slug": "code-editor",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-132",
    "name": "Developer Tooling",
    "slug": "developer-tooling",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-133",
    "name": "System Diagnostics",
    "slug": "system-diagnostics",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-134",
    "name": "Dark Command Center",
    "slug": "dark-command-center",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-135",
    "name": "Futuristic",
    "slug": "futuristic",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid blue cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "glass",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-136",
    "name": "Sci-Fi",
    "slug": "sci-fi",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-137",
    "name": "Hard Sci-Fi",
    "slug": "hard-sci-fi",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-138",
    "name": "Spacecraft",
    "slug": "spacecraft",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Near-white terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-139",
    "name": "Space Station",
    "slug": "space-station",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-140",
    "name": "Artemis Flight Console",
    "slug": "mission-control-2",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-141",
    "name": "Starship",
    "slug": "starship",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-142",
    "name": "Orbital",
    "slug": "orbital",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-143",
    "name": "Solarpunk",
    "slug": "solarpunk",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Muted amber dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-144",
    "name": "Post-Human",
    "slug": "post-human",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid violet dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-145",
    "name": "Transhumanist",
    "slug": "transhumanist",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Muted blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-146",
    "name": "Synthetic",
    "slug": "synthetic",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid cyan monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-147",
    "name": "Quantum",
    "slug": "quantum",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Muted blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-148",
    "name": "Neural Interface",
    "slug": "neural-interface",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-149",
    "name": "AI Interface",
    "slug": "ai-interface",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Blue dark minimal theme, monospace typography with modal dialogs.",
    "tags": [
      "dark",
      "mono",
      "modal",
      "glass",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-150",
    "name": "Holographic",
    "slug": "holographic",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Near-black terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-151",
    "name": "Volumetric",
    "slug": "volumetric",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-152",
    "name": "Immersive",
    "slug": "immersive",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid violet dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-153",
    "name": "Sci-Fi HUD",
    "slug": "sci-fi-hud",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-154",
    "name": "Deep Space",
    "slug": "deep-space",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid violet dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-155",
    "name": "Retro-Futurism",
    "slug": "retro-futurism",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid amber light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-156",
    "name": "Future Industrial",
    "slug": "future-industrial",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-157",
    "name": "Future Luxury",
    "slug": "future-luxury",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "futuristic"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-158",
    "name": "Future Minimalism",
    "slug": "future-minimalism",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Near-white terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "futuristic"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-159",
    "name": "Retro",
    "slug": "retro",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-160",
    "name": "Vintage",
    "slug": "vintage",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-161",
    "name": "Neon Horizon",
    "slug": "retro-futurism-2",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid magenta cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-162",
    "name": "Y2K",
    "slug": "y2k",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid blue soft gradient product theme, monospace typography with interactive widgets.",
    "tags": [
      "soft",
      "mono",
      "dark",
      "gradient",
      "interactive",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented",
    "familyId": "y2k"
  },
  {
    "id": "theme-163",
    "name": "Frutiger Aero",
    "slug": "frutiger-aero",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid blue soft gradient product theme, sans-driven typography.",
    "tags": [
      "soft",
      "dark",
      "glass",
      "gradient",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented",
    "familyId": "frutiger-aero"
  },
  {
    "id": "theme-164",
    "name": "Frutiger Metro",
    "slug": "frutiger-metro",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid blue dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-165",
    "name": "Web 1.0",
    "slug": "web-1-0",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid magenta dark minimal theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "forms",
      "interactive",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-166",
    "name": "Web 2.0",
    "slug": "web-2-0",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid blue light product theme, sans-driven typography.",
    "tags": [
      "light",
      "gradient",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-167",
    "name": "Old Internet",
    "slug": "old-internet",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid cyan editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-168",
    "name": "Windows Classic",
    "slug": "windows-classic",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid blue flat bordered grid theme, sans-driven typography.",
    "tags": [
      "flat",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-169",
    "name": "Mac OS Classic",
    "slug": "mac-os-classic",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Near-white terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-170",
    "name": "90s Web",
    "slug": "90s-web",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Deep red editorial print theme, serif-driven typography with tabular data.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "data",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-171",
    "name": "2000s Web",
    "slug": "2000s-web",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid magenta swiss flat theme, sans-driven typography with forms.",
    "tags": [
      "swiss",
      "light",
      "forms",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-172",
    "name": "Arcade",
    "slug": "arcade",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-173",
    "name": "CRT Retro",
    "slug": "crt-retro",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-174",
    "name": "Pixel UI",
    "slug": "pixel-ui",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-175",
    "name": "8-Bit",
    "slug": "8-bit",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-176",
    "name": "16-Bit",
    "slug": "16-bit",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-177",
    "name": "16-Bit RPG",
    "slug": "16-bit-rpg",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid blue terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-178",
    "name": "DOS",
    "slug": "dos",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-179",
    "name": "VHS",
    "slug": "vhs",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-180",
    "name": "Cassette",
    "slug": "cassette",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-181",
    "name": "Analog Digital",
    "slug": "analog-digital",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-182",
    "name": "Retro Console",
    "slug": "retro-console",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-183",
    "name": "Retro Computing",
    "slug": "retro-computing",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-184",
    "name": "70s",
    "slug": "70s",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-185",
    "name": "80s",
    "slug": "80s",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid magenta dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-186",
    "name": "90s",
    "slug": "90s",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid magenta dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-187",
    "name": "2000s",
    "slug": "2000s",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid magenta light product theme, monospace typography with pricing.",
    "tags": [
      "light",
      "mono",
      "pricing",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-188",
    "name": "Early Digital",
    "slug": "early-digital",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-189",
    "name": "Pop Art",
    "slug": "pop-art",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta light product theme, sans-driven typography.",
    "tags": [
      "light",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-190",
    "name": "Neo Pop",
    "slug": "neo-pop",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid blue light product theme, sans-driven typography.",
    "tags": [
      "light",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-191",
    "name": "Memphis",
    "slug": "memphis",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid cyan light product theme, sans-driven typography.",
    "tags": [
      "light",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-192",
    "name": "Postmodern",
    "slug": "postmodern",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Magenta editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-193",
    "name": "Deconstructivist",
    "slug": "deconstructivist",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-194",
    "name": "Collage",
    "slug": "collage",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-195",
    "name": "Scrapbook",
    "slug": "scrapbook",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-196",
    "name": "Sticker Bomb",
    "slug": "sticker-bomb",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid cyan dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-197",
    "name": "Graffiti",
    "slug": "graffiti",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-198",
    "name": "Street Art",
    "slug": "street-art",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-199",
    "name": "Comic Book",
    "slug": "comic-book",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta light product theme, sans-driven typography with pricing.",
    "tags": [
      "light",
      "pricing",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-200",
    "name": "Graphic Novel",
    "slug": "graphic-novel",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-201",
    "name": "Magazine Pop",
    "slug": "magazine-pop",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "pop"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-202",
    "name": "Playful",
    "slug": "playful",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta light product theme, sans-driven typography.",
    "tags": [
      "light",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-203",
    "name": "Whimsical",
    "slug": "whimsical",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Muted violet editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glass",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-204",
    "name": "Quirky",
    "slug": "quirky",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-205",
    "name": "Kitsch",
    "slug": "kitsch",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-206",
    "name": "Camp",
    "slug": "camp",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-207",
    "name": "Eclectic",
    "slug": "eclectic",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-208",
    "name": "Chaotic",
    "slug": "chaotic",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-209",
    "name": "Eclectic Maximalism",
    "slug": "eclectic-maximalism",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid cyan editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-210",
    "name": "Expressionist",
    "slug": "expressionist",
    "category": "09. POP / CULTURAL / EXPRESSIVE",
    "categoryNumber": "09",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "pop"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-211",
    "name": "Organic",
    "slug": "organic",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Cyan editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-212",
    "name": "Biophilic",
    "slug": "biophilic",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Cyan light product theme, sans-driven typography.",
    "tags": [
      "light",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-213",
    "name": "Nature-Inspired",
    "slug": "nature-inspired",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Cyan monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-214",
    "name": "Earthy",
    "slug": "earthy",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-215",
    "name": "Earth Tones",
    "slug": "earth-tones",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Vivid amber light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-216",
    "name": "Botanical",
    "slug": "botanical",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Cyan editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-217",
    "name": "Floral",
    "slug": "floral",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Magenta editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glass",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-218",
    "name": "Forest",
    "slug": "forest",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Cyan editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-219",
    "name": "Desert",
    "slug": "desert",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glass",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-220",
    "name": "Oceanic",
    "slug": "oceanic",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Near-black dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-221",
    "name": "Coastal",
    "slug": "coastal",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Blue editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-222",
    "name": "Tropical",
    "slug": "tropical",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Vivid cyan dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-223",
    "name": "Mountain",
    "slug": "mountain",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-224",
    "name": "Zen",
    "slug": "zen",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Near-black editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-225",
    "name": "Meditative",
    "slug": "meditative",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-226",
    "name": "Wellness",
    "slug": "wellness",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Cyan light product theme, monospace typography with modal dialogs.",
    "tags": [
      "light",
      "mono",
      "modal",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-227",
    "name": "Spa",
    "slug": "spa",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Cyan editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-228",
    "name": "Natural Luxury",
    "slug": "natural-luxury",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "organic"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-229",
    "name": "Organic Minimalism",
    "slug": "organic-minimalism",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "organic"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-230",
    "name": "Soft Organic",
    "slug": "soft-organic",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Muted amber light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-231",
    "name": "Handcrafted",
    "slug": "handcrafted",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-232",
    "name": "Artisanal",
    "slug": "artisanal",
    "category": "10. ORGANIC / NATURAL / CALM",
    "categoryNumber": "10",
    "summary": "Muted amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "organic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-233",
    "name": "Architectural",
    "slug": "architectural",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Near-white dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-234",
    "name": "Modernist Architecture",
    "slug": "modernist-architecture",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid blue light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-235",
    "name": "Bauhaus",
    "slug": "bauhaus",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid amber flat bordered grid theme, monospace typography.",
    "tags": [
      "flat",
      "mono",
      "light",
      "architectural"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented",
    "familyId": "bauhaus"
  },
  {
    "id": "theme-236",
    "name": "International Style",
    "slug": "international-style",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid amber dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-237",
    "name": "Brutalist Architecture",
    "slug": "brutalist-architecture",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Soft gray terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "architectural"
    ],
    "archetype": "Digital Product Hub",
    "archetypeFamily": "neo-brutalism",
    "status": "implemented"
  },
  {
    "id": "theme-238",
    "name": "Postmodern Architecture",
    "slug": "postmodern-architecture",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-239",
    "name": "Minimal Architecture",
    "slug": "minimal-architecture",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Near-black swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "architectural"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-240",
    "name": "Japanese Minimalism",
    "slug": "japanese-minimalism",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "architectural"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-241",
    "name": "Scandinavian",
    "slug": "scandinavian",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Near-black light product theme, sans-driven typography.",
    "tags": [
      "light",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-242",
    "name": "Industrial Architecture",
    "slug": "industrial-architecture",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-243",
    "name": "Parametric",
    "slug": "parametric",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-244",
    "name": "Modular Architecture",
    "slug": "modular-architecture",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid amber monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-245",
    "name": "Grid Architecture",
    "slug": "grid-architecture",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid blue monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-246",
    "name": "Structural",
    "slug": "structural",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-247",
    "name": "Spatial",
    "slug": "spatial",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-248",
    "name": "Gallery",
    "slug": "gallery",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Near-black swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-249",
    "name": "Museum",
    "slug": "museum",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-250",
    "name": "Exhibition",
    "slug": "exhibition",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid amber dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-251",
    "name": "Interior Design",
    "slug": "interior-design",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-252",
    "name": "Urban Planning",
    "slug": "urban-planning",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Vivid blue monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-253",
    "name": "Blueprint Architecture",
    "slug": "blueprint-architecture",
    "category": "11. ARCHITECTURAL / SPATIAL",
    "categoryNumber": "11",
    "summary": "Near-white terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-254",
    "name": "Modern Bauhaus",
    "slug": "bauhaus-2",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid amber light product theme, sans-driven typography.",
    "tags": [
      "light",
      "design"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-255",
    "name": "De Stijl",
    "slug": "de-stijl",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid amber flat bordered grid theme, sans-driven typography with interactive widgets.",
    "tags": [
      "flat",
      "light",
      "interactive",
      "design"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-256",
    "name": "Constructivism",
    "slug": "constructivism",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid amber light product theme, sans-driven typography with interactive widgets.",
    "tags": [
      "light",
      "interactive",
      "design"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-257",
    "name": "Dada",
    "slug": "dada",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-258",
    "name": "Futurism",
    "slug": "futurism",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid magenta dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-259",
    "name": "Surrealism",
    "slug": "surrealism",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Blue editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-260",
    "name": "Art Deco",
    "slug": "art-deco",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-261",
    "name": "Art Nouveau",
    "slug": "art-nouveau",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented",
    "familyId": "art-nouveau"
  },
  {
    "id": "theme-262",
    "name": "Programme Grid",
    "slug": "international-typographic-style-2",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid magenta swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "design"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-263",
    "name": "Swiss Style",
    "slug": "swiss-style",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid magenta swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "design"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-264",
    "name": "Carlton",
    "slug": "memphis-2",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid amber light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-265",
    "name": "Postmodernism",
    "slug": "postmodernism",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid cyan editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-266",
    "name": "Modernism",
    "slug": "modernism",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-267",
    "name": "Minimalist Art",
    "slug": "minimalism-2",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Near-black monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "design"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-268",
    "name": "Expressionism",
    "slug": "expressionism",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-269",
    "name": "Constructivist",
    "slug": "constructivist",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid magenta light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-270",
    "name": "Avant-Garde",
    "slug": "avant-garde",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid magenta dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-271",
    "name": "Neo-Modernism",
    "slug": "neo-modernism",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Light emerald dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-272",
    "name": "New Wave",
    "slug": "new-wave",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid cyan swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-273",
    "name": "Punk Design",
    "slug": "punk-design",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid amber monospace technical theme, monospace typography with pricing.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "pricing",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-274",
    "name": "Grunge Design",
    "slug": "grunge-design",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "design"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-275",
    "name": "Fashion",
    "slug": "fashion",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-276",
    "name": "Runway",
    "slug": "runway",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Vivid amber dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-277",
    "name": "Editorial Fashion",
    "slug": "editorial-fashion",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Near-white editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glamor"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-278",
    "name": "Beauty",
    "slug": "beauty",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Muted magenta editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-279",
    "name": "Cosmetics",
    "slug": "cosmetics",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Vivid magenta dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-280",
    "name": "Perfume",
    "slug": "perfume",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "glass",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-281",
    "name": "Luxury Beauty",
    "slug": "luxury-beauty",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "glamor"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-282",
    "name": "Minimal Beauty",
    "slug": "minimal-beauty",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Near-black swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "glamor"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-283",
    "name": "Clinical Beauty",
    "slug": "clinical-beauty",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Vivid blue monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-284",
    "name": "Architectural Couture",
    "slug": "high-fashion-2",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Vivid green dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glamor"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-285",
    "name": "Streetwear",
    "slug": "streetwear",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-286",
    "name": "Athleisure",
    "slug": "athleisure",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-287",
    "name": "Avant-Garde Fashion",
    "slug": "avant-garde-fashion",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-288",
    "name": "Monochrome Fashion",
    "slug": "monochrome-fashion",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Near-black swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "glamor"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-289",
    "name": "Soft Fashion",
    "slug": "soft-fashion",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glass",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-290",
    "name": "Dark Fashion",
    "slug": "dark-fashion",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-291",
    "name": "Gaming",
    "slug": "gaming",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid violet terminal console theme, monospace typography with pricing.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-292",
    "name": "Esports",
    "slug": "esports",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-293",
    "name": "RPG",
    "slug": "rpg",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid magenta editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-294",
    "name": "Fantasy RPG",
    "slug": "fantasy-rpg",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-295",
    "name": "Sci-Fi RPG",
    "slug": "sci-fi-rpg",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-296",
    "name": "MMO",
    "slug": "mmo",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid violet dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-297",
    "name": "Strategy",
    "slug": "strategy",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-298",
    "name": "Tactical",
    "slug": "tactical",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-299",
    "name": "Candy Cab",
    "slug": "arcade-2",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-300",
    "name": "Dungeon",
    "slug": "dungeon",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-301",
    "name": "Inventory UI",
    "slug": "inventory-ui",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-302",
    "name": "Quest UI",
    "slug": "quest-ui",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-303",
    "name": "Character Sheet",
    "slug": "character-sheet",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-304",
    "name": "Game HUD",
    "slug": "game-hud",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Near-white terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-305",
    "name": "Achievement",
    "slug": "achievement",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid amber dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-306",
    "name": "Loot / Collectible",
    "slug": "loot-collectible",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-307",
    "name": "Fantasy",
    "slug": "fantasy",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-308",
    "name": "Dark Fantasy",
    "slug": "dark-fantasy",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid magenta editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-309",
    "name": "High Fantasy",
    "slug": "high-fantasy",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid violet editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-310",
    "name": "Post-Apocalyptic",
    "slug": "post-apocalyptic",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-311",
    "name": "Horror Game",
    "slug": "horror-game",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid magenta editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-312",
    "name": "Survival",
    "slug": "survival",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-313",
    "name": "Steampunk",
    "slug": "steampunk",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-314",
    "name": "Dieselpunk",
    "slug": "dieselpunk",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-315",
    "name": "Pure Black",
    "slug": "pure-black",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Near-white terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-316",
    "name": "OLED Black",
    "slug": "oled-black",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-317",
    "name": "Midnight",
    "slug": "midnight",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid violet editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-318",
    "name": "Charcoal",
    "slug": "charcoal",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Near-white editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-319",
    "name": "Graphite",
    "slug": "graphite",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Soft gray terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-320",
    "name": "Obsidian",
    "slug": "obsidian",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-321",
    "name": "Noir",
    "slug": "noir",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid magenta editorial print theme, monospace typography with pricing.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "pricing"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-322",
    "name": "Dark Editorial",
    "slug": "dark-editorial",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-323",
    "name": "Nero Marquina",
    "slug": "dark-luxury-2",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-324",
    "name": "Dark Minimal",
    "slug": "dark-minimal",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Emerald dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-325",
    "name": "Dark Glass",
    "slug": "dark-glass",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Light cyan dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-326",
    "name": "Dark Industrial",
    "slug": "dark-industrial",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-327",
    "name": "Dark Cyber",
    "slug": "dark-cyber",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-328",
    "name": "Dark Academia",
    "slug": "dark-academia",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-329",
    "name": "Dark Fantasy Grimoire",
    "slug": "dark-fantasy-2",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid violet editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-330",
    "name": "Dark Art",
    "slug": "dark-art",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-331",
    "name": "Dark Tech",
    "slug": "dark-tech",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-332",
    "name": "Dark Corporate",
    "slug": "dark-corporate",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid amber editorial print theme, serif-driven typography with pricing.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "pricing"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-333",
    "name": "Nightclub",
    "slug": "nightclub",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-334",
    "name": "Shadow",
    "slug": "shadow",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-335",
    "name": "Black & White",
    "slug": "black-white",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Soft gray terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-336",
    "name": "Pure White",
    "slug": "pure-white",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Near-black monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-337",
    "name": "Off-White",
    "slug": "off-white",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid amber monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-338",
    "name": "Paper",
    "slug": "paper",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-339",
    "name": "Ivory",
    "slug": "ivory",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-340",
    "name": "Cream",
    "slug": "cream",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-341",
    "name": "Warm White",
    "slug": "warm-white",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-342",
    "name": "Cool White",
    "slug": "cool-white",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid blue light product theme, monospace typography.",
    "tags": [
      "light",
      "mono"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-343",
    "name": "Soft Light",
    "slug": "soft-light",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid amber light product theme, monospace typography.",
    "tags": [
      "light",
      "mono"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-344",
    "name": "Light Minimal",
    "slug": "light-minimal",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid blue light product theme, monospace typography with modal dialogs.",
    "tags": [
      "light",
      "mono",
      "modal"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-345",
    "name": "Light Editorial",
    "slug": "light-editorial",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Charcoal editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-346",
    "name": "Light Luxury",
    "slug": "light-luxury",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid blue editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-347",
    "name": "Light Glass",
    "slug": "light-glass",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid blue light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-348",
    "name": "Paper UI",
    "slug": "paper-ui",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid amber monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-349",
    "name": "Bright Tech",
    "slug": "bright-tech",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid green monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-350",
    "name": "Airy",
    "slug": "airy",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid blue light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-351",
    "name": "Clean White",
    "slug": "clean-white",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Vivid blue monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-352",
    "name": "High-Key",
    "slug": "high-key",
    "category": "16. LIGHT THEMES",
    "categoryNumber": "16",
    "summary": "Near-black swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-353",
    "name": "Paper Fold",
    "slug": "paper-2",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Muted amber light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-354",
    "name": "Paper Cut",
    "slug": "paper-cut",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid cyan light product theme, monospace typography with interactive widgets.",
    "tags": [
      "light",
      "mono",
      "serif",
      "interactive",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-355",
    "name": "Notebook",
    "slug": "notebook",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-356",
    "name": "Sketchbook",
    "slug": "sketchbook",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-357",
    "name": "Journal",
    "slug": "journal",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "paper"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-358",
    "name": "Handwritten",
    "slug": "handwritten",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid magenta editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-359",
    "name": "Hand-Drawn",
    "slug": "hand-drawn",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid magenta editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-360",
    "name": "Doodle",
    "slug": "doodle",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Muted blue monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-361",
    "name": "Ink",
    "slug": "ink",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid magenta editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-362",
    "name": "Watercolor",
    "slug": "watercolor",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid magenta editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-363",
    "name": "Printmaking",
    "slug": "printmaking",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-364",
    "name": "Risograph",
    "slug": "risograph",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid blue light product theme, sans-driven typography with interactive widgets.",
    "tags": [
      "light",
      "interactive",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-365",
    "name": "Screen Print",
    "slug": "screen-print",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid blue monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-366",
    "name": "Letterpress",
    "slug": "letterpress",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid magenta editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-367",
    "name": "Woodblock",
    "slug": "woodblock",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-368",
    "name": "Collage Paper",
    "slug": "collage-paper",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-369",
    "name": "Craft",
    "slug": "craft",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-370",
    "name": "Stationery",
    "slug": "stationery",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-371",
    "name": "Blueprint Paper",
    "slug": "blueprint-paper",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-372",
    "name": "Parchment",
    "slug": "parchment",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid magenta editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-373",
    "name": "Receipt",
    "slug": "receipt",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid magenta monospace technical theme, monospace typography with pricing.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "pricing",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-374",
    "name": "Ticket",
    "slug": "ticket",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid magenta monospace technical theme, monospace typography with pricing.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "pricing",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-375",
    "name": "Poster",
    "slug": "poster",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Vivid magenta swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "paper"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-376",
    "name": "Chrome",
    "slug": "chrome",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Muted blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-377",
    "name": "Liquid Chrome",
    "slug": "liquid-chrome",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-378",
    "name": "Silver",
    "slug": "silver",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Muted blue editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-379",
    "name": "Titanium",
    "slug": "titanium",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-380",
    "name": "Steel",
    "slug": "steel",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-381",
    "name": "Brushed Metal",
    "slug": "brushed-metal",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-382",
    "name": "Copper",
    "slug": "copper",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-383",
    "name": "Bronze",
    "slug": "bronze",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid cyan editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-384",
    "name": "Gold",
    "slug": "gold",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-385",
    "name": "Rose Gold",
    "slug": "rose-gold",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Magenta editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-386",
    "name": "Iron",
    "slug": "iron",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-387",
    "name": "Industrial Metal",
    "slug": "industrial-metal",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-388",
    "name": "Polished Metal",
    "slug": "polished-metal",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid blue dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-389",
    "name": "Machined",
    "slug": "machined",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-390",
    "name": "Reflective",
    "slug": "reflective",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid green terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-391",
    "name": "Iridescent",
    "slug": "iridescent",
    "category": "18. METALLIC / MATERIAL THEMES",
    "categoryNumber": "18",
    "summary": "Vivid violet cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "glass",
      "metallic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-392",
    "name": "Neon",
    "slug": "neon",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-393",
    "name": "Neon Grid",
    "slug": "neon-grid",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-394",
    "name": "Laser",
    "slug": "laser",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Near-white terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-395",
    "name": "Glow",
    "slug": "glow",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-396",
    "name": "Luminous",
    "slug": "luminous",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid magenta light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "glass",
      "energy"
    ],
    "archetype": "Spatial & Refractive Platform",
    "archetypeFamily": "glassmorphism",
    "status": "implemented"
  },
  {
    "id": "theme-397",
    "name": "Bioluminescent",
    "slug": "bioluminescent",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Near-black terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-398",
    "name": "Electric",
    "slug": "electric",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-399",
    "name": "UV",
    "slug": "uv",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-400",
    "name": "Blacklight",
    "slug": "blacklight",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-401",
    "name": "LED",
    "slug": "led",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-402",
    "name": "Light Trails",
    "slug": "light-trails",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid magenta dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-403",
    "name": "Particle",
    "slug": "particle",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-404",
    "name": "Energy Field",
    "slug": "energy-field",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-405",
    "name": "Aurora",
    "slug": "aurora",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Violet cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "glass",
      "energy"
    ],
    "archetype": "Spatial & Refractive Platform",
    "archetypeFamily": "glassmorphism",
    "status": "implemented"
  },
  {
    "id": "theme-406",
    "name": "Electric Gradient",
    "slug": "electric-gradient",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid magenta cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "glass",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-407",
    "name": "Cyber Glow",
    "slug": "cyber-glow",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-408",
    "name": "Radial Glow",
    "slug": "radial-glow",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid violet cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "glass",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-409",
    "name": "Ambient Light",
    "slug": "ambient-light",
    "category": "19. ENERGY / GLOW / LIGHT",
    "categoryNumber": "19",
    "summary": "Vivid magenta dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "energy"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-410",
    "name": "Abstract",
    "slug": "abstract",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid magenta editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-411",
    "name": "Generative Art",
    "slug": "generative-art",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-412",
    "name": "Procedural",
    "slug": "procedural",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-413",
    "name": "Geometric Abstract",
    "slug": "geometric-abstract",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid cyan swiss flat theme, monospace typography.",
    "tags": [
      "swiss",
      "mono",
      "light",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-414",
    "name": "Liquid",
    "slug": "liquid",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-415",
    "name": "Fluid",
    "slug": "fluid",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-416",
    "name": "Blob",
    "slug": "blob",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid magenta cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "glass",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-417",
    "name": "Wave",
    "slug": "wave",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-418",
    "name": "Ribbon",
    "slug": "ribbon",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid magenta cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "glass",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-419",
    "name": "Mesh",
    "slug": "mesh",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-420",
    "name": "Noise",
    "slug": "noise",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-421",
    "name": "Grain",
    "slug": "grain",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Near-white terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-422",
    "name": "Glitch",
    "slug": "glitch",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-423",
    "name": "Distortion",
    "slug": "distortion",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-424",
    "name": "Chromatic Aberration",
    "slug": "chromatic-aberration",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-425",
    "name": "Fractal",
    "slug": "fractal",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Near-black terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-426",
    "name": "Topographic",
    "slug": "topographic",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-427",
    "name": "Particle Field",
    "slug": "particle-field",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-428",
    "name": "Wireframe",
    "slug": "wireframe",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Muted cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-429",
    "name": "Gradient Mesh",
    "slug": "gradient-mesh",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Magenta cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "glass",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-430",
    "name": "Liquid Metal",
    "slug": "liquid-metal",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Near-white luminous glass theme, monospace typography.",
    "tags": [
      "luminous",
      "mono",
      "dark",
      "glass",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-431",
    "name": "Morphing",
    "slug": "morphing",
    "category": "20. ABSTRACT / ARTISTIC",
    "categoryNumber": "20",
    "summary": "Vivid violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-432",
    "name": "VHS Tape Glitch",
    "slug": "glitch-2",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-433",
    "name": "Datamosh",
    "slug": "datamosh",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-434",
    "name": "Corrupted",
    "slug": "corrupted",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-435",
    "name": "Broken UI",
    "slug": "broken-ui",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid magenta terminal console theme, monospace typography with modal dialogs.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "modal",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-436",
    "name": "Error State",
    "slug": "error-state",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-437",
    "name": "System Failure",
    "slug": "system-failure",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-438",
    "name": "Digital Decay",
    "slug": "digital-decay",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-439",
    "name": "Signal Interference",
    "slug": "signal-interference",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-440",
    "name": "Static",
    "slug": "static",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Near-white terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-441",
    "name": "Scanlines",
    "slug": "scanlines",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-442",
    "name": "Chromatic Shift",
    "slug": "chromatic-shift",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-443",
    "name": "Pixel Sorting",
    "slug": "pixel-sorting",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-444",
    "name": "Compression Artifact",
    "slug": "compression-artifact",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-445",
    "name": "Low Fidelity",
    "slug": "low-fidelity",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Muted amber monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-446",
    "name": "Degraded Digital",
    "slug": "degraded-digital",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-447",
    "name": "Broken Typography",
    "slug": "broken-typography",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Vivid magenta light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-448",
    "name": "Blockiverse",
    "slug": "playful-2",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Muted blue layered depth theme, sans-driven typography with interactive widgets.",
    "tags": [
      "layered",
      "light",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-449",
    "name": "Friendly",
    "slug": "friendly",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Pale amber light product theme, sans-driven typography with forms, interactive widgets.",
    "tags": [
      "light",
      "forms",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-450",
    "name": "Cute",
    "slug": "cute",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Pale pink light product theme, sans-driven typography with pricing, interactive widgets.",
    "tags": [
      "light",
      "pricing",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-451",
    "name": "Soft",
    "slug": "soft",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Pale indigo monospace technical theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-452",
    "name": "Colorful",
    "slug": "colorful",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Vivid green cinematic dark theme, sans-driven typography with interactive widgets.",
    "tags": [
      "cinematic",
      "dark",
      "glass",
      "gradient",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-453",
    "name": "Bubble",
    "slug": "bubble",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Pale cyan luminous glass theme, sans-driven typography with interactive widgets.",
    "tags": [
      "luminous",
      "light",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-454",
    "name": "Toy",
    "slug": "toy",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Deep stone terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-455",
    "name": "Candy",
    "slug": "candy",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Pale pink light product theme, sans-driven typography with pricing.",
    "tags": [
      "light",
      "pricing",
      "glass",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-456",
    "name": "Pastel",
    "slug": "pastel",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Pale stone light product theme, sans-driven typography with pricing.",
    "tags": [
      "light",
      "pricing",
      "glass",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-457",
    "name": "Sticker",
    "slug": "sticker",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Light yellow light product theme, sans-driven typography with pricing, interactive widgets.",
    "tags": [
      "light",
      "pricing",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-458",
    "name": "Illustrative",
    "slug": "illustrative",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Muted amber editorial print theme, serif-driven typography with interactive widgets.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-459",
    "name": "Mascot",
    "slug": "mascot",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Vivid amber light product theme, sans-driven typography with interactive widgets.",
    "tags": [
      "light",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-460",
    "name": "Character-Driven",
    "slug": "character-driven",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Amber dark minimal theme, sans-driven typography with interactive widgets.",
    "tags": [
      "dark",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-461",
    "name": "Cartoon",
    "slug": "cartoon",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Vivid violet monospace technical theme, monospace typography with interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-462",
    "name": "Children's Editorial",
    "slug": "children-s-editorial",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Vivid amber light product theme, sans-driven typography with interactive widgets.",
    "tags": [
      "light",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-463",
    "name": "Youthful",
    "slug": "youthful",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Vivid green monospace technical theme, monospace typography with pricing, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "pricing",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-464",
    "name": "Fun Tech",
    "slug": "fun-tech",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Vivid violet light product theme, sans-driven typography with interactive widgets.",
    "tags": [
      "light",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-465",
    "name": "Consumer App",
    "slug": "consumer-app",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Rich teal light product theme, sans-driven typography with interactive widgets.",
    "tags": [
      "light",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-466",
    "name": "Social App",
    "slug": "social-app",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Purple dark minimal theme, sans-driven typography with interactive widgets.",
    "tags": [
      "dark",
      "glass",
      "interactive",
      "playful"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-467",
    "name": "Lifestyle",
    "slug": "lifestyle",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Amber editorial print theme, serif-driven typography with pricing, interactive widgets.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "pricing",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-468",
    "name": "Corporate",
    "slug": "corporate",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Rich blue dark minimal theme, sans-driven typography with pricing.",
    "tags": [
      "dark",
      "pricing",
      "glass",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-469",
    "name": "Enterprise",
    "slug": "enterprise",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-470",
    "name": "Institutional",
    "slug": "institutional",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Vivid blue flat bordered grid theme, monospace typography with pricing.",
    "tags": [
      "flat",
      "mono",
      "dark",
      "pricing",
      "glass",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-471",
    "name": "Consulting",
    "slug": "consulting",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Blue light product theme, sans-driven typography.",
    "tags": [
      "light",
      "glass",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-472",
    "name": "Financial",
    "slug": "financial",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light emerald terminal console theme, monospace typography with pricing, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "interactive",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-473",
    "name": "Vault Private Banking",
    "slug": "banking",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "glass",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-474",
    "name": "Legal",
    "slug": "legal",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-475",
    "name": "Government",
    "slug": "government",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Vivid blue light product theme, sans-driven typography with pricing, forms.",
    "tags": [
      "light",
      "pricing",
      "forms",
      "glass",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-476",
    "name": "Professional Services",
    "slug": "professional-services",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Rich emerald light product theme, monospace typography.",
    "tags": [
      "light",
      "mono",
      "glass",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-477",
    "name": "Executive Suite Console",
    "slug": "executive-2",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light amber flat bordered grid theme, monospace typography with pricing.",
    "tags": [
      "flat",
      "mono",
      "dark",
      "pricing",
      "glass",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-478",
    "name": "B2B SaaS",
    "slug": "b2b-saas",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light emerald terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-479",
    "name": "Enterprise SaaS",
    "slug": "enterprise-saas",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light cyan dark minimal theme, monospace typography with pricing.",
    "tags": [
      "dark",
      "mono",
      "pricing",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-480",
    "name": "Data Enterprise",
    "slug": "data-enterprise",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-481",
    "name": "Operations",
    "slug": "operations",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light amber flat bordered grid theme, monospace typography with modal dialogs.",
    "tags": [
      "flat",
      "mono",
      "dark",
      "modal",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-482",
    "name": "Business Intelligence",
    "slug": "business-intelligence",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light indigo dark minimal theme, monospace typography with pricing.",
    "tags": [
      "dark",
      "mono",
      "pricing",
      "glass",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-483",
    "name": "Analytics",
    "slug": "analytics",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light emerald terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-484",
    "name": "Productivity",
    "slug": "productivity",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Vivid green dark minimal theme, monospace typography with interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "interactive",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-485",
    "name": "Workflow",
    "slug": "workflow",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Cyan dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-486",
    "name": "Project Management",
    "slug": "project-management",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light blue dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-487",
    "name": "Developer SaaS",
    "slug": "developer-saas",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Light cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-488",
    "name": "Financial Terminal",
    "slug": "financial-terminal",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Vivid amber terminal console theme, monospace typography with pricing.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "finance"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-489",
    "name": "Trading",
    "slug": "trading",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Light emerald terminal console theme, monospace typography with pricing.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-490",
    "name": "Bloomberg-Style",
    "slug": "bloomberg-style",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Vivid amber monospace technical theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "forms",
      "interactive",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-491",
    "name": "Quantitative",
    "slug": "quantitative",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Light emerald terminal console theme, monospace typography with pricing.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-492",
    "name": "Market Data",
    "slug": "market-data",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-493",
    "name": "Crypto",
    "slug": "crypto",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Vivid blue terminal console theme, monospace typography with forms.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-494",
    "name": "Web3",
    "slug": "web3",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Purple terminal console theme, monospace typography with pricing.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-495",
    "name": "Fintech",
    "slug": "fintech",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Rich indigo light product theme, monospace typography with pricing, interactive widgets.",
    "tags": [
      "light",
      "mono",
      "pricing",
      "glass",
      "interactive",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-496",
    "name": "Global Treasury Banking",
    "slug": "banking-2",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Light blue dark minimal theme, monospace typography with pricing.",
    "tags": [
      "dark",
      "mono",
      "pricing",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-497",
    "name": "Accounting",
    "slug": "accounting",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Vivid cyan monospace technical theme, monospace typography with pricing, tabular data, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "pricing",
      "data",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-498",
    "name": "Family Office Portfolio",
    "slug": "portfolio",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Vivid blue light product theme, monospace typography with pricing.",
    "tags": [
      "light",
      "mono",
      "pricing",
      "glass",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-499",
    "name": "Investment",
    "slug": "investment",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Light emerald flat bordered grid theme, monospace typography with pricing.",
    "tags": [
      "flat",
      "mono",
      "dark",
      "pricing",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-500",
    "name": "Risk Management",
    "slug": "risk-management",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Light rose terminal console theme, monospace typography with pricing.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-501",
    "name": "Economic",
    "slug": "economic",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Light blue flat bordered grid theme, monospace typography with pricing.",
    "tags": [
      "flat",
      "mono",
      "dark",
      "pricing",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-502",
    "name": "Data Visualization",
    "slug": "data-visualization",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Light indigo terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-503",
    "name": "Data Dense",
    "slug": "data-dense",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Light emerald terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-504",
    "name": "Scientific Dashboard",
    "slug": "scientific-dashboard",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-505",
    "name": "Observability",
    "slug": "observability",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Light indigo terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-506",
    "name": "Monitoring",
    "slug": "monitoring",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Light emerald terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-507",
    "name": "Clinical",
    "slug": "clinical",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Deep teal light product theme, sans-driven typography.",
    "tags": [
      "light",
      "glass",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-508",
    "name": "Medical",
    "slug": "medical",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Rose terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-509",
    "name": "Healthcare",
    "slug": "healthcare",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Rich emerald light product theme, sans-driven typography.",
    "tags": [
      "light",
      "glass",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-510",
    "name": "Pharmaceutical",
    "slug": "pharmaceutical",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Teal terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-511",
    "name": "Laboratory",
    "slug": "laboratory",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-512",
    "name": "Scientific",
    "slug": "scientific",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Purple terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-513",
    "name": "Research Observatory",
    "slug": "research",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Vivid blue dark minimal theme, monospace typography with pricing, forms, interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "pricing",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-514",
    "name": "Biotech",
    "slug": "biotech",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Vivid blue dark minimal theme, monospace typography with interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "interactive",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-515",
    "name": "Genomics",
    "slug": "genomics",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Vivid blue dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-516",
    "name": "Microscopy",
    "slug": "microscopy",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Light teal terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-517",
    "name": "Medical Instrument",
    "slug": "medical-instrument",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Near-black cyan terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-518",
    "name": "Hospital",
    "slug": "hospital",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Deep blue light product theme, sans-driven typography.",
    "tags": [
      "light",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-519",
    "name": "Diagnostics",
    "slug": "diagnostics",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Vivid blue dark minimal theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "forms",
      "glass",
      "interactive",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-520",
    "name": "Clinical Dashboard",
    "slug": "clinical-dashboard",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-521",
    "name": "Scientific Visualization",
    "slug": "scientific-visualization",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Vivid blue terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-522",
    "name": "Bioinformatics",
    "slug": "bioinformatics",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Near-black emerald terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-523",
    "name": "Neural / Brain",
    "slug": "neural-brain",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Near-black purple dark minimal theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "forms",
      "glass",
      "interactive",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-524",
    "name": "Molecular",
    "slug": "molecular",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Light emerald terminal console theme, monospace typography with pricing, forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "forms",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-525",
    "name": "Faculty Symposium",
    "slug": "academic-2",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "education"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-526",
    "name": "University",
    "slug": "university",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Vivid magenta light product theme, serif-driven typography with forms.",
    "tags": [
      "light",
      "serif",
      "forms",
      "glass",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-527",
    "name": "Interdisciplinary Lab",
    "slug": "research-2",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Vivid blue dark minimal theme, monospace typography with pricing.",
    "tags": [
      "dark",
      "mono",
      "pricing",
      "glass",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-528",
    "name": "Library",
    "slug": "library",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Muted amber editorial print theme, serif-driven typography with forms, interactive widgets.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-529",
    "name": "Knowledge Base",
    "slug": "knowledge-base",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Rich indigo light product theme, sans-driven typography with forms, interactive widgets.",
    "tags": [
      "light",
      "forms",
      "interactive",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-530",
    "name": "Documentation",
    "slug": "documentation",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Light blue flat bordered grid theme, monospace typography with interactive widgets.",
    "tags": [
      "flat",
      "mono",
      "dark",
      "interactive",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-531",
    "name": "Textbook",
    "slug": "textbook",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Vivid amber editorial print theme, monospace typography with interactive widgets.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-532",
    "name": "Learning Platform",
    "slug": "learning-platform",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Near-black purple cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "glass",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-533",
    "name": "Online Course",
    "slug": "online-course",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Light amber dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-534",
    "name": "Study",
    "slug": "study",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Rose dark minimal theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "forms",
      "glass",
      "interactive",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-535",
    "name": "Flashcard",
    "slug": "flashcard",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Vivid blue dark minimal theme, monospace typography with interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "interactive",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-536",
    "name": "Scholarly",
    "slug": "scholarly",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Blue editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glass",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-537",
    "name": "Scientific Publishing",
    "slug": "scientific-publishing",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Vivid magenta light product theme, monospace typography with forms.",
    "tags": [
      "light",
      "mono",
      "forms",
      "education"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-538",
    "name": "Educational Editorial",
    "slug": "educational-editorial",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Deep amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glass",
      "education"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-539",
    "name": "Lecture",
    "slug": "lecture",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Indigo dark minimal theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "forms",
      "interactive",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-540",
    "name": "Reference",
    "slug": "reference",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Rich blue editorial print theme, serif-driven typography with forms.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "forms",
      "glass",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-541",
    "name": "Travel Editorial",
    "slug": "travel-editorial",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Pale amber light product theme, serif-driven typography.",
    "tags": [
      "light",
      "serif",
      "glass",
      "travel"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-542",
    "name": "Travel Journal",
    "slug": "travel-journal",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Muted amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "glass",
      "travel"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-543",
    "name": "Map",
    "slug": "map",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-544",
    "name": "Cartographic",
    "slug": "cartographic",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Vivid green terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-545",
    "name": "Atlas",
    "slug": "atlas",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Vivid blue dark minimal theme, monospace typography with interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "interactive",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-546",
    "name": "Expedition",
    "slug": "expedition",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-547",
    "name": "Adventure",
    "slug": "adventure",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Orange dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-548",
    "name": "Road Trip",
    "slug": "road-trip",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Light amber dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-549",
    "name": "Outdoor",
    "slug": "outdoor",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Light emerald dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-550",
    "name": "National Park",
    "slug": "national-park",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Cyan flat bordered grid theme, monospace typography.",
    "tags": [
      "flat",
      "mono",
      "serif",
      "dark",
      "glass",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-551",
    "name": "Urban Explorer",
    "slug": "urban-explorer",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Light yellow terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-552",
    "name": "Bespoke Concierge",
    "slug": "hospitality",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Muted amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "glass",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-553",
    "name": "Hotel",
    "slug": "hotel",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Vivid amber editorial print theme, serif-driven typography with pricing.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "pricing",
      "glass",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-554",
    "name": "Resort",
    "slug": "resort",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Vivid blue dark minimal theme, monospace typography with pricing.",
    "tags": [
      "dark",
      "mono",
      "serif",
      "pricing",
      "glass",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-555",
    "name": "Airline",
    "slug": "airline",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Light amber dark minimal theme, monospace typography with pricing, interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "pricing",
      "glass",
      "interactive",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-556",
    "name": "Aviation",
    "slug": "aviation",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Vivid amber terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-557",
    "name": "Maritime",
    "slug": "maritime",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-558",
    "name": "Navigation",
    "slug": "navigation",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-559",
    "name": "Geospatial",
    "slug": "geospatial",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Light emerald terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-560",
    "name": "Restaurant",
    "slug": "restaurant",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Muted amber editorial print theme, serif-driven typography with pricing.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "pricing",
      "glass",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-561",
    "name": "Fine Dining",
    "slug": "fine-dining",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-562",
    "name": "Cafe",
    "slug": "cafe",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Near-black amber dark minimal theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "serif",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-563",
    "name": "Bakery",
    "slug": "bakery",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Near-black amber editorial print theme, serif-driven typography with pricing.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "pricing",
      "glass",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-564",
    "name": "Food Magazine",
    "slug": "food-magazine",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Deep orange editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glass",
      "food"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-565",
    "name": "Recipe",
    "slug": "recipe",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Deep amber light product theme, serif-driven typography with interactive widgets.",
    "tags": [
      "light",
      "serif",
      "glass",
      "interactive",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-566",
    "name": "Culinary",
    "slug": "culinary",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Amber dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-567",
    "name": "Gourmet",
    "slug": "gourmet",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Amber editorial print theme, monospace typography with pricing.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "pricing",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-568",
    "name": "Organic Food",
    "slug": "organic-food",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Near-black emerald light product theme, serif-driven typography with pricing.",
    "tags": [
      "light",
      "serif",
      "pricing",
      "glass",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-569",
    "name": "Farm-to-Table",
    "slug": "farm-to-table",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Amber editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "glass",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-570",
    "name": "Heritage Auberge",
    "slug": "hospitality-2",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Violet editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "glass",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-571",
    "name": "Bar / Lounge",
    "slug": "bar-lounge",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Magenta editorial print theme, monospace typography with pricing.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "pricing",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-572",
    "name": "Coffee",
    "slug": "coffee",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "dark",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-573",
    "name": "Wine Editorial",
    "slug": "wine-editorial",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Magenta editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "glass",
      "food"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-574",
    "name": "Luxury Hospitality",
    "slug": "luxury-hospitality",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Soft gray dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "serif",
      "glass",
      "food"
    ],
    "archetype": "Maison & Lookbook Showroom",
    "archetypeFamily": "luxury",
    "status": "implemented"
  },
  {
    "id": "theme-575",
    "name": "Street Food",
    "slug": "street-food",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Light yellow dark minimal theme, monospace typography with pricing.",
    "tags": [
      "dark",
      "mono",
      "pricing",
      "glass",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-576",
    "name": "Indie Web",
    "slug": "indie-web",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Rich orange editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "glass",
      "fashionable"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-577",
    "name": "Web Experimentalist",
    "slug": "web-experimentalist",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Vivid violet terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-578",
    "name": "Digital Art Gallery",
    "slug": "digital-art-gallery",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Light emerald terminal console theme, monospace typography with pricing, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "pricing",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-579",
    "name": "Internet Core",
    "slug": "internet-core",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Vivid cyan terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "fashionable"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-580",
    "name": "Neo-Web",
    "slug": "neo-web",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Cyan terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "gradient"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-581",
    "name": "Creative Coding",
    "slug": "creative-coding",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Light cyan terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-582",
    "name": "Design Studio",
    "slug": "design-studio",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Vivid blue monospace technical theme, monospace typography with pricing, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "serif",
      "light",
      "pricing",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-583",
    "name": "Creative Agency",
    "slug": "creative-agency",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Orange terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "interactive",
      "fashionable"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-584",
    "name": "Studio Portfolio",
    "slug": "portfolio-2",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Indigo monospace technical theme, monospace typography with modal dialogs, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "modal",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-585",
    "name": "Personal Brand",
    "slug": "personal-brand",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Vivid amber flat bordered grid theme, serif-driven typography with pricing, forms, interactive widgets.",
    "tags": [
      "flat",
      "serif",
      "light",
      "pricing",
      "forms",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-586",
    "name": "Creator Economy",
    "slug": "creator-economy",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Rose terminal console theme, monospace typography with pricing, forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "forms",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-587",
    "name": "Music Artist",
    "slug": "music-artist",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Purple terminal console theme, monospace typography with pricing, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-588",
    "name": "Film",
    "slug": "film",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Amber terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-589",
    "name": "Photography",
    "slug": "photography",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Near-black blue terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-590",
    "name": "Digital Museum",
    "slug": "digital-museum",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Light amber terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "forms",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-591",
    "name": "Online Archive",
    "slug": "online-archive",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Cyan terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "fashionable"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-592",
    "name": "HUD",
    "slug": "hud",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Vivid cyan terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-593",
    "name": "Control Panel",
    "slug": "control-panel",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Light emerald terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-594",
    "name": "Dashboard",
    "slug": "dashboard",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Cyan terminal console theme, monospace typography with tabular data, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "data",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-595",
    "name": "Command Center",
    "slug": "command-center",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Light red monospace technical theme, monospace typography with interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-596",
    "name": "Instrument Panel",
    "slug": "instrument-panel",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Light emerald terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-597",
    "name": "Monitoring System",
    "slug": "monitoring-system",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Light emerald terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-598",
    "name": "Ticketing",
    "slug": "ticketing",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Rich purple terminal console theme, monospace typography with pricing, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-599",
    "name": "POS",
    "slug": "pos",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Light emerald monospace technical theme, monospace typography with pricing, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "pricing",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-600",
    "name": "Inventory",
    "slug": "inventory",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Amber terminal console theme, monospace typography with tabular data, forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "data",
      "forms",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-601",
    "name": "Map Interface",
    "slug": "map-interface",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Vivid blue dark minimal theme, monospace typography with interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-602",
    "name": "Timeline Interface",
    "slug": "timeline-interface",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Rich indigo terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-603",
    "name": "Calendar Interface",
    "slug": "calendar-interface",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Indigo terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-604",
    "name": "Spreadsheet",
    "slug": "spreadsheet",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Vivid green monospace technical theme, monospace typography with pricing, tabular data.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "pricing",
      "data",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-605",
    "name": "Kanban",
    "slug": "kanban",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Vivid blue dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-606",
    "name": "File Manager",
    "slug": "file-manager",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Rich blue terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-607",
    "name": "Explorer",
    "slug": "explorer",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Purple terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-608",
    "name": "Messaging",
    "slug": "messaging",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Cyan terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-609",
    "name": "Chat",
    "slug": "chat",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Fuchsia terminal console theme, monospace typography with pricing, forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "forms",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-610",
    "name": "Social Feed",
    "slug": "social-feed",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Cyan terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "interactive",
      "specialized"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-611",
    "name": "Forum",
    "slug": "forum",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Amber terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-612",
    "name": "Wiki",
    "slug": "wiki",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Rich blue monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "serif",
      "light",
      "glass",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-613",
    "name": "Knowledge Graph",
    "slug": "knowledge-graph",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Light cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-614",
    "name": "Node Graph",
    "slug": "node-graph",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Indigo terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-615",
    "name": "Canvas",
    "slug": "canvas",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Rose monospace technical theme, monospace typography with interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "interactive",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-616",
    "name": "Whiteboard",
    "slug": "whiteboard",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Light amber monospace technical theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-617",
    "name": "Diagrammatic",
    "slug": "diagrammatic",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Cyan terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-618",
    "name": "Flowchart",
    "slug": "flowchart",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Light emerald terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "specialized"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-619",
    "name": "Virtual Data Grid",
    "slug": "data-grid-2",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Cyan terminal console theme, monospace typography with pricing, tabular data, forms.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "data",
      "forms"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-620",
    "name": "Command Palette",
    "slug": "command-palette",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Light indigo terminal console theme, monospace typography with forms, modal dialogs, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "modal",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-621",
    "name": "These should exist specifically so the library doesn't become another collection of interchangeable SaaS designs.",
    "slug": "these-should-exist-specifically-so-the-library-doesn-t-become-another-collection-of-interchangeable-saas-designs",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid amber dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-622",
    "name": "Anti-Design",
    "slug": "anti-design",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid magenta dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-623",
    "name": "Anti-UX",
    "slug": "anti-ux",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Deep purple monospace technical theme, monospace typography with pricing, forms, modal dialogs.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "pricing",
      "forms",
      "modal"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-624",
    "name": "Chaotic Brutalism",
    "slug": "chaotic-brutalism",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Near-white dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "extreme"
    ],
    "archetype": "Digital Product Hub",
    "archetypeFamily": "neo-brutalism",
    "status": "implemented"
  },
  {
    "id": "theme-625",
    "name": "Intentional Ugly",
    "slug": "intentional-ugly",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-626",
    "name": "Raw HTML",
    "slug": "raw-html",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Soft gray editorial print theme, serif-driven typography with tabular data, forms, interactive widgets.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "data",
      "forms",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-627",
    "name": "Broken Grid",
    "slug": "broken-grid",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Rose terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-628",
    "name": "Asymmetric",
    "slug": "asymmetric",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Light amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-629",
    "name": "Disorienting",
    "slug": "disorienting",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Light cyan terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-630",
    "name": "Overlapping",
    "slug": "overlapping",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Purple terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-631",
    "name": "Dense Information",
    "slug": "dense-information",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid amber terminal console theme, monospace typography with pricing, tabular data.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "data",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-632",
    "name": "Extreme Typography",
    "slug": "extreme-typography",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-633",
    "name": "Overscaled",
    "slug": "overscaled",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Near-white terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-634",
    "name": "Microscopic",
    "slug": "microscopic",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid blue terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-635",
    "name": "Monumental",
    "slug": "monumental",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Amber terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-636",
    "name": "Deconstructed",
    "slug": "deconstructed",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid magenta monospace technical theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "serif",
      "light",
      "forms",
      "glass"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-637",
    "name": "Spatial Chaos",
    "slug": "spatial-chaos",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Near-black terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-638",
    "name": "Interactive Art",
    "slug": "interactive-art",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid cyan terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-639",
    "name": "Experimental Editorial",
    "slug": "experimental-editorial",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Rich rose editorial print theme, monospace typography with interactive widgets.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "dark",
      "interactive",
      "extreme"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-640",
    "name": "Cinematic",
    "slug": "cinematic",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid blue terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-641",
    "name": "Immersive 3D",
    "slug": "immersive-3d",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Blue terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-642",
    "name": "Web Art",
    "slug": "web-art",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid magenta terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-643",
    "name": "Conceptual",
    "slug": "conceptual",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid blue flat bordered grid theme, sans-driven typography with interactive widgets.",
    "tags": [
      "flat",
      "dark",
      "interactive",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-644",
    "name": "Surreal Interface",
    "slug": "surreal-interface",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid blue dark minimal theme, monospace typography with interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "serif",
      "glass",
      "interactive",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-645",
    "name": "Dreamlike",
    "slug": "dreamlike",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid violet monospace technical theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-646",
    "name": "Psychological",
    "slug": "psychological",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Deep rose terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "forms",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-647",
    "name": "Uncanny",
    "slug": "uncanny",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid magenta terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-648",
    "name": "Absurdist",
    "slug": "absurdist",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid magenta terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-649",
    "name": "Alien",
    "slug": "alien",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Cyan terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-650",
    "name": "Post-Digital",
    "slug": "post-digital",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Light amber terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-651",
    "name": "Anti-Commercial",
    "slug": "anti-commercial",
    "category": "31. EXTREME / EXPERIMENTAL THEMES",
    "categoryNumber": "31",
    "summary": "Vivid cyan monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-652",
    "name": "Design Traditions",
    "slug": "design-traditions",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Near-black amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-653",
    "name": "Wabi-Sabi Refuge",
    "slug": "japanese-minimalism-2",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Charcoal monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "serif",
      "light",
      "glass",
      "japanese"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-654",
    "name": "Japanese Editorial",
    "slug": "japanese-editorial",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Rich rose terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "japanese"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-655",
    "name": "Japanese Industrial",
    "slug": "japanese-industrial",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Blue monospace technical theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "forms",
      "interactive",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-656",
    "name": "Japanese Zen",
    "slug": "japanese-zen",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Charcoal monospace technical theme, monospace typography with interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "serif",
      "light",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-657",
    "name": "Tokyo Neon",
    "slug": "tokyo-neon",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid magenta terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-658",
    "name": "Scandinavian Minimalism",
    "slug": "scandinavian-minimalism",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Near-black light product theme, sans-driven typography.",
    "tags": [
      "light",
      "japanese"
    ],
    "archetype": "Minimalist Platform",
    "archetypeFamily": "minimalism",
    "status": "implemented"
  },
  {
    "id": "theme-659",
    "name": "Nordic Editorial",
    "slug": "nordic-editorial",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Near-black editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "japanese"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-660",
    "name": "Nordic Organic",
    "slug": "nordic-organic",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Cyan monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "serif",
      "light",
      "glass",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-661",
    "name": "Mediterranean",
    "slug": "mediterranean",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "glass",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-662",
    "name": "European Editorial",
    "slug": "european-editorial",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Deep rose terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "japanese"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-663",
    "name": "American Mid-Century",
    "slug": "american-mid-century",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Amber monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-664",
    "name": "Mid-Century Modern",
    "slug": "mid-century-modern",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid amber monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-665",
    "name": "Swiss Modern",
    "slug": "swiss-modern",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid magenta terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "japanese"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-666",
    "name": "British Editorial",
    "slug": "british-editorial",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid blue terminal console theme, monospace typography with pricing.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "pricing",
      "japanese"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-667",
    "name": "French Editorial",
    "slug": "french-editorial",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid magenta monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "serif",
      "light",
      "japanese"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-668",
    "name": "Parisian",
    "slug": "parisian",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid amber monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "serif",
      "light",
      "glass",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-669",
    "name": "Italian Modern",
    "slug": "italian-modern",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Blue monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-670",
    "name": "German Functionalism",
    "slug": "german-functionalism",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid green terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-671",
    "name": "Dutch Modernism",
    "slug": "dutch-modernism",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-672",
    "name": "Brutalist Eastern European",
    "slug": "brutalist-eastern-european",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid magenta monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "japanese"
    ],
    "archetype": "Digital Product Hub",
    "archetypeFamily": "neo-brutalism",
    "status": "implemented"
  },
  {
    "id": "theme-673",
    "name": "California Modern",
    "slug": "california-modern",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-674",
    "name": "New York Editorial",
    "slug": "new-york-editorial",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Vivid magenta terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "japanese"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-675",
    "name": "1920s",
    "slug": "1920s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Amber terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "serif",
      "dark",
      "glass",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-676",
    "name": "1930s",
    "slug": "1930s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Blue monospace technical theme, monospace typography.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-677",
    "name": "1940s",
    "slug": "1940s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid amber monospace technical theme, monospace typography with pricing, interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "serif",
      "light",
      "pricing",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-678",
    "name": "1950s",
    "slug": "1950s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid magenta soft gradient product theme, sans-driven typography with pricing, interactive widgets.",
    "tags": [
      "soft",
      "dark",
      "pricing",
      "gradient",
      "interactive",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-679",
    "name": "1960s",
    "slug": "1960s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid violet monospace technical theme, monospace typography with interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "interactive",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-680",
    "name": "1970s",
    "slug": "1970s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid amber monospace technical theme, monospace typography with interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "interactive",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-681",
    "name": "1980s",
    "slug": "1980s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid magenta terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "gradient",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-682",
    "name": "1990s",
    "slug": "1990s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid cyan terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-683",
    "name": "Aqua Gloss OS",
    "slug": "2000s-2",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid blue terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "gradient"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-684",
    "name": "2010s",
    "slug": "2010s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Muted blue dark minimal theme, sans-driven typography with pricing, forms, interactive widgets.",
    "tags": [
      "dark",
      "pricing",
      "forms",
      "interactive",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-685",
    "name": "2020s",
    "slug": "2020s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Blue terminal console theme, monospace typography with modal dialogs, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "modal",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-686",
    "name": "Retro 50s",
    "slug": "retro-50s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid magenta dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-687",
    "name": "Retro 60s",
    "slug": "retro-60s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid magenta dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-688",
    "name": "Retro 70s",
    "slug": "retro-70s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid amber editorial print theme, serif-driven typography.",
    "tags": [
      "editorial",
      "serif",
      "light",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-689",
    "name": "Retro 80s",
    "slug": "retro-80s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid cyan cinematic dark theme, monospace typography.",
    "tags": [
      "cinematic",
      "mono",
      "dark",
      "glass",
      "gradient",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-690",
    "name": "Retro 90s",
    "slug": "retro-90s",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid magenta dark minimal theme, sans-driven typography.",
    "tags": [
      "dark",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-691",
    "name": "Cyber Y2K",
    "slug": "y2k-2",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid magenta luminous glass theme, monospace typography.",
    "tags": [
      "luminous",
      "mono",
      "dark",
      "glass",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-692",
    "name": "Post-Y2K",
    "slug": "post-y2k",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid magenta terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "gradient",
      "interactive",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-693",
    "name": "Early Web",
    "slug": "early-web",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid blue editorial print theme, monospace typography.",
    "tags": [
      "editorial",
      "mono",
      "serif",
      "light",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-694",
    "name": "Glossy Web 2.0",
    "slug": "web-2-0-2",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Green light product theme, sans-driven typography.",
    "tags": [
      "light",
      "gradient",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-695",
    "name": "Post-Mobile",
    "slug": "post-mobile",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid violet terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "interactive",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-696",
    "name": "AI-Native",
    "slug": "ai-native",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Vivid violet dark minimal theme, monospace typography.",
    "tags": [
      "dark",
      "mono",
      "glass",
      "period"
    ],
    "archetype": "Agentic UI & Living Canvas",
    "archetypeFamily": "agentic",
    "status": "implemented"
  },
  {
    "id": "theme-697",
    "name": "Autonomous Cognitive Canvas",
    "slug": "ai-native-2",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid blue terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "interactive",
      "future"
    ],
    "archetype": "Agentic UI & Living Canvas",
    "archetypeFamily": "agentic",
    "status": "implemented"
  },
  {
    "id": "theme-698",
    "name": "Agentic UI",
    "slug": "agentic-ui",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "future"
    ],
    "archetype": "Agentic UI & Living Canvas",
    "archetypeFamily": "agentic",
    "status": "implemented"
  },
  {
    "id": "theme-699",
    "name": "Generative UI",
    "slug": "generative-ui",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid violet terminal console theme, monospace typography with pricing, forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "pricing",
      "forms",
      "interactive"
    ],
    "archetype": "Agentic UI & Living Canvas",
    "archetypeFamily": "agentic",
    "status": "implemented"
  },
  {
    "id": "theme-700",
    "name": "Ambient Computing",
    "slug": "ambient-computing",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Light amber monospace technical theme, monospace typography with interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "interactive",
      "future"
    ],
    "archetype": "Agentic UI & Living Canvas",
    "archetypeFamily": "agentic",
    "status": "implemented"
  },
  {
    "id": "theme-701",
    "name": "Spatial Computing",
    "slug": "spatial-computing",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid green terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "glass",
      "interactive"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-702",
    "name": "Mixed Reality",
    "slug": "mixed-reality",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid violet dark minimal theme, sans-driven typography with interactive widgets.",
    "tags": [
      "dark",
      "glass",
      "interactive",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-703",
    "name": "Voice-First",
    "slug": "voice-first",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid blue terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "interactive",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-704",
    "name": "Conversation-First",
    "slug": "conversation-first",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Blue terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-705",
    "name": "Agent Console",
    "slug": "agent-console",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Muted cyan terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "future"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-706",
    "name": "Human-AI Hybrid",
    "slug": "human-ai-hybrid",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid violet terminal console theme, monospace typography with forms.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-707",
    "name": "Machine Interface",
    "slug": "machine-interface",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid amber monospace technical theme, monospace typography with interactive widgets.",
    "tags": [
      "monospace",
      "mono",
      "light",
      "interactive",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-708",
    "name": "Autonomous System",
    "slug": "autonomous-system",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Muted cyan terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "future"
    ],
    "archetype": "Agentic UI & Living Canvas",
    "archetypeFamily": "agentic",
    "status": "implemented"
  },
  {
    "id": "theme-709",
    "name": "Robotic",
    "slug": "robotic",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Blue terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-710",
    "name": "Post-Screen",
    "slug": "post-screen",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid magenta dark minimal theme, monospace typography with interactive widgets.",
    "tags": [
      "dark",
      "mono",
      "interactive",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-711",
    "name": "Invisible UI",
    "slug": "invisible-ui",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-712",
    "name": "Contextual UI",
    "slug": "contextual-ui",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid cyan terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "glass",
      "interactive",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-713",
    "name": "Adaptive UI",
    "slug": "adaptive-ui",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid violet terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-714",
    "name": "Dynamic UI",
    "slug": "dynamic-ui",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid blue terminal console theme, monospace typography.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-715",
    "name": "Living Interface",
    "slug": "living-interface",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid cyan terminal console theme, monospace typography with interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "interactive",
      "future"
    ],
    "archetype": "Agentic UI & Living Canvas",
    "archetypeFamily": "agentic",
    "status": "implemented"
  },
  {
    "id": "theme-716",
    "name": "Generative Design System",
    "slug": "generative-design-system",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "Vivid violet terminal console theme, monospace typography with forms, interactive widgets.",
    "tags": [
      "terminal",
      "mono",
      "dark",
      "forms",
      "interactive",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  }
];
