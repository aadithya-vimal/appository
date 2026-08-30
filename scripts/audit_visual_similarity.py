import json
from collections import defaultdict

with open(r'c:\Users\aadit\OneDrive\Desktop\appository\src\data\themes\design-specs.ts', 'r', encoding='utf-8') as f:
    text = f.read()

prefix = 'export const THEME_DESIGN_SPECS: Record<string, ThemeDesignSpec> = '
idx = text.find(prefix)
specs = json.loads(text[idx + len(prefix):].rstrip().rstrip(';'))

with open(r'c:\Users\aadit\OneDrive\Desktop\appository\src\data\themes\catalogue-taxonomy.ts', 'r', encoding='utf-8') as f:
    t_text = f.read()
t_prefix = 'export const TAXONOMY_THEMES: TaxonomyThemeItem[] = '
t_idx = t_text.find(t_prefix)
themes = json.loads(t_text[t_idx + len(t_prefix):].rstrip().rstrip(';'))

GENUINE_13 = {
    'glassmorphism', 'bauhaus', 'art-nouveau', 'y2k', 'frutiger-aero',
    'cyberpunk', 'neo-brutalism', 'swiss-international', 'terminal',
    'neumorphism', 'luxury', 'editorial-magazine', 'minimalism'
}

groups = defaultdict(list)
for slug, spec in specs.items():
    struct = spec.get('layoutStructure', 'unknown')
    groups[struct].append(slug)

print("=== VISUAL STRUCTURE AUDIT ===")
print(f"Total Themes: {len(themes)}")
print(f"Genuinely Distinct (Handcrafted): {len(GENUINE_13)}")
print(f"Themes in Composable Engine: {len(specs)}")
print("\nCompositional Similarity Groups in Composable Engine:")
for struct, slist in sorted(groups.items(), key=lambda x: -len(x[1])):
    print(f"  Group '{struct}': {len(slist)} themes share this identical page layout sequence")
    print(f"    Examples: {', '.join(slist[:6])}...")
