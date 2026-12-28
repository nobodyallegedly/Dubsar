#!/usr/bin/env python3
"""The older cMIP texts in cmips/, counted: families, drafts, last date, words, the core drafts each cites.

Run from Dubsar's root: python3 tools/lead/cmip-catalogue.py
Prints one line per family, the columns cmips/README.md's catalogue takes from code:
the drafts held, the latest date any of them names, the last draft's word count, and every core draft any of them names.
A count says a text exists and names a draft; it never says the text works.
"""
import re, glob, os, collections

files = sorted(glob.glob('cmips/cmip-*.md'))
fam = collections.defaultdict(list)
for f in files:
    m = re.match(r'cmips/cmip-(.+)-draft-(\d+)\.md$', f)
    if not m:
        continue
    fam[m.group(1)].append((int(m.group(2)), f))

MONTHS = {m: i for i, m in enumerate(['January','February','March','April','May','June','July','August','September','October','November','December'], 1)}
date_re = re.compile(r'\b(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (2026)\b')
cite_re = re.compile(r'\b(Identity|Text|Envelopes|Money|Agreements|Development|Law) (?:MIR )?draft (\d+)\b|\bMICS v(\d+)\b')

print(f'{len(files)} texts in {len(fam)} families')
for name in sorted(fam):
    drafts = sorted(d for d, _ in fam[name])
    words = 0
    last = None
    cites = collections.defaultdict(set)
    for d, f in sorted(fam[name]):
        t = open(f, encoding='utf-8').read()
        words = len(t.split())   # the last draft's words, since the loop runs in draft order
        for dd, mm, yy in date_re.findall(t):
            key = (int(yy), MONTHS[mm], int(dd))
            if last is None or key > last:
                last = key
        for layer, n, v in cite_re.findall(t):
            if v:
                cites['MICS'].add('v' + v)
            else:
                cites[layer].add(n)
    rng = f'{drafts[0]}–{drafts[-1]}' if len(drafts) > 1 else str(drafts[0])
    lasts = f'{last[2]} {list(MONTHS)[last[1]-1][:3]}' if last else '?'
    cited = '; '.join(f'{k} ' + ', '.join(sorted(v, key=lambda x: int(x.lstrip("v")))) for k, v in sorted(cites.items()))
    print(f'{name:24} drafts {rng:6} last {lasts:7} words {words:6}  cites: {cited}')
