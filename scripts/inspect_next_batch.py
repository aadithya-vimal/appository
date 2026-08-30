import json
from collections import defaultdict

with open(r'c:\Users\aadit\OneDrive\Desktop\appository\src\data\themes\catalogue-taxonomy.ts', 'r', encoding='utf-8') as f:
    text = f.read()

prefix = 'export const TAXONOMY_THEMES: TaxonomyThemeItem[] = '
idx = text.find(prefix)
themes = json.loads(text[idx + len(prefix):].rstrip().rstrip(';'))

planned = [t for t in themes if t['status'] == 'planned']
by_cat = defaultdict(list)
for t in planned:
    by_cat[t['category']].append(t)

for cat in sorted(by_cat.keys())[:8]:
    items = by_cat[cat]
    print(f"{cat} ({len(items)} planned):")
    for item in items[:6]:
        print(f"  - {item['name']} ({item['slug']}) - {item['summary'][:60]}...")
