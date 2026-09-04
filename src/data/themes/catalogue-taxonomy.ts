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
    "summary": "reduction, whitespace, restraint, few visual distractions.",
    "tags": [
      "minimalism",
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
    "summary": "abundance, visual density, layered elements, expressive composition.",
    "tags": [
      "maximalism",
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
    "summary": "translucent surfaces, blur, layered depth.",
    "tags": [
      "glassmorphism",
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
    "summary": "soft extruded surfaces, subtle highlights and shadows.",
    "tags": [
      "neumorphism",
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
    "summary": "interfaces resembling physical objects.",
    "tags": [
      "skeuomorphism",
      "foundational"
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
    "summary": "simple shapes, solid surfaces, minimal depth.",
    "tags": [
      "flat",
      "design",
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
    "summary": "elevation, surfaces, systematic components.",
    "tags": [
      "material",
      "design",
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
    "summary": "light, depth, translucency and responsive motion.",
    "tags": [
      "fluent",
      "design",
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
    "summary": "soft, inflated, clay-like components.",
    "tags": [
      "claymorphism",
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
    "summary": "atmospheric gradients and luminous color fields.",
    "tags": [
      "aurora",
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
    "summary": "gentle surfaces, restrained contrast and rounded geometry.",
    "tags": [
      "soft",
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
    "summary": "sharp edges, strong contrast, rigid geometry.",
    "tags": [
      "hard",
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
    "summary": "raw structure, awkward scale, exposed hierarchy.",
    "tags": [
      "brutalism",
      "foundational"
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
    "summary": "brutalist structure with more polished usability.",
    "tags": [
      "neo-brutalism",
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
    "summary": "physical metaphors interpreted through modern UI.",
    "tags": [
      "new",
      "skeuomorphism",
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
    "summary": "natural shapes, fluid contours and non-rigid composition.",
    "tags": [
      "organic",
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
    "summary": "deliberate mathematical forms and rigid alignment.",
    "tags": [
      "geometric",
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
    "summary": "visual language based on nonliteral forms.",
    "tags": [
      "abstract",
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
    "summary": "unconventional interaction and composition.",
    "tags": [
      "experimental",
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
    "summary": "publication-inspired typography and layout.",
    "tags": [
      "editorial",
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
    "summary": "Modern Dark visual language and design system.",
    "tags": [
      "modern",
      "dark",
      "modern-digital-aesthetics"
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
    "summary": "Modern Light visual language and design system.",
    "tags": [
      "modern",
      "light",
      "modern-digital-aesthetics"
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
    "summary": "Modern Monochrome visual language and design system.",
    "tags": [
      "modern",
      "monochrome",
      "modern-digital-aesthetics"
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
    "summary": "Modern Gradient visual language and design system.",
    "tags": [
      "modern",
      "gradient",
      "modern-digital-aesthetics"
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
    "summary": "Digital Luxury visual language and design system.",
    "tags": [
      "digital",
      "luxury",
      "modern-digital-aesthetics"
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
    "summary": "Contemporary Minimal visual language and design system.",
    "tags": [
      "contemporary",
      "minimal",
      "modern-digital-aesthetics"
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
    "summary": "Premium SaaS visual language and design system.",
    "tags": [
      "premium",
      "saas",
      "modern-digital-aesthetics"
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
    "summary": "Clean Tech visual language and design system.",
    "tags": [
      "clean",
      "tech",
      "modern-digital-aesthetics"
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
    "summary": "High-Tech Minimal visual language and design system.",
    "tags": [
      "high-tech",
      "minimal",
      "modern-digital-aesthetics"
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
    "summary": "Futuristic Minimal visual language and design system.",
    "tags": [
      "futuristic",
      "minimal",
      "modern-digital-aesthetics"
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
    "summary": "Digital Brutalism visual language and design system.",
    "tags": [
      "digital",
      "brutalism",
      "modern-digital-aesthetics"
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
    "summary": "Cyber Minimal visual language and design system.",
    "tags": [
      "cyber",
      "minimal",
      "modern-digital-aesthetics"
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
    "summary": "Modern Industrial visual language and design system.",
    "tags": [
      "modern",
      "industrial",
      "modern-digital-aesthetics"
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
    "summary": "Modern Editorial visual language and design system.",
    "tags": [
      "modern",
      "editorial",
      "modern-digital-aesthetics"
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
    "summary": "Modern Corporate visual language and design system.",
    "tags": [
      "modern",
      "corporate",
      "modern-digital-aesthetics"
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
    "summary": "Modern Luxury visual language and design system.",
    "tags": [
      "modern",
      "luxury",
      "modern-digital-aesthetics"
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
    "summary": "Modern Organic visual language and design system.",
    "tags": [
      "modern",
      "organic",
      "modern-digital-aesthetics"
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
    "summary": "Modern Geometric visual language and design system.",
    "tags": [
      "modern",
      "geometric",
      "modern-digital-aesthetics"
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
    "summary": "Modern Experimental visual language and design system.",
    "tags": [
      "modern",
      "experimental",
      "modern-digital-aesthetics"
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
    "summary": "Modern Art Direction visual language and design system.",
    "tags": [
      "modern",
      "art",
      "direction",
      "modern-digital-aesthetics"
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
    "summary": "Swiss International visual language and design system.",
    "tags": [
      "swiss",
      "international",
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
    "summary": "Swiss Minimalism visual language and design system.",
    "tags": [
      "swiss",
      "minimalism",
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
    "summary": "International Typographic Style visual language and design system.",
    "tags": [
      "international",
      "typographic",
      "style"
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
    "summary": "Editorial Magazine visual language and design system.",
    "tags": [
      "editorial",
      "magazine",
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
    "summary": "Newspaper visual language and design system.",
    "tags": [
      "newspaper",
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
    "summary": "Newspaper Modern visual language and design system.",
    "tags": [
      "newspaper",
      "modern",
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
    "summary": "Fashion Editorial visual language and design system.",
    "tags": [
      "fashion",
      "editorial",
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
    "summary": "Luxury Editorial visual language and design system.",
    "tags": [
      "luxury",
      "editorial",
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
    "summary": "Art Direction visual language and design system.",
    "tags": [
      "art",
      "direction",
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
    "summary": "Typography-First visual language and design system.",
    "tags": [
      "typography-first",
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
    "summary": "Type Specimen visual language and design system.",
    "tags": [
      "type",
      "specimen",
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
    "summary": "Brutalist Typography visual language and design system.",
    "tags": [
      "brutalist",
      "typography",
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
    "summary": "Expressive Typography visual language and design system.",
    "tags": [
      "expressive",
      "typography",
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
    "summary": "Oversized Typography visual language and design system.",
    "tags": [
      "oversized",
      "typography",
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
    "summary": "Kinetic Typography visual language and design system.",
    "tags": [
      "kinetic",
      "typography",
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
    "summary": "Serif Editorial visual language and design system.",
    "tags": [
      "serif",
      "editorial",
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
    "summary": "Sans Editorial visual language and design system.",
    "tags": [
      "sans",
      "editorial",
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
    "summary": "Neo-Editorial visual language and design system.",
    "tags": [
      "neo-editorial",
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
    "summary": "Contemporary Publishing visual language and design system.",
    "tags": [
      "contemporary",
      "publishing",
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
    "summary": "Bookish visual language and design system.",
    "tags": [
      "bookish",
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
    "summary": "Literary visual language and design system.",
    "tags": [
      "literary",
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
    "summary": "Academic visual language and design system.",
    "tags": [
      "academic",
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
    "summary": "Institutional Editorial visual language and design system.",
    "tags": [
      "institutional",
      "editorial",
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
    "summary": "Catalog visual language and design system.",
    "tags": [
      "catalog",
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
    "summary": "Archive visual language and design system.",
    "tags": [
      "archive",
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
    "summary": "Independent Magazine visual language and design system.",
    "tags": [
      "independent",
      "magazine",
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
    "summary": "Zine visual language and design system.",
    "tags": [
      "zine",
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
    "summary": "Art Journal visual language and design system.",
    "tags": [
      "art",
      "journal",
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
    "summary": "Newspaper Column visual language and design system.",
    "tags": [
      "newspaper",
      "column",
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
    "summary": "Poster Typography visual language and design system.",
    "tags": [
      "poster",
      "typography",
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
    "summary": "Luxury visual language and design system.",
    "tags": [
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
    "summary": "Quiet Luxury visual language and design system.",
    "tags": [
      "quiet",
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
    "summary": "Old Money visual language and design system.",
    "tags": [
      "old",
      "money",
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
    "summary": "New Money visual language and design system.",
    "tags": [
      "new",
      "money",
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
    "summary": "High Fashion visual language and design system.",
    "tags": [
      "high",
      "fashion",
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
    "summary": "Haute Couture visual language and design system.",
    "tags": [
      "haute",
      "couture",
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
    "summary": "Jewelry Luxury visual language and design system.",
    "tags": [
      "jewelry",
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
    "summary": "Automotive Luxury visual language and design system.",
    "tags": [
      "automotive",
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
    "summary": "Hospitality Luxury visual language and design system.",
    "tags": [
      "hospitality",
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
    "summary": "Private Club visual language and design system.",
    "tags": [
      "private",
      "club",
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
    "summary": "Executive visual language and design system.",
    "tags": [
      "executive",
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
    "summary": "Prestige visual language and design system.",
    "tags": [
      "prestige",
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
    "summary": "Minimal Luxury visual language and design system.",
    "tags": [
      "minimal",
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
    "summary": "Dark Luxury visual language and design system.",
    "tags": [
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
    "summary": "Monochrome Luxury visual language and design system.",
    "tags": [
      "monochrome",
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
    "summary": "Gold Luxury visual language and design system.",
    "tags": [
      "gold",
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
    "summary": "Black Label visual language and design system.",
    "tags": [
      "black",
      "label",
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
    "summary": "Boutique visual language and design system.",
    "tags": [
      "boutique",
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
    "summary": "Cosmetics Luxury visual language and design system.",
    "tags": [
      "cosmetics",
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
    "summary": "Architectural Luxury visual language and design system.",
    "tags": [
      "architectural",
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
    "summary": "Industrial visual language and design system.",
    "tags": [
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
    "summary": "Industrial Brutalism visual language and design system.",
    "tags": [
      "industrial",
      "brutalism"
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
    "summary": "Utilitarian visual language and design system.",
    "tags": [
      "utilitarian",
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
    "summary": "Functionalist visual language and design system.",
    "tags": [
      "functionalist",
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
    "summary": "Engineering visual language and design system.",
    "tags": [
      "engineering",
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
    "summary": "Technical visual language and design system.",
    "tags": [
      "technical",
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
    "summary": "Workshop visual language and design system.",
    "tags": [
      "workshop",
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
    "summary": "Factory visual language and design system.",
    "tags": [
      "factory",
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
    "summary": "Machinery visual language and design system.",
    "tags": [
      "machinery",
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
    "summary": "Construction visual language and design system.",
    "tags": [
      "construction",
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
    "summary": "Blueprint visual language and design system.",
    "tags": [
      "blueprint",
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
    "summary": "Infrastructure visual language and design system.",
    "tags": [
      "infrastructure",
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
    "summary": "Utility Console visual language and design system.",
    "tags": [
      "utility",
      "console",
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
    "summary": "Operator Interface visual language and design system.",
    "tags": [
      "operator",
      "interface",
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
    "summary": "Control Room visual language and design system.",
    "tags": [
      "control",
      "room",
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
    "summary": "Military Utility visual language and design system.",
    "tags": [
      "military",
      "utility",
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
    "summary": "Field Equipment visual language and design system.",
    "tags": [
      "field",
      "equipment",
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
    "summary": "Aviation Instrument visual language and design system.",
    "tags": [
      "aviation",
      "instrument",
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
    "summary": "Mechanical visual language and design system.",
    "tags": [
      "mechanical",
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
    "summary": "Industrial Dashboard visual language and design system.",
    "tags": [
      "industrial",
      "dashboard"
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
    "summary": "Terminal visual language and design system.",
    "tags": [
      "terminal"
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
    "summary": "Retro Terminal visual language and design system.",
    "tags": [
      "retro",
      "terminal"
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
    "summary": "Hacker Terminal visual language and design system.",
    "tags": [
      "hacker",
      "terminal"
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
    "summary": "Unix visual language and design system.",
    "tags": [
      "unix",
      "terminal"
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
    "summary": "Command Line visual language and design system.",
    "tags": [
      "command",
      "line",
      "terminal"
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
    "summary": "Developer Console visual language and design system.",
    "tags": [
      "developer",
      "console",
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
    "summary": "Cybersecurity visual language and design system.",
    "tags": [
      "cybersecurity",
      "terminal"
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
    "summary": "Cyberpunk visual language and design system.",
    "tags": [
      "cyberpunk",
      "terminal"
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
    "summary": "Cyber-Noir visual language and design system.",
    "tags": [
      "cyber-noir",
      "terminal"
    ],
    "archetype": "Developer Tool & Console",
    "archetypeFamily": "terminal",
    "status": "implemented"
  },
  {
    "id": "theme-120",
    "name": "Cyber Minimal",
    "slug": "cyber-minimal-2",
    "category": "06. TERMINAL / COMPUTING / CYBER THEMES",
    "categoryNumber": "06",
    "summary": "Cyber Minimal visual language and design system.",
    "tags": [
      "cyber",
      "minimal",
      "terminal"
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
    "summary": "Matrix visual language and design system.",
    "tags": [
      "matrix",
      "terminal"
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
    "summary": "Digital Grid visual language and design system.",
    "tags": [
      "digital",
      "grid",
      "terminal"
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
    "summary": "Data Grid visual language and design system.",
    "tags": [
      "data",
      "grid",
      "terminal"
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
    "summary": "Network Operations visual language and design system.",
    "tags": [
      "network",
      "operations",
      "terminal"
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
    "summary": "SOC Interface visual language and design system.",
    "tags": [
      "soc",
      "interface",
      "terminal"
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
    "summary": "Threat Intelligence visual language and design system.",
    "tags": [
      "threat",
      "intelligence",
      "terminal"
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
    "summary": "Mission Control visual language and design system.",
    "tags": [
      "mission",
      "control",
      "terminal"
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
    "summary": "Mainframe visual language and design system.",
    "tags": [
      "mainframe",
      "terminal"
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
    "summary": "CRT visual language and design system.",
    "tags": [
      "crt",
      "terminal"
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
    "summary": "Monospace visual language and design system.",
    "tags": [
      "monospace",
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
    "summary": "Code Editor visual language and design system.",
    "tags": [
      "code",
      "editor",
      "terminal"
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
    "summary": "Developer Tooling visual language and design system.",
    "tags": [
      "developer",
      "tooling",
      "terminal"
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
    "summary": "System Diagnostics visual language and design system.",
    "tags": [
      "system",
      "diagnostics",
      "terminal"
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
    "summary": "Dark Command Center visual language and design system.",
    "tags": [
      "dark",
      "command",
      "center",
      "terminal"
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
    "summary": "Futuristic visual language and design system.",
    "tags": [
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
    "summary": "Sci-Fi visual language and design system.",
    "tags": [
      "sci-fi",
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
    "summary": "Hard Sci-Fi visual language and design system.",
    "tags": [
      "hard",
      "sci-fi",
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
    "summary": "Spacecraft visual language and design system.",
    "tags": [
      "spacecraft",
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
    "summary": "Space Station visual language and design system.",
    "tags": [
      "space",
      "station",
      "futuristic"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-140",
    "name": "Mission Control",
    "slug": "mission-control-2",
    "category": "07. FUTURISTIC / SCI-FI",
    "categoryNumber": "07",
    "summary": "Mission Control visual language and design system.",
    "tags": [
      "mission",
      "control",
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
    "summary": "Starship visual language and design system.",
    "tags": [
      "starship",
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
    "summary": "Orbital visual language and design system.",
    "tags": [
      "orbital",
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
    "summary": "Solarpunk visual language and design system.",
    "tags": [
      "solarpunk",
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
    "summary": "Post-Human visual language and design system.",
    "tags": [
      "post-human",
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
    "summary": "Transhumanist visual language and design system.",
    "tags": [
      "transhumanist",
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
    "summary": "Synthetic visual language and design system.",
    "tags": [
      "synthetic",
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
    "summary": "Quantum visual language and design system.",
    "tags": [
      "quantum",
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
    "summary": "Neural Interface visual language and design system.",
    "tags": [
      "neural",
      "interface",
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
    "summary": "AI Interface visual language and design system.",
    "tags": [
      "interface",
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
    "summary": "Holographic visual language and design system.",
    "tags": [
      "holographic",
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
    "summary": "Volumetric visual language and design system.",
    "tags": [
      "volumetric",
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
    "summary": "Immersive visual language and design system.",
    "tags": [
      "immersive",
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
    "summary": "Sci-Fi HUD visual language and design system.",
    "tags": [
      "sci-fi",
      "hud",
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
    "summary": "Deep Space visual language and design system.",
    "tags": [
      "deep",
      "space",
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
    "summary": "Retro-Futurism visual language and design system.",
    "tags": [
      "retro-futurism",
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
    "summary": "Future Industrial visual language and design system.",
    "tags": [
      "future",
      "industrial",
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
    "summary": "Future Luxury visual language and design system.",
    "tags": [
      "future",
      "luxury",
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
    "summary": "Future Minimalism visual language and design system.",
    "tags": [
      "future",
      "minimalism",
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
    "summary": "Retro visual language and design system.",
    "tags": [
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
    "summary": "Vintage visual language and design system.",
    "tags": [
      "vintage",
      "retro"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-161",
    "name": "Retro-Futurism",
    "slug": "retro-futurism-2",
    "category": "08. RETRO / HISTORICAL",
    "categoryNumber": "08",
    "summary": "Retro-Futurism visual language and design system.",
    "tags": [
      "retro-futurism",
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
    "summary": "Y2K visual language and design system.",
    "tags": [
      "y2k",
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
    "summary": "Frutiger Aero visual language and design system.",
    "tags": [
      "frutiger",
      "aero",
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
    "summary": "Frutiger Metro visual language and design system.",
    "tags": [
      "frutiger",
      "metro",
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
    "summary": "Web 1.0 visual language and design system.",
    "tags": [
      "web",
      "1-0",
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
    "summary": "Web 2.0 visual language and design system.",
    "tags": [
      "web",
      "2-0",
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
    "summary": "Old Internet visual language and design system.",
    "tags": [
      "old",
      "internet",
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
    "summary": "Windows Classic visual language and design system.",
    "tags": [
      "windows",
      "classic",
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
    "summary": "Mac OS Classic visual language and design system.",
    "tags": [
      "mac",
      "classic",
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
    "summary": "90s Web visual language and design system.",
    "tags": [
      "90s",
      "web",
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
    "summary": "2000s Web visual language and design system.",
    "tags": [
      "2000s",
      "web",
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
    "summary": "Arcade visual language and design system.",
    "tags": [
      "arcade",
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
    "summary": "CRT Retro visual language and design system.",
    "tags": [
      "crt",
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
    "summary": "Pixel UI visual language and design system.",
    "tags": [
      "pixel",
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
    "summary": "8-Bit visual language and design system.",
    "tags": [
      "8-bit",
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
    "summary": "16-Bit visual language and design system.",
    "tags": [
      "16-bit",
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
    "summary": "16-Bit RPG visual language and design system.",
    "tags": [
      "16-bit",
      "rpg",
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
    "summary": "DOS visual language and design system.",
    "tags": [
      "dos",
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
    "summary": "VHS visual language and design system.",
    "tags": [
      "vhs",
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
    "summary": "Cassette visual language and design system.",
    "tags": [
      "cassette",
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
    "summary": "Analog Digital visual language and design system.",
    "tags": [
      "analog",
      "digital",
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
    "summary": "Retro Console visual language and design system.",
    "tags": [
      "retro",
      "console"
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
    "summary": "Retro Computing visual language and design system.",
    "tags": [
      "retro",
      "computing"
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
    "summary": "70s visual language and design system.",
    "tags": [
      "70s",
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
    "summary": "80s visual language and design system.",
    "tags": [
      "80s",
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
    "summary": "90s visual language and design system.",
    "tags": [
      "90s",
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
    "summary": "2000s visual language and design system.",
    "tags": [
      "2000s",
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
    "summary": "Early Digital visual language and design system.",
    "tags": [
      "early",
      "digital",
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
    "summary": "Pop Art visual language and design system.",
    "tags": [
      "pop",
      "art"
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
    "summary": "Neo Pop visual language and design system.",
    "tags": [
      "neo",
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
    "summary": "Memphis visual language and design system.",
    "tags": [
      "memphis",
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
    "summary": "Postmodern visual language and design system.",
    "tags": [
      "postmodern",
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
    "summary": "Deconstructivist visual language and design system.",
    "tags": [
      "deconstructivist",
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
    "summary": "Collage visual language and design system.",
    "tags": [
      "collage",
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
    "summary": "Scrapbook visual language and design system.",
    "tags": [
      "scrapbook",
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
    "summary": "Sticker Bomb visual language and design system.",
    "tags": [
      "sticker",
      "bomb",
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
    "summary": "Graffiti visual language and design system.",
    "tags": [
      "graffiti",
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
    "summary": "Street Art visual language and design system.",
    "tags": [
      "street",
      "art",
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
    "summary": "Comic Book visual language and design system.",
    "tags": [
      "comic",
      "book",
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
    "summary": "Graphic Novel visual language and design system.",
    "tags": [
      "graphic",
      "novel",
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
    "summary": "Magazine Pop visual language and design system.",
    "tags": [
      "magazine",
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
    "summary": "Playful visual language and design system.",
    "tags": [
      "playful",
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
    "summary": "Whimsical visual language and design system.",
    "tags": [
      "whimsical",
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
    "summary": "Quirky visual language and design system.",
    "tags": [
      "quirky",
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
    "summary": "Kitsch visual language and design system.",
    "tags": [
      "kitsch",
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
    "summary": "Camp visual language and design system.",
    "tags": [
      "camp",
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
    "summary": "Eclectic visual language and design system.",
    "tags": [
      "eclectic",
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
    "summary": "Chaotic visual language and design system.",
    "tags": [
      "chaotic",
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
    "summary": "Eclectic Maximalism visual language and design system.",
    "tags": [
      "eclectic",
      "maximalism",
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
    "summary": "Expressionist visual language and design system.",
    "tags": [
      "expressionist",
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
    "summary": "Organic visual language and design system.",
    "tags": [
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
    "summary": "Biophilic visual language and design system.",
    "tags": [
      "biophilic",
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
    "summary": "Nature-Inspired visual language and design system.",
    "tags": [
      "nature-inspired",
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
    "summary": "Earthy visual language and design system.",
    "tags": [
      "earthy",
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
    "summary": "Earth Tones visual language and design system.",
    "tags": [
      "earth",
      "tones",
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
    "summary": "Botanical visual language and design system.",
    "tags": [
      "botanical",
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
    "summary": "Floral visual language and design system.",
    "tags": [
      "floral",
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
    "summary": "Forest visual language and design system.",
    "tags": [
      "forest",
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
    "summary": "Desert visual language and design system.",
    "tags": [
      "desert",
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
    "summary": "Oceanic visual language and design system.",
    "tags": [
      "oceanic",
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
    "summary": "Coastal visual language and design system.",
    "tags": [
      "coastal",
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
    "summary": "Tropical visual language and design system.",
    "tags": [
      "tropical",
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
    "summary": "Mountain visual language and design system.",
    "tags": [
      "mountain",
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
    "summary": "Zen visual language and design system.",
    "tags": [
      "zen",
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
    "summary": "Meditative visual language and design system.",
    "tags": [
      "meditative",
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
    "summary": "Wellness visual language and design system.",
    "tags": [
      "wellness",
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
    "summary": "Spa visual language and design system.",
    "tags": [
      "spa",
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
    "summary": "Natural Luxury visual language and design system.",
    "tags": [
      "natural",
      "luxury",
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
    "summary": "Organic Minimalism visual language and design system.",
    "tags": [
      "organic",
      "minimalism"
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
    "summary": "Soft Organic visual language and design system.",
    "tags": [
      "soft",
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
    "summary": "Handcrafted visual language and design system.",
    "tags": [
      "handcrafted",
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
    "summary": "Artisanal visual language and design system.",
    "tags": [
      "artisanal",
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
    "summary": "Architectural visual language and design system.",
    "tags": [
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
    "summary": "Modernist Architecture visual language and design system.",
    "tags": [
      "modernist",
      "architecture",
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
    "summary": "Bauhaus visual language and design system.",
    "tags": [
      "bauhaus",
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
    "summary": "International Style visual language and design system.",
    "tags": [
      "international",
      "style",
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
    "summary": "Brutalist Architecture visual language and design system.",
    "tags": [
      "brutalist",
      "architecture",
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
    "summary": "Postmodern Architecture visual language and design system.",
    "tags": [
      "postmodern",
      "architecture",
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
    "summary": "Minimal Architecture visual language and design system.",
    "tags": [
      "minimal",
      "architecture",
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
    "summary": "Japanese Minimalism visual language and design system.",
    "tags": [
      "japanese",
      "minimalism",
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
    "summary": "Scandinavian visual language and design system.",
    "tags": [
      "scandinavian",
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
    "summary": "Industrial Architecture visual language and design system.",
    "tags": [
      "industrial",
      "architecture",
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
    "summary": "Parametric visual language and design system.",
    "tags": [
      "parametric",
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
    "summary": "Modular Architecture visual language and design system.",
    "tags": [
      "modular",
      "architecture",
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
    "summary": "Grid Architecture visual language and design system.",
    "tags": [
      "grid",
      "architecture",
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
    "summary": "Structural visual language and design system.",
    "tags": [
      "structural",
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
    "summary": "Spatial visual language and design system.",
    "tags": [
      "spatial",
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
    "summary": "Gallery visual language and design system.",
    "tags": [
      "gallery",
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
    "summary": "Museum visual language and design system.",
    "tags": [
      "museum",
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
    "summary": "Exhibition visual language and design system.",
    "tags": [
      "exhibition",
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
    "summary": "Interior Design visual language and design system.",
    "tags": [
      "interior",
      "design",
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
    "summary": "Urban Planning visual language and design system.",
    "tags": [
      "urban",
      "planning",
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
    "summary": "Blueprint Architecture visual language and design system.",
    "tags": [
      "blueprint",
      "architecture",
      "architectural"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-254",
    "name": "Bauhaus",
    "slug": "bauhaus-2",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Bauhaus visual language and design system.",
    "tags": [
      "bauhaus",
      "design-movements"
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
    "summary": "De Stijl visual language and design system.",
    "tags": [
      "stijl",
      "design-movements"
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
    "summary": "Constructivism visual language and design system.",
    "tags": [
      "constructivism",
      "design-movements"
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
    "summary": "Dada visual language and design system.",
    "tags": [
      "dada",
      "design-movements"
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
    "summary": "Futurism visual language and design system.",
    "tags": [
      "futurism",
      "design-movements"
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
    "summary": "Surrealism visual language and design system.",
    "tags": [
      "surrealism",
      "design-movements"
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
    "summary": "Art Deco visual language and design system.",
    "tags": [
      "art",
      "deco",
      "design-movements"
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
    "summary": "Art Nouveau visual language and design system.",
    "tags": [
      "art",
      "nouveau",
      "design-movements"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented",
    "familyId": "art-nouveau"
  },
  {
    "id": "theme-262",
    "name": "International Typographic Style",
    "slug": "international-typographic-style-2",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "International Typographic Style visual language and design system.",
    "tags": [
      "international",
      "typographic",
      "style",
      "design-movements"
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
    "summary": "Swiss Style visual language and design system.",
    "tags": [
      "swiss",
      "style",
      "design-movements"
    ],
    "archetype": "Design Studio & Cultural Archive",
    "archetypeFamily": "swiss",
    "status": "implemented"
  },
  {
    "id": "theme-264",
    "name": "Memphis",
    "slug": "memphis-2",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Memphis visual language and design system.",
    "tags": [
      "memphis",
      "design-movements"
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
    "summary": "Postmodernism visual language and design system.",
    "tags": [
      "postmodernism",
      "design-movements"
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
    "summary": "Modernism visual language and design system.",
    "tags": [
      "modernism",
      "design-movements"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-267",
    "name": "Minimalism",
    "slug": "minimalism-2",
    "category": "12. DESIGN MOVEMENTS",
    "categoryNumber": "12",
    "summary": "Minimalism visual language and design system.",
    "tags": [
      "minimalism",
      "design-movements"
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
    "summary": "Expressionism visual language and design system.",
    "tags": [
      "expressionism",
      "design-movements"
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
    "summary": "Constructivist visual language and design system.",
    "tags": [
      "constructivist",
      "design-movements"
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
    "summary": "Avant-Garde visual language and design system.",
    "tags": [
      "avant-garde",
      "design-movements"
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
    "summary": "Neo-Modernism visual language and design system.",
    "tags": [
      "neo-modernism",
      "design-movements"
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
    "summary": "New Wave visual language and design system.",
    "tags": [
      "new",
      "wave",
      "design-movements"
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
    "summary": "Punk Design visual language and design system.",
    "tags": [
      "punk",
      "design",
      "design-movements"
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
    "summary": "Grunge Design visual language and design system.",
    "tags": [
      "grunge",
      "design",
      "design-movements"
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
    "summary": "Fashion visual language and design system.",
    "tags": [
      "fashion",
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
    "summary": "Runway visual language and design system.",
    "tags": [
      "runway",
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
    "summary": "Editorial Fashion visual language and design system.",
    "tags": [
      "editorial",
      "fashion",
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
    "summary": "Beauty visual language and design system.",
    "tags": [
      "beauty",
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
    "summary": "Cosmetics visual language and design system.",
    "tags": [
      "cosmetics",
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
    "summary": "Perfume visual language and design system.",
    "tags": [
      "perfume",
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
    "summary": "Luxury Beauty visual language and design system.",
    "tags": [
      "luxury",
      "beauty",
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
    "summary": "Minimal Beauty visual language and design system.",
    "tags": [
      "minimal",
      "beauty",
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
    "summary": "Clinical Beauty visual language and design system.",
    "tags": [
      "clinical",
      "beauty",
      "glamor"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-284",
    "name": "High Fashion",
    "slug": "high-fashion-2",
    "category": "13. GLAMOR / FASHION / BEAUTY",
    "categoryNumber": "13",
    "summary": "High Fashion visual language and design system.",
    "tags": [
      "high",
      "fashion",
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
    "summary": "Streetwear visual language and design system.",
    "tags": [
      "streetwear",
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
    "summary": "Athleisure visual language and design system.",
    "tags": [
      "athleisure",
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
    "summary": "Avant-Garde Fashion visual language and design system.",
    "tags": [
      "avant-garde",
      "fashion",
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
    "summary": "Monochrome Fashion visual language and design system.",
    "tags": [
      "monochrome",
      "fashion",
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
    "summary": "Soft Fashion visual language and design system.",
    "tags": [
      "soft",
      "fashion",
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
    "summary": "Dark Fashion visual language and design system.",
    "tags": [
      "dark",
      "fashion",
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
    "summary": "Gaming visual language and design system.",
    "tags": [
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
    "summary": "Esports visual language and design system.",
    "tags": [
      "esports",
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
    "summary": "RPG visual language and design system.",
    "tags": [
      "rpg",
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
    "summary": "Fantasy RPG visual language and design system.",
    "tags": [
      "fantasy",
      "rpg",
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
    "summary": "Sci-Fi RPG visual language and design system.",
    "tags": [
      "sci-fi",
      "rpg",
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
    "summary": "MMO visual language and design system.",
    "tags": [
      "mmo",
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
    "summary": "Strategy visual language and design system.",
    "tags": [
      "strategy",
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
    "summary": "Tactical visual language and design system.",
    "tags": [
      "tactical",
      "gaming"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-299",
    "name": "Arcade",
    "slug": "arcade-2",
    "category": "14. GAMING",
    "categoryNumber": "14",
    "summary": "Arcade visual language and design system.",
    "tags": [
      "arcade",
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
    "summary": "Dungeon visual language and design system.",
    "tags": [
      "dungeon",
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
    "summary": "Inventory UI visual language and design system.",
    "tags": [
      "inventory",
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
    "summary": "Quest UI visual language and design system.",
    "tags": [
      "quest",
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
    "summary": "Character Sheet visual language and design system.",
    "tags": [
      "character",
      "sheet",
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
    "summary": "Game HUD visual language and design system.",
    "tags": [
      "game",
      "hud",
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
    "summary": "Achievement visual language and design system.",
    "tags": [
      "achievement",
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
    "summary": "Loot / Collectible visual language and design system.",
    "tags": [
      "loot",
      "collectible",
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
    "summary": "Fantasy visual language and design system.",
    "tags": [
      "fantasy",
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
    "summary": "Dark Fantasy visual language and design system.",
    "tags": [
      "dark",
      "fantasy",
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
    "summary": "High Fantasy visual language and design system.",
    "tags": [
      "high",
      "fantasy",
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
    "summary": "Post-Apocalyptic visual language and design system.",
    "tags": [
      "post-apocalyptic",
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
    "summary": "Horror Game visual language and design system.",
    "tags": [
      "horror",
      "game",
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
    "summary": "Survival visual language and design system.",
    "tags": [
      "survival",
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
    "summary": "Steampunk visual language and design system.",
    "tags": [
      "steampunk",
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
    "summary": "Dieselpunk visual language and design system.",
    "tags": [
      "dieselpunk",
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
    "summary": "Pure Black visual language and design system.",
    "tags": [
      "pure",
      "black",
      "dark-themes"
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
    "summary": "OLED Black visual language and design system.",
    "tags": [
      "oled",
      "black",
      "dark-themes"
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
    "summary": "Midnight visual language and design system.",
    "tags": [
      "midnight",
      "dark-themes"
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
    "summary": "Charcoal visual language and design system.",
    "tags": [
      "charcoal",
      "dark-themes"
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
    "summary": "Graphite visual language and design system.",
    "tags": [
      "graphite",
      "dark-themes"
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
    "summary": "Obsidian visual language and design system.",
    "tags": [
      "obsidian",
      "dark-themes"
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
    "summary": "Noir visual language and design system.",
    "tags": [
      "noir",
      "dark-themes"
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
    "summary": "Dark Editorial visual language and design system.",
    "tags": [
      "dark",
      "editorial",
      "dark-themes"
    ],
    "archetype": "Editorial Publication & Journal",
    "archetypeFamily": "editorial",
    "status": "implemented"
  },
  {
    "id": "theme-323",
    "name": "Dark Luxury",
    "slug": "dark-luxury-2",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Dark Luxury visual language and design system.",
    "tags": [
      "dark",
      "luxury",
      "dark-themes"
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
    "summary": "Dark Minimal visual language and design system.",
    "tags": [
      "dark",
      "minimal",
      "dark-themes"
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
    "summary": "Dark Glass visual language and design system.",
    "tags": [
      "dark",
      "glass",
      "dark-themes"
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
    "summary": "Dark Industrial visual language and design system.",
    "tags": [
      "dark",
      "industrial",
      "dark-themes"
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
    "summary": "Dark Cyber visual language and design system.",
    "tags": [
      "dark",
      "cyber",
      "dark-themes"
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
    "summary": "Dark Academia visual language and design system.",
    "tags": [
      "dark",
      "academia",
      "dark-themes"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-329",
    "name": "Dark Fantasy",
    "slug": "dark-fantasy-2",
    "category": "15. DARK THEMES",
    "categoryNumber": "15",
    "summary": "Dark Fantasy visual language and design system.",
    "tags": [
      "dark",
      "fantasy",
      "dark-themes"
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
    "summary": "Dark Art visual language and design system.",
    "tags": [
      "dark",
      "art",
      "dark-themes"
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
    "summary": "Dark Tech visual language and design system.",
    "tags": [
      "dark",
      "tech",
      "dark-themes"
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
    "summary": "Dark Corporate visual language and design system.",
    "tags": [
      "dark",
      "corporate",
      "dark-themes"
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
    "summary": "Nightclub visual language and design system.",
    "tags": [
      "nightclub",
      "dark-themes"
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
    "summary": "Shadow visual language and design system.",
    "tags": [
      "shadow",
      "dark-themes"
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
    "summary": "Black & White visual language and design system.",
    "tags": [
      "black",
      "white",
      "dark-themes"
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
    "summary": "Pure White visual language and design system.",
    "tags": [
      "pure",
      "white",
      "light-themes"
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
    "summary": "Off-White visual language and design system.",
    "tags": [
      "off-white",
      "light-themes"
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
    "summary": "Paper visual language and design system.",
    "tags": [
      "paper",
      "light-themes"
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
    "summary": "Ivory visual language and design system.",
    "tags": [
      "ivory",
      "light-themes"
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
    "summary": "Cream visual language and design system.",
    "tags": [
      "cream",
      "light-themes"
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
    "summary": "Warm White visual language and design system.",
    "tags": [
      "warm",
      "white",
      "light-themes"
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
    "summary": "Cool White visual language and design system.",
    "tags": [
      "cool",
      "white",
      "light-themes"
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
    "summary": "Soft Light visual language and design system.",
    "tags": [
      "soft",
      "light",
      "light-themes"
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
    "summary": "Light Minimal visual language and design system.",
    "tags": [
      "light",
      "minimal",
      "light-themes"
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
    "summary": "Light Editorial visual language and design system.",
    "tags": [
      "light",
      "editorial",
      "light-themes"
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
    "summary": "Light Luxury visual language and design system.",
    "tags": [
      "light",
      "luxury",
      "light-themes"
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
    "summary": "Light Glass visual language and design system.",
    "tags": [
      "light",
      "glass",
      "light-themes"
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
    "summary": "Paper UI visual language and design system.",
    "tags": [
      "paper",
      "light-themes"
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
    "summary": "Bright Tech visual language and design system.",
    "tags": [
      "bright",
      "tech",
      "light-themes"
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
    "summary": "Airy visual language and design system.",
    "tags": [
      "airy",
      "light-themes"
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
    "summary": "Clean White visual language and design system.",
    "tags": [
      "clean",
      "white",
      "light-themes"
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
    "summary": "High-Key visual language and design system.",
    "tags": [
      "high-key",
      "light-themes"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-353",
    "name": "Paper",
    "slug": "paper-2",
    "category": "17. PAPER / PHYSICAL / HANDMADE",
    "categoryNumber": "17",
    "summary": "Paper visual language and design system.",
    "tags": [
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
    "summary": "Paper Cut visual language and design system.",
    "tags": [
      "paper",
      "cut"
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
    "summary": "Notebook visual language and design system.",
    "tags": [
      "notebook",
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
    "summary": "Sketchbook visual language and design system.",
    "tags": [
      "sketchbook",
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
    "summary": "Journal visual language and design system.",
    "tags": [
      "journal",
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
    "summary": "Handwritten visual language and design system.",
    "tags": [
      "handwritten",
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
    "summary": "Hand-Drawn visual language and design system.",
    "tags": [
      "hand-drawn",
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
    "summary": "Doodle visual language and design system.",
    "tags": [
      "doodle",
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
    "summary": "Ink visual language and design system.",
    "tags": [
      "ink",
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
    "summary": "Watercolor visual language and design system.",
    "tags": [
      "watercolor",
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
    "summary": "Printmaking visual language and design system.",
    "tags": [
      "printmaking",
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
    "summary": "Risograph visual language and design system.",
    "tags": [
      "risograph",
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
    "summary": "Screen Print visual language and design system.",
    "tags": [
      "screen",
      "print",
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
    "summary": "Letterpress visual language and design system.",
    "tags": [
      "letterpress",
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
    "summary": "Woodblock visual language and design system.",
    "tags": [
      "woodblock",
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
    "summary": "Collage Paper visual language and design system.",
    "tags": [
      "collage",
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
    "summary": "Craft visual language and design system.",
    "tags": [
      "craft",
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
    "summary": "Stationery visual language and design system.",
    "tags": [
      "stationery",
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
    "summary": "Blueprint Paper visual language and design system.",
    "tags": [
      "blueprint",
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
    "summary": "Parchment visual language and design system.",
    "tags": [
      "parchment",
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
    "summary": "Receipt visual language and design system.",
    "tags": [
      "receipt",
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
    "summary": "Ticket visual language and design system.",
    "tags": [
      "ticket",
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
    "summary": "Poster visual language and design system.",
    "tags": [
      "poster",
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
    "summary": "Chrome visual language and design system.",
    "tags": [
      "chrome",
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
    "summary": "Liquid Chrome visual language and design system.",
    "tags": [
      "liquid",
      "chrome",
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
    "summary": "Silver visual language and design system.",
    "tags": [
      "silver",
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
    "summary": "Titanium visual language and design system.",
    "tags": [
      "titanium",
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
    "summary": "Steel visual language and design system.",
    "tags": [
      "steel",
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
    "summary": "Brushed Metal visual language and design system.",
    "tags": [
      "brushed",
      "metal",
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
    "summary": "Copper visual language and design system.",
    "tags": [
      "copper",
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
    "summary": "Bronze visual language and design system.",
    "tags": [
      "bronze",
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
    "summary": "Gold visual language and design system.",
    "tags": [
      "gold",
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
    "summary": "Rose Gold visual language and design system.",
    "tags": [
      "rose",
      "gold",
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
    "summary": "Iron visual language and design system.",
    "tags": [
      "iron",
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
    "summary": "Industrial Metal visual language and design system.",
    "tags": [
      "industrial",
      "metal",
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
    "summary": "Polished Metal visual language and design system.",
    "tags": [
      "polished",
      "metal",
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
    "summary": "Machined visual language and design system.",
    "tags": [
      "machined",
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
    "summary": "Reflective visual language and design system.",
    "tags": [
      "reflective",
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
    "summary": "Iridescent visual language and design system.",
    "tags": [
      "iridescent",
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
    "summary": "Neon visual language and design system.",
    "tags": [
      "neon",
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
    "summary": "Neon Grid visual language and design system.",
    "tags": [
      "neon",
      "grid",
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
    "summary": "Laser visual language and design system.",
    "tags": [
      "laser",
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
    "summary": "Glow visual language and design system.",
    "tags": [
      "glow",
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
    "summary": "Luminous visual language and design system.",
    "tags": [
      "luminous",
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
    "summary": "Bioluminescent visual language and design system.",
    "tags": [
      "bioluminescent",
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
    "summary": "Electric visual language and design system.",
    "tags": [
      "electric",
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
    "summary": "UV visual language and design system.",
    "tags": [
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
    "summary": "Blacklight visual language and design system.",
    "tags": [
      "blacklight",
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
    "summary": "LED visual language and design system.",
    "tags": [
      "led",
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
    "summary": "Light Trails visual language and design system.",
    "tags": [
      "light",
      "trails",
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
    "summary": "Particle visual language and design system.",
    "tags": [
      "particle",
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
    "summary": "Energy Field visual language and design system.",
    "tags": [
      "energy",
      "field"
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
    "summary": "Aurora visual language and design system.",
    "tags": [
      "aurora",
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
    "summary": "Electric Gradient visual language and design system.",
    "tags": [
      "electric",
      "gradient",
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
    "summary": "Cyber Glow visual language and design system.",
    "tags": [
      "cyber",
      "glow",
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
    "summary": "Radial Glow visual language and design system.",
    "tags": [
      "radial",
      "glow",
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
    "summary": "Ambient Light visual language and design system.",
    "tags": [
      "ambient",
      "light",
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
    "summary": "Abstract visual language and design system.",
    "tags": [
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
    "summary": "Generative Art visual language and design system.",
    "tags": [
      "generative",
      "art",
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
    "summary": "Procedural visual language and design system.",
    "tags": [
      "procedural",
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
    "summary": "Geometric Abstract visual language and design system.",
    "tags": [
      "geometric",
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
    "summary": "Liquid visual language and design system.",
    "tags": [
      "liquid",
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
    "summary": "Fluid visual language and design system.",
    "tags": [
      "fluid",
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
    "summary": "Blob visual language and design system.",
    "tags": [
      "blob",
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
    "summary": "Wave visual language and design system.",
    "tags": [
      "wave",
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
    "summary": "Ribbon visual language and design system.",
    "tags": [
      "ribbon",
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
    "summary": "Mesh visual language and design system.",
    "tags": [
      "mesh",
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
    "summary": "Noise visual language and design system.",
    "tags": [
      "noise",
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
    "summary": "Grain visual language and design system.",
    "tags": [
      "grain",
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
    "summary": "Glitch visual language and design system.",
    "tags": [
      "glitch",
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
    "summary": "Distortion visual language and design system.",
    "tags": [
      "distortion",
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
    "summary": "Chromatic Aberration visual language and design system.",
    "tags": [
      "chromatic",
      "aberration",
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
    "summary": "Fractal visual language and design system.",
    "tags": [
      "fractal",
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
    "summary": "Topographic visual language and design system.",
    "tags": [
      "topographic",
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
    "summary": "Particle Field visual language and design system.",
    "tags": [
      "particle",
      "field",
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
    "summary": "Wireframe visual language and design system.",
    "tags": [
      "wireframe",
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
    "summary": "Gradient Mesh visual language and design system.",
    "tags": [
      "gradient",
      "mesh",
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
    "summary": "Liquid Metal visual language and design system.",
    "tags": [
      "liquid",
      "metal",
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
    "summary": "Morphing visual language and design system.",
    "tags": [
      "morphing",
      "abstract"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-432",
    "name": "Glitch",
    "slug": "glitch-2",
    "category": "21. GLITCH / DIGITAL DEGRADATION",
    "categoryNumber": "21",
    "summary": "Glitch visual language and design system.",
    "tags": [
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
    "summary": "Datamosh visual language and design system.",
    "tags": [
      "datamosh",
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
    "summary": "Corrupted visual language and design system.",
    "tags": [
      "corrupted",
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
    "summary": "Broken UI visual language and design system.",
    "tags": [
      "broken",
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
    "summary": "Error State visual language and design system.",
    "tags": [
      "error",
      "state",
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
    "summary": "System Failure visual language and design system.",
    "tags": [
      "system",
      "failure",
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
    "summary": "Digital Decay visual language and design system.",
    "tags": [
      "digital",
      "decay",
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
    "summary": "Signal Interference visual language and design system.",
    "tags": [
      "signal",
      "interference",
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
    "summary": "Static visual language and design system.",
    "tags": [
      "static",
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
    "summary": "Scanlines visual language and design system.",
    "tags": [
      "scanlines",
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
    "summary": "Chromatic Shift visual language and design system.",
    "tags": [
      "chromatic",
      "shift",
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
    "summary": "Pixel Sorting visual language and design system.",
    "tags": [
      "pixel",
      "sorting",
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
    "summary": "Compression Artifact visual language and design system.",
    "tags": [
      "compression",
      "artifact",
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
    "summary": "Low Fidelity visual language and design system.",
    "tags": [
      "low",
      "fidelity",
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
    "summary": "Degraded Digital visual language and design system.",
    "tags": [
      "degraded",
      "digital",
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
    "summary": "Broken Typography visual language and design system.",
    "tags": [
      "broken",
      "typography",
      "glitch"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-448",
    "name": "Playful",
    "slug": "playful-2",
    "category": "22. PLAYFUL / FRIENDLY / CONSUMER",
    "categoryNumber": "22",
    "summary": "Playful visual language and design system.",
    "tags": [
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
    "summary": "Friendly visual language and design system.",
    "tags": [
      "friendly",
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
    "summary": "Cute visual language and design system.",
    "tags": [
      "cute",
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
    "summary": "Soft visual language and design system.",
    "tags": [
      "soft",
      "playful"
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
    "summary": "Colorful visual language and design system.",
    "tags": [
      "colorful",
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
    "summary": "Bubble visual language and design system.",
    "tags": [
      "bubble",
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
    "summary": "Toy visual language and design system.",
    "tags": [
      "toy",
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
    "summary": "Candy visual language and design system.",
    "tags": [
      "candy",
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
    "summary": "Pastel visual language and design system.",
    "tags": [
      "pastel",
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
    "summary": "Sticker visual language and design system.",
    "tags": [
      "sticker",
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
    "summary": "Illustrative visual language and design system.",
    "tags": [
      "illustrative",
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
    "summary": "Mascot visual language and design system.",
    "tags": [
      "mascot",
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
    "summary": "Character-Driven visual language and design system.",
    "tags": [
      "character-driven",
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
    "summary": "Cartoon visual language and design system.",
    "tags": [
      "cartoon",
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
    "summary": "Children's Editorial visual language and design system.",
    "tags": [
      "children-s",
      "editorial",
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
    "summary": "Youthful visual language and design system.",
    "tags": [
      "youthful",
      "playful"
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
    "summary": "Fun Tech visual language and design system.",
    "tags": [
      "fun",
      "tech",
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
    "summary": "Consumer App visual language and design system.",
    "tags": [
      "consumer",
      "app",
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
    "summary": "Social App visual language and design system.",
    "tags": [
      "social",
      "app",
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
    "summary": "Lifestyle visual language and design system.",
    "tags": [
      "lifestyle",
      "playful"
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
    "summary": "Corporate visual language and design system.",
    "tags": [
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
    "summary": "Enterprise visual language and design system.",
    "tags": [
      "enterprise",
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
    "summary": "Institutional visual language and design system.",
    "tags": [
      "institutional",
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
    "summary": "Consulting visual language and design system.",
    "tags": [
      "consulting",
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
    "summary": "Financial visual language and design system.",
    "tags": [
      "financial",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-473",
    "name": "Banking",
    "slug": "banking",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Banking visual language and design system.",
    "tags": [
      "banking",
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
    "summary": "Legal visual language and design system.",
    "tags": [
      "legal",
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
    "summary": "Government visual language and design system.",
    "tags": [
      "government",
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
    "summary": "Professional Services visual language and design system.",
    "tags": [
      "professional",
      "services",
      "corporate"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-477",
    "name": "Executive",
    "slug": "executive-2",
    "category": "23. CORPORATE / BUSINESS / PROFESSIONAL",
    "categoryNumber": "23",
    "summary": "Executive visual language and design system.",
    "tags": [
      "executive",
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
    "summary": "B2B SaaS visual language and design system.",
    "tags": [
      "b2b",
      "saas",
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
    "summary": "Enterprise SaaS visual language and design system.",
    "tags": [
      "enterprise",
      "saas",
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
    "summary": "Data Enterprise visual language and design system.",
    "tags": [
      "data",
      "enterprise",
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
    "summary": "Operations visual language and design system.",
    "tags": [
      "operations",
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
    "summary": "Business Intelligence visual language and design system.",
    "tags": [
      "business",
      "intelligence",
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
    "summary": "Analytics visual language and design system.",
    "tags": [
      "analytics",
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
    "summary": "Productivity visual language and design system.",
    "tags": [
      "productivity",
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
    "summary": "Workflow visual language and design system.",
    "tags": [
      "workflow",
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
    "summary": "Project Management visual language and design system.",
    "tags": [
      "project",
      "management",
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
    "summary": "Developer SaaS visual language and design system.",
    "tags": [
      "developer",
      "saas",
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
    "summary": "Financial Terminal visual language and design system.",
    "tags": [
      "financial",
      "terminal",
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
    "summary": "Trading visual language and design system.",
    "tags": [
      "trading",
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
    "summary": "Bloomberg-Style visual language and design system.",
    "tags": [
      "bloomberg-style",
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
    "summary": "Quantitative visual language and design system.",
    "tags": [
      "quantitative",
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
    "summary": "Market Data visual language and design system.",
    "tags": [
      "market",
      "data",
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
    "summary": "Crypto visual language and design system.",
    "tags": [
      "crypto",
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
    "summary": "Web3 visual language and design system.",
    "tags": [
      "web3",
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
    "summary": "Fintech visual language and design system.",
    "tags": [
      "fintech",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-496",
    "name": "Banking",
    "slug": "banking-2",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Banking visual language and design system.",
    "tags": [
      "banking",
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
    "summary": "Accounting visual language and design system.",
    "tags": [
      "accounting",
      "finance"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-498",
    "name": "Portfolio",
    "slug": "portfolio",
    "category": "24. FINANCE / DATA / ANALYTICS",
    "categoryNumber": "24",
    "summary": "Portfolio visual language and design system.",
    "tags": [
      "portfolio",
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
    "summary": "Investment visual language and design system.",
    "tags": [
      "investment",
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
    "summary": "Risk Management visual language and design system.",
    "tags": [
      "risk",
      "management",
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
    "summary": "Economic visual language and design system.",
    "tags": [
      "economic",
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
    "summary": "Data Visualization visual language and design system.",
    "tags": [
      "data",
      "visualization",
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
    "summary": "Data Dense visual language and design system.",
    "tags": [
      "data",
      "dense",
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
    "summary": "Scientific Dashboard visual language and design system.",
    "tags": [
      "scientific",
      "dashboard",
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
    "summary": "Observability visual language and design system.",
    "tags": [
      "observability",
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
    "summary": "Monitoring visual language and design system.",
    "tags": [
      "monitoring",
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
    "summary": "Clinical visual language and design system.",
    "tags": [
      "clinical",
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
    "summary": "Medical visual language and design system.",
    "tags": [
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
    "summary": "Healthcare visual language and design system.",
    "tags": [
      "healthcare",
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
    "summary": "Pharmaceutical visual language and design system.",
    "tags": [
      "pharmaceutical",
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
    "summary": "Laboratory visual language and design system.",
    "tags": [
      "laboratory",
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
    "summary": "Scientific visual language and design system.",
    "tags": [
      "scientific",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-513",
    "name": "Research",
    "slug": "research",
    "category": "25. MEDICAL / SCIENTIFIC",
    "categoryNumber": "25",
    "summary": "Research visual language and design system.",
    "tags": [
      "research",
      "medical"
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
    "summary": "Biotech visual language and design system.",
    "tags": [
      "biotech",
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
    "summary": "Genomics visual language and design system.",
    "tags": [
      "genomics",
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
    "summary": "Microscopy visual language and design system.",
    "tags": [
      "microscopy",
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
    "summary": "Medical Instrument visual language and design system.",
    "tags": [
      "medical",
      "instrument"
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
    "summary": "Hospital visual language and design system.",
    "tags": [
      "hospital",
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
    "summary": "Diagnostics visual language and design system.",
    "tags": [
      "diagnostics",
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
    "summary": "Clinical Dashboard visual language and design system.",
    "tags": [
      "clinical",
      "dashboard",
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
    "summary": "Scientific Visualization visual language and design system.",
    "tags": [
      "scientific",
      "visualization",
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
    "summary": "Bioinformatics visual language and design system.",
    "tags": [
      "bioinformatics",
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
    "summary": "Neural / Brain visual language and design system.",
    "tags": [
      "neural",
      "brain",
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
    "summary": "Molecular visual language and design system.",
    "tags": [
      "molecular",
      "medical"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-525",
    "name": "Academic",
    "slug": "academic-2",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Academic visual language and design system.",
    "tags": [
      "academic",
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
    "summary": "University visual language and design system.",
    "tags": [
      "university",
      "education"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-527",
    "name": "Research",
    "slug": "research-2",
    "category": "26. EDUCATION / KNOWLEDGE",
    "categoryNumber": "26",
    "summary": "Research visual language and design system.",
    "tags": [
      "research",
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
    "summary": "Library visual language and design system.",
    "tags": [
      "library",
      "education"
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
    "summary": "Knowledge Base visual language and design system.",
    "tags": [
      "knowledge",
      "base",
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
    "summary": "Documentation visual language and design system.",
    "tags": [
      "documentation",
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
    "summary": "Textbook visual language and design system.",
    "tags": [
      "textbook",
      "education"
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
    "summary": "Learning Platform visual language and design system.",
    "tags": [
      "learning",
      "platform",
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
    "summary": "Online Course visual language and design system.",
    "tags": [
      "online",
      "course",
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
    "summary": "Study visual language and design system.",
    "tags": [
      "study",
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
    "summary": "Flashcard visual language and design system.",
    "tags": [
      "flashcard",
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
    "summary": "Scholarly visual language and design system.",
    "tags": [
      "scholarly",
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
    "summary": "Scientific Publishing visual language and design system.",
    "tags": [
      "scientific",
      "publishing",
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
    "summary": "Educational Editorial visual language and design system.",
    "tags": [
      "educational",
      "editorial",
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
    "summary": "Lecture visual language and design system.",
    "tags": [
      "lecture",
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
    "summary": "Reference visual language and design system.",
    "tags": [
      "reference",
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
    "summary": "Travel Editorial visual language and design system.",
    "tags": [
      "travel",
      "editorial"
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
    "summary": "Travel Journal visual language and design system.",
    "tags": [
      "travel",
      "journal"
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
    "summary": "Map visual language and design system.",
    "tags": [
      "map",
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
    "summary": "Cartographic visual language and design system.",
    "tags": [
      "cartographic",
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
    "summary": "Atlas visual language and design system.",
    "tags": [
      "atlas",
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
    "summary": "Expedition visual language and design system.",
    "tags": [
      "expedition",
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
    "summary": "Adventure visual language and design system.",
    "tags": [
      "adventure",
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
    "summary": "Road Trip visual language and design system.",
    "tags": [
      "road",
      "trip",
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
    "summary": "Outdoor visual language and design system.",
    "tags": [
      "outdoor",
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
    "summary": "National Park visual language and design system.",
    "tags": [
      "national",
      "park",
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
    "summary": "Urban Explorer visual language and design system.",
    "tags": [
      "urban",
      "explorer",
      "travel"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-552",
    "name": "Hospitality",
    "slug": "hospitality",
    "category": "27. TRAVEL / LOCATION / EXPLORATION",
    "categoryNumber": "27",
    "summary": "Hospitality visual language and design system.",
    "tags": [
      "hospitality",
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
    "summary": "Hotel visual language and design system.",
    "tags": [
      "hotel",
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
    "summary": "Resort visual language and design system.",
    "tags": [
      "resort",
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
    "summary": "Airline visual language and design system.",
    "tags": [
      "airline",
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
    "summary": "Aviation visual language and design system.",
    "tags": [
      "aviation",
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
    "summary": "Maritime visual language and design system.",
    "tags": [
      "maritime",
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
    "summary": "Navigation visual language and design system.",
    "tags": [
      "navigation",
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
    "summary": "Geospatial visual language and design system.",
    "tags": [
      "geospatial",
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
    "summary": "Restaurant visual language and design system.",
    "tags": [
      "restaurant",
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
    "summary": "Fine Dining visual language and design system.",
    "tags": [
      "fine",
      "dining",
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
    "summary": "Cafe visual language and design system.",
    "tags": [
      "cafe",
      "food"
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
    "summary": "Bakery visual language and design system.",
    "tags": [
      "bakery",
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
    "summary": "Food Magazine visual language and design system.",
    "tags": [
      "food",
      "magazine"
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
    "summary": "Recipe visual language and design system.",
    "tags": [
      "recipe",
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
    "summary": "Culinary visual language and design system.",
    "tags": [
      "culinary",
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
    "summary": "Gourmet visual language and design system.",
    "tags": [
      "gourmet",
      "food"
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
    "summary": "Organic Food visual language and design system.",
    "tags": [
      "organic",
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
    "summary": "Farm-to-Table visual language and design system.",
    "tags": [
      "farm-to-table",
      "food"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-570",
    "name": "Hospitality",
    "slug": "hospitality-2",
    "category": "28. FOOD / HOSPITALITY / LIFESTYLE",
    "categoryNumber": "28",
    "summary": "Hospitality visual language and design system.",
    "tags": [
      "hospitality",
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
    "summary": "Bar / Lounge visual language and design system.",
    "tags": [
      "bar",
      "lounge",
      "food"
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
    "summary": "Coffee visual language and design system.",
    "tags": [
      "coffee",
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
    "summary": "Wine Editorial visual language and design system.",
    "tags": [
      "wine",
      "editorial",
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
    "summary": "Luxury Hospitality visual language and design system.",
    "tags": [
      "luxury",
      "hospitality",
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
    "summary": "Street Food visual language and design system.",
    "tags": [
      "street",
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
    "summary": "Indie Web visual language and design system.",
    "tags": [
      "indie",
      "web",
      "fashionable-internet"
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
    "summary": "Web Experimentalist visual language and design system.",
    "tags": [
      "web",
      "experimentalist",
      "fashionable-internet"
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
    "summary": "Digital Art Gallery visual language and design system.",
    "tags": [
      "digital",
      "art",
      "gallery",
      "fashionable-internet"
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
    "summary": "Internet Core visual language and design system.",
    "tags": [
      "internet",
      "core",
      "fashionable-internet"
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
    "summary": "Neo-Web visual language and design system.",
    "tags": [
      "neo-web",
      "fashionable-internet"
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
    "summary": "Creative Coding visual language and design system.",
    "tags": [
      "creative",
      "coding",
      "fashionable-internet"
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
    "summary": "Design Studio visual language and design system.",
    "tags": [
      "design",
      "studio",
      "fashionable-internet"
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
    "summary": "Creative Agency visual language and design system.",
    "tags": [
      "creative",
      "agency",
      "fashionable-internet"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-584",
    "name": "Portfolio",
    "slug": "portfolio-2",
    "category": "29. FASHIONABLE INTERNET / CULTURE",
    "categoryNumber": "29",
    "summary": "Portfolio visual language and design system.",
    "tags": [
      "portfolio",
      "fashionable-internet"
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
    "summary": "Personal Brand visual language and design system.",
    "tags": [
      "personal",
      "brand",
      "fashionable-internet"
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
    "summary": "Creator Economy visual language and design system.",
    "tags": [
      "creator",
      "economy",
      "fashionable-internet"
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
    "summary": "Music Artist visual language and design system.",
    "tags": [
      "music",
      "artist",
      "fashionable-internet"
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
    "summary": "Film visual language and design system.",
    "tags": [
      "film",
      "fashionable-internet"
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
    "summary": "Photography visual language and design system.",
    "tags": [
      "photography",
      "fashionable-internet"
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
    "summary": "Digital Museum visual language and design system.",
    "tags": [
      "digital",
      "museum",
      "fashionable-internet"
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
    "summary": "Online Archive visual language and design system.",
    "tags": [
      "online",
      "archive",
      "fashionable-internet"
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
    "summary": "HUD visual language and design system.",
    "tags": [
      "hud",
      "specialized-visual-systems"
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
    "summary": "Control Panel visual language and design system.",
    "tags": [
      "control",
      "panel",
      "specialized-visual-systems"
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
    "summary": "Dashboard visual language and design system.",
    "tags": [
      "dashboard",
      "specialized-visual-systems"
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
    "summary": "Command Center visual language and design system.",
    "tags": [
      "command",
      "center",
      "specialized-visual-systems"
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
    "summary": "Instrument Panel visual language and design system.",
    "tags": [
      "instrument",
      "panel",
      "specialized-visual-systems"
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
    "summary": "Monitoring System visual language and design system.",
    "tags": [
      "monitoring",
      "system",
      "specialized-visual-systems"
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
    "summary": "Ticketing visual language and design system.",
    "tags": [
      "ticketing",
      "specialized-visual-systems"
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
    "summary": "POS visual language and design system.",
    "tags": [
      "pos",
      "specialized-visual-systems"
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
    "summary": "Inventory visual language and design system.",
    "tags": [
      "inventory",
      "specialized-visual-systems"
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
    "summary": "Map Interface visual language and design system.",
    "tags": [
      "map",
      "interface",
      "specialized-visual-systems"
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
    "summary": "Timeline Interface visual language and design system.",
    "tags": [
      "timeline",
      "interface",
      "specialized-visual-systems"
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
    "summary": "Calendar Interface visual language and design system.",
    "tags": [
      "calendar",
      "interface",
      "specialized-visual-systems"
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
    "summary": "Spreadsheet visual language and design system.",
    "tags": [
      "spreadsheet",
      "specialized-visual-systems"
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
    "summary": "Kanban visual language and design system.",
    "tags": [
      "kanban",
      "specialized-visual-systems"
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
    "summary": "File Manager visual language and design system.",
    "tags": [
      "file",
      "manager",
      "specialized-visual-systems"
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
    "summary": "Explorer visual language and design system.",
    "tags": [
      "explorer",
      "specialized-visual-systems"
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
    "summary": "Messaging visual language and design system.",
    "tags": [
      "messaging",
      "specialized-visual-systems"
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
    "summary": "Chat visual language and design system.",
    "tags": [
      "chat",
      "specialized-visual-systems"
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
    "summary": "Social Feed visual language and design system.",
    "tags": [
      "social",
      "feed",
      "specialized-visual-systems"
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
    "summary": "Forum visual language and design system.",
    "tags": [
      "forum",
      "specialized-visual-systems"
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
    "summary": "Wiki visual language and design system.",
    "tags": [
      "wiki",
      "specialized-visual-systems"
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
    "summary": "Knowledge Graph visual language and design system.",
    "tags": [
      "knowledge",
      "graph",
      "specialized-visual-systems"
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
    "summary": "Node Graph visual language and design system.",
    "tags": [
      "node",
      "graph",
      "specialized-visual-systems"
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
    "summary": "Canvas visual language and design system.",
    "tags": [
      "canvas",
      "specialized-visual-systems"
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
    "summary": "Whiteboard visual language and design system.",
    "tags": [
      "whiteboard",
      "specialized-visual-systems"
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
    "summary": "Diagrammatic visual language and design system.",
    "tags": [
      "diagrammatic",
      "specialized-visual-systems"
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
    "summary": "Flowchart visual language and design system.",
    "tags": [
      "flowchart",
      "specialized-visual-systems"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-619",
    "name": "Data Grid",
    "slug": "data-grid-2",
    "category": "30. SPECIALIZED VISUAL SYSTEMS",
    "categoryNumber": "30",
    "summary": "Data Grid visual language and design system.",
    "tags": [
      "data",
      "grid",
      "specialized-visual-systems"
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
    "summary": "Command Palette visual language and design system.",
    "tags": [
      "command",
      "palette",
      "specialized-visual-systems"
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
    "summary": "These should exist specifically so the library doesn't become another collection of interchangeable SaaS designs. visual language and design system.",
    "tags": [
      "these",
      "should",
      "exist",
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
    "summary": "Anti-Design visual language and design system.",
    "tags": [
      "anti-design",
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
    "summary": "Anti-UX visual language and design system.",
    "tags": [
      "anti-ux",
      "extreme"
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
    "summary": "Chaotic Brutalism visual language and design system.",
    "tags": [
      "chaotic",
      "brutalism",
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
    "summary": "Intentional Ugly visual language and design system.",
    "tags": [
      "intentional",
      "ugly",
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
    "summary": "Raw HTML visual language and design system.",
    "tags": [
      "raw",
      "html",
      "extreme"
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
    "summary": "Broken Grid visual language and design system.",
    "tags": [
      "broken",
      "grid",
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
    "summary": "Asymmetric visual language and design system.",
    "tags": [
      "asymmetric",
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
    "summary": "Disorienting visual language and design system.",
    "tags": [
      "disorienting",
      "extreme"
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
    "summary": "Overlapping visual language and design system.",
    "tags": [
      "overlapping",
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
    "summary": "Dense Information visual language and design system.",
    "tags": [
      "dense",
      "information",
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
    "summary": "Extreme Typography visual language and design system.",
    "tags": [
      "extreme",
      "typography"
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
    "summary": "Overscaled visual language and design system.",
    "tags": [
      "overscaled",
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
    "summary": "Microscopic visual language and design system.",
    "tags": [
      "microscopic",
      "extreme"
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
    "summary": "Monumental visual language and design system.",
    "tags": [
      "monumental",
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
    "summary": "Deconstructed visual language and design system.",
    "tags": [
      "deconstructed",
      "extreme"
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
    "summary": "Spatial Chaos visual language and design system.",
    "tags": [
      "spatial",
      "chaos",
      "extreme"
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
    "summary": "Interactive Art visual language and design system.",
    "tags": [
      "interactive",
      "art",
      "extreme"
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
    "summary": "Experimental Editorial visual language and design system.",
    "tags": [
      "experimental",
      "editorial",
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
    "summary": "Cinematic visual language and design system.",
    "tags": [
      "cinematic",
      "extreme"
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
    "summary": "Immersive 3D visual language and design system.",
    "tags": [
      "immersive",
      "extreme"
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
    "summary": "Web Art visual language and design system.",
    "tags": [
      "web",
      "art",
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
    "summary": "Conceptual visual language and design system.",
    "tags": [
      "conceptual",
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
    "summary": "Surreal Interface visual language and design system.",
    "tags": [
      "surreal",
      "interface",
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
    "summary": "Dreamlike visual language and design system.",
    "tags": [
      "dreamlike",
      "extreme"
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
    "summary": "Psychological visual language and design system.",
    "tags": [
      "psychological",
      "extreme"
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
    "summary": "Uncanny visual language and design system.",
    "tags": [
      "uncanny",
      "extreme"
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
    "summary": "Absurdist visual language and design system.",
    "tags": [
      "absurdist",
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
    "summary": "Alien visual language and design system.",
    "tags": [
      "alien",
      "extreme"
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
    "summary": "Post-Digital visual language and design system.",
    "tags": [
      "post-digital",
      "extreme"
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
    "summary": "Anti-Commercial visual language and design system.",
    "tags": [
      "anti-commercial",
      "extreme"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-652",
    "name": "These should be treated as design traditions, not superficial “cultural skins.”",
    "slug": "these-should-be-treated-as-design-traditions-not-superficial-cultural-skins",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "These should be treated as design traditions, not superficial “cultural skins.” visual language and design system.",
    "tags": [
      "these",
      "should",
      "treated",
      "japanese"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-653",
    "name": "Japanese Minimalism",
    "slug": "japanese-minimalism-2",
    "category": "32. JAPANESE / SCANDINAVIAN / REGIONAL-INSPIRED SYSTEMS",
    "categoryNumber": "32",
    "summary": "Japanese Minimalism visual language and design system.",
    "tags": [
      "japanese",
      "minimalism"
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
    "summary": "Japanese Editorial visual language and design system.",
    "tags": [
      "japanese",
      "editorial"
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
    "summary": "Japanese Industrial visual language and design system.",
    "tags": [
      "japanese",
      "industrial"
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
    "summary": "Japanese Zen visual language and design system.",
    "tags": [
      "japanese",
      "zen"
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
    "summary": "Tokyo Neon visual language and design system.",
    "tags": [
      "tokyo",
      "neon",
      "japanese"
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
    "summary": "Scandinavian Minimalism visual language and design system.",
    "tags": [
      "scandinavian",
      "minimalism",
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
    "summary": "Nordic Editorial visual language and design system.",
    "tags": [
      "nordic",
      "editorial",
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
    "summary": "Nordic Organic visual language and design system.",
    "tags": [
      "nordic",
      "organic",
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
    "summary": "Mediterranean visual language and design system.",
    "tags": [
      "mediterranean",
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
    "summary": "European Editorial visual language and design system.",
    "tags": [
      "european",
      "editorial",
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
    "summary": "American Mid-Century visual language and design system.",
    "tags": [
      "american",
      "mid-century",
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
    "summary": "Mid-Century Modern visual language and design system.",
    "tags": [
      "mid-century",
      "modern",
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
    "summary": "Swiss Modern visual language and design system.",
    "tags": [
      "swiss",
      "modern",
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
    "summary": "British Editorial visual language and design system.",
    "tags": [
      "british",
      "editorial",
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
    "summary": "French Editorial visual language and design system.",
    "tags": [
      "french",
      "editorial",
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
    "summary": "Parisian visual language and design system.",
    "tags": [
      "parisian",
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
    "summary": "Italian Modern visual language and design system.",
    "tags": [
      "italian",
      "modern",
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
    "summary": "German Functionalism visual language and design system.",
    "tags": [
      "german",
      "functionalism",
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
    "summary": "Dutch Modernism visual language and design system.",
    "tags": [
      "dutch",
      "modernism",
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
    "summary": "Brutalist Eastern European visual language and design system.",
    "tags": [
      "brutalist",
      "eastern",
      "european",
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
    "summary": "California Modern visual language and design system.",
    "tags": [
      "california",
      "modern",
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
    "summary": "New York Editorial visual language and design system.",
    "tags": [
      "new",
      "york",
      "editorial",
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
    "summary": "1920s visual language and design system.",
    "tags": [
      "1920s",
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
    "summary": "1930s visual language and design system.",
    "tags": [
      "1930s",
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
    "summary": "1940s visual language and design system.",
    "tags": [
      "1940s",
      "period"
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
    "summary": "1950s visual language and design system.",
    "tags": [
      "1950s",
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
    "summary": "1960s visual language and design system.",
    "tags": [
      "1960s",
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
    "summary": "1970s visual language and design system.",
    "tags": [
      "1970s",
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
    "summary": "1980s visual language and design system.",
    "tags": [
      "1980s",
      "period"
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
    "summary": "1990s visual language and design system.",
    "tags": [
      "1990s",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-683",
    "name": "2000s",
    "slug": "2000s-2",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "2000s visual language and design system.",
    "tags": [
      "2000s",
      "period"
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
    "summary": "2010s visual language and design system.",
    "tags": [
      "2010s",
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
    "summary": "2020s visual language and design system.",
    "tags": [
      "2020s",
      "period"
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
    "summary": "Retro 50s visual language and design system.",
    "tags": [
      "retro",
      "50s",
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
    "summary": "Retro 60s visual language and design system.",
    "tags": [
      "retro",
      "60s",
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
    "summary": "Retro 70s visual language and design system.",
    "tags": [
      "retro",
      "70s",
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
    "summary": "Retro 80s visual language and design system.",
    "tags": [
      "retro",
      "80s",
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
    "summary": "Retro 90s visual language and design system.",
    "tags": [
      "retro",
      "90s",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-691",
    "name": "Y2K",
    "slug": "y2k-2",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Y2K visual language and design system.",
    "tags": [
      "y2k",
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
    "summary": "Post-Y2K visual language and design system.",
    "tags": [
      "post-y2k",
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
    "summary": "Early Web visual language and design system.",
    "tags": [
      "early",
      "web",
      "period"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  },
  {
    "id": "theme-694",
    "name": "Web 2.0",
    "slug": "web-2-0-2",
    "category": "33. PERIOD / ERA SYSTEMS",
    "categoryNumber": "33",
    "summary": "Web 2.0 visual language and design system.",
    "tags": [
      "web",
      "2-0",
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
    "summary": "Post-Mobile visual language and design system.",
    "tags": [
      "post-mobile",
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
    "summary": "AI-Native visual language and design system.",
    "tags": [
      "ai-native",
      "period"
    ],
    "archetype": "Agentic UI & Living Canvas",
    "archetypeFamily": "agentic",
    "status": "implemented"
  },
  {
    "id": "theme-697",
    "name": "AI-Native",
    "slug": "ai-native-2",
    "category": "34. FUTURE / EMERGING VISUAL LANGUAGES",
    "categoryNumber": "34",
    "summary": "AI-Native visual language and design system.",
    "tags": [
      "ai-native",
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
    "summary": "Agentic UI visual language and design system.",
    "tags": [
      "agentic",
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
    "summary": "Generative UI visual language and design system.",
    "tags": [
      "generative",
      "future"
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
    "summary": "Ambient Computing visual language and design system.",
    "tags": [
      "ambient",
      "computing",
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
    "summary": "Spatial Computing visual language and design system.",
    "tags": [
      "spatial",
      "computing",
      "future"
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
    "summary": "Mixed Reality visual language and design system.",
    "tags": [
      "mixed",
      "reality",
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
    "summary": "Voice-First visual language and design system.",
    "tags": [
      "voice-first",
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
    "summary": "Conversation-First visual language and design system.",
    "tags": [
      "conversation-first",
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
    "summary": "Agent Console visual language and design system.",
    "tags": [
      "agent",
      "console",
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
    "summary": "Human-AI Hybrid visual language and design system.",
    "tags": [
      "human-ai",
      "hybrid",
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
    "summary": "Machine Interface visual language and design system.",
    "tags": [
      "machine",
      "interface",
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
    "summary": "Autonomous System visual language and design system.",
    "tags": [
      "autonomous",
      "system",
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
    "summary": "Robotic visual language and design system.",
    "tags": [
      "robotic",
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
    "summary": "Post-Screen visual language and design system.",
    "tags": [
      "post-screen",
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
    "summary": "Invisible UI visual language and design system.",
    "tags": [
      "invisible",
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
    "summary": "Contextual UI visual language and design system.",
    "tags": [
      "contextual",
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
    "summary": "Adaptive UI visual language and design system.",
    "tags": [
      "adaptive",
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
    "summary": "Dynamic UI visual language and design system.",
    "tags": [
      "dynamic",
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
    "summary": "Living Interface visual language and design system.",
    "tags": [
      "living",
      "interface",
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
    "summary": "Generative Design System visual language and design system.",
    "tags": [
      "generative",
      "design",
      "system",
      "future"
    ],
    "archetype": "Application Interface",
    "archetypeFamily": "dynamic",
    "status": "implemented"
  }
];
