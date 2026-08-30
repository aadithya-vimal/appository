export interface VisualTokens {
  surfaceBlur: string;
  translucency: string;
  borderSpec: string;
  specularHighlight: string;
  shadowDepth: string;
  ambientLight: string;
  primaryColors: string[];
  accentGlow: string;
  typography: {
    display: string;
    body: string;
    mono?: string;
  };
}

export interface AIRecipe {
  designPhilosophy: string;
  visualDirection: string;
  colorSystem: {
    background: string;
    foreground: string;
    surfaces: string;
    accents: string;
    borders: string;
    glows: string;
    restrictions: string[];
  };
  typography: {
    display: string;
    body: string;
    hierarchy: string;
    letterSpacing: string;
  };
  layout: {
    grid: string;
    spacing: string;
    composition: string;
    density: string;
  };
  surfaces: {
    backdropFilter: string;
    transparency: string;
    borders: string;
    depth: string;
    specularReflections: string;
  };
  components: {
    navigation: string;
    cards: string;
    buttons: string;
    modals: string;
    inputs: string;
    dataSurfaces: string;
  };
  interaction: {
    hoverBehavior: string;
    motion: string;
    microinteractions: string;
    scroll: string;
  };
  responsiveBehavior: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
  accessibility: string[];
  avoid: string[];
  rawPrompt: string;
}

export interface CodeFile {
  filename: string;
  language: string;
  description: string;
  code: string;
}

export interface ThemeModifier {
  category: "Color" | "Typography" | "Geometry" | "Density" | "Depth" | "Motion" | "Texture";
  name: string;
  value: string;
}

export interface ThemeContext {
  application: string;
  archetype: string;
  recommendedUseCases: string[];
}

export interface CanonicalTheme {
  id: string;
  name: string;
  slug: string;
  category: string;
  categoryNumber: string;
  description: string;
  philosophy: string;
  tags: string[];
  status: "implemented" | "planned" | "upcoming";
  archetype: string;
  visualTokens: VisualTokens;
  modifiers: ThemeModifier[];
  context: ThemeContext;
  relatedThemes: string[];
  codeFiles?: CodeFile[];
  aiRecipe?: AIRecipe;
}
