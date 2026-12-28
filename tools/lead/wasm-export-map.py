#!/usr/bin/env python3
"""The browser build's exports, mapped: which Dubsar's wasm/ exports, which
MOR's wasm/ exports today, and which the apps' source names.

The Dubsar Suite lead, 28 December 2026. A count by name, not a check: a
name found in a client's source may sit in a comment or a test. Run from
Dubsar's root with MOR's clone beside it (or pass its path):

    python3 tools/lead/wasm-export-map.py [path-to-MOR-clone]
"""
import re, subprocess, sys, json, collections

mor = sys.argv[1] if len(sys.argv) > 1 else "../mor"
BIND = re.compile(r'#\[wasm_bindgen(?:\(([^)]*)\))?\]\s*(?:pub\s+)?fn\s+([a-zA-Z0-9_]+)')

def exports(path):
    out = {}
    for m in BIND.finditer(open(path).read()):
        attrs, fn = m.group(1) or '', m.group(2)
        js = re.search(r'js_name\s*=\s*"?([A-Za-z0-9_]+)', attrs)
        out[js.group(1) if js else fn] = fn
    return out

here = exports("wasm/src/lib.rs")
there = set(exports(f"{mor}/wasm/src/lib.rs"))
files = subprocess.run(
    "git ls-files clients modules | grep -E '\\.(ts|mjs|js|html)$' | grep -v -E '/built/|/dist|node_modules|package-lock'",
    shell=True, capture_output=True, text=True).stdout.split()
text = {f: open(f, errors="ignore").read() for f in files}
used = {}
for js in here:
    pat = re.compile(r'\b' + re.escape(js) + r'\b')
    hits = sorted(f for f, t in text.items() if pat.search(t))
    if hits:
        used[js] = hits

dropped = sorted(js for js in here if js not in there)
by_app = collections.defaultdict(set)
for js in dropped:
    for f in used.get(js, []):
        by_app[f.split('/')[1] if f.startswith('clients/') else '/'.join(f.split('/')[:2])].add(js)

print(f"Dubsar wasm/ exports: {len(here)}")
print(f"MOR wasm/ exports today: {len(there)}")
print(f"named in clients' or Modules' source: {len(used)} of {len(here)}")
print(f"dropped by MOR: {len(dropped)}; of those named in a client: {sum(1 for j in dropped if j in used)}")
print()
print("dropped and still named, by app:")
for app in sorted(by_app):
    print(f"  {app} ({len(by_app[app])}): " + ", ".join(sorted(by_app[app])))
print()
print("dropped and named nowhere: " + ", ".join(j for j in dropped if j not in used))
print()
print("kept by MOR and named nowhere: " + ", ".join(sorted(j for j in here if j in there and j not in used)))
json.dump({"dubsar": sorted(here), "mor_today": sorted(there), "dropped": dropped,
           "used": used}, open("/tmp/wasm-export-map.json", "w"), indent=1)
