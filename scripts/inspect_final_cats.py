import json

with open(r'c:\Users\aadit\OneDrive\Desktop\appository\src\data\themes\catalogue-taxonomy.ts', 'r', encoding='utf-8') as f:
    text = f.read()

prefix = 'export const TAXONOMY_THEMES: TaxonomyThemeItem[] = '
idx = text.find(prefix)
themes = json.loads(text[idx + len(prefix):].rstrip().rstrip(';'))

for cat_num in ['27', '28', '29', '30', '31', '32', '33', '34']:
    cat_themes = [t for t in themes if t['categoryNumber'] == cat_num and t['status'] == 'planned']
    print(f"Cat {cat_num} ({len(cat_themes)} planned):")
    slugs = [t['slug'] for t in cat_themes]
    print("  " + ", ".join(slugs))
