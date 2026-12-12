# Bake the "international" Cyrillic forms in as the default glyphs.
# Sofia Sans ships Bulgarian letterforms by default and swaps to the standard ones only through
# the OpenType `locl` feature for language RUS — so Ukrainian text got the Bulgarian shapes.
# Here the locl(RUS) single substitutions are applied straight to the cmap.
import sys
from fontTools.ttLib import TTFont
src, dst = sys.argv[1], sys.argv[2]
f = TTFont(src)
gsub = f['GSUB'].table
idx = set()
for sr in gsub.ScriptList.ScriptRecord:
    if sr.ScriptTag != 'cyrl': continue
    for ls in sr.Script.LangSysRecord:
        if ls.LangSysTag.strip() == 'RUS':
            for fi in ls.LangSys.FeatureIndex:
                fr = gsub.FeatureList.FeatureRecord[fi]
                if fr.FeatureTag == 'locl': idx.update(fr.Feature.LookupListIndex)
mapping = {}
for i in idx:
    for st in gsub.LookupList.Lookup[i].SubTable:
        st = getattr(st, 'ExtSubTable', st)
        if hasattr(st, 'mapping'): mapping.update(st.mapping)
n = 0
for t in f['cmap'].tables:
    for cp, g in list(t.cmap.items()):
        if g in mapping: t.cmap[cp] = mapping[g]; n += 1
f.flavor = 'woff2'
f.save(dst)
print(dst.split('/')[-1], 'lookups', sorted(idx), 'glyph swaps', len(mapping), 'cmap entries changed', n)
