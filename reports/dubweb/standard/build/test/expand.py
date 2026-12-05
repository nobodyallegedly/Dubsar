# Expands the hand-written expected texts (expected-src/) into the exact texts the tests compare (expected/).
# Independent of the library: its own bech32m (BIP-350, written from the BIP's reference description),
# checked first against MOR's published vectors (core/vectors/textual-forms.json at MOR main a6ef4e61), copied below.
# Placeholders: {W} the big warning's full form, {WB} the same with the bare-Terms line (both copied by hand from
# reports/dubweb/wave-4/warning-screen/standard-entry.md, in warning-full.txt and warning-bare-line.txt);
# {mact:xx} {mid:xx} {mspec:xx}: the 32-byte value "xx" followed by 62 zeros, in "Written for people".
# The --ascii form of each text is the same text with every "·" (U+00B7) written "-" (§2.3); no other character changes.
# Run: python3 -I expand.py   (from this folder)
import os, re, sys

CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l"
def polymod(values):
    gen = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3]
    chk = 1
    for v in values:
        top = chk >> 25
        chk = ((chk & 0x1ffffff) << 5) ^ v
        for i in range(5):
            if (top >> i) & 1:
                chk ^= gen[i]
    return chk
def bech32m(hrp, data):
    five, acc, bits = [], 0, 0
    for b in data:
        acc = (acc << 8) | b; bits += 8
        while bits >= 5:
            bits -= 5; five.append((acc >> bits) & 31)
    if bits: five.append((acc << (5 - bits)) & 31)
    hx = [ord(c) >> 5 for c in hrp] + [0] + [ord(c) & 31 for c in hrp]
    pm = polymod(hx + five + [0] * 6) ^ 0x2bc830a3
    check = [(pm >> 5 * (5 - i)) & 31 for i in range(6)]
    return hrp + "1" + "".join(CHARSET[d] for d in five + check)

VECTORS = [  # MOR core/vectors/textual-forms.json, "forms", at a6ef4e61
    ("mid", "784650c07907b8510b4de55634b8b24558083ac0c2fa9fc49438d695b8b8eca8", "mid10pr9psreq7u9zz6du4trfw9jg4vqswkqctafl3y58rtftw9caj5q9gmxg2"),
    ("mact", "e4fe5f7fe5048dd6d85510b6ceae17df36b5c0530117d4d23b09a64f27c3ce52", "mact1unl97ll9qjxadkz4zzmvatshmumttsznqytaf53mpxny7f7reefqzpvlwa"),
    ("mspec", "843e24c36dcd71661ce3ede2f73219756bcd61d92515f301d2dae1f08896060b", "mspec1sslzfsmde4ckv88rah30wvsew44u6cwey52lxqwjmtslpzykqc9srltrj8"),
    ("mwork", "8fe025b76d5f822f83ab52ed9b3defb9d7525e719bb6f262ce2730837601c40e", "mwork13lsztdmdt7pzlqat2tkek000h8t4yhn3nwm0yckwyucgxaspcs8qym3yr0"),
]
for hrp, hx, form in VECTORS:
    got = bech32m(hrp, bytes.fromhex(hx))
    if got != form:
        sys.exit(f"bech32m does not match MOR's vector for {hrp}: {got}")

here = os.path.dirname(os.path.abspath(__file__))
full = open(os.path.join(here, "warning-full.txt"), encoding="utf-8").read().rstrip("\n").split("\n")
bare = open(os.path.join(here, "warning-bare-line.txt"), encoding="utf-8").read().rstrip("\n")
# The bare line comes "after the four points" (the entry, §2): after the line that is the fourth point.
fourth = full.index("- This notice is the same on every agreement. It is not a verdict on this one.")
W = "\n".join(full)
WB = "\n".join(full[:fourth + 1] + [bare] + full[fourth + 1:])

def expand(text):
    text = text.replace("{WB}", WB).replace("{W}", W)
    return re.sub(r"\{(mact|mid|mspec):([0-9a-f]{2})\}", lambda m: bech32m(m.group(1), bytes.fromhex(m.group(2) + "0" * 62)), text)

src, out = os.path.join(here, "expected-src"), os.path.join(here, "expected")
os.makedirs(out, exist_ok=True)
n = 0
for name in sorted(os.listdir(src)):
    text = expand(open(os.path.join(src, name), encoding="utf-8").read())
    if "{" in text: sys.exit(f"placeholder left in {name}")
    open(os.path.join(out, name), "w", encoding="utf-8").write(text)
    open(os.path.join(out, name[:-4] + ".ascii.txt"), "w", encoding="utf-8").write(text.replace("·", "-"))
    n += 1
print(f"bech32m matches MOR's 4 hash vectors; {n} texts expanded, {2 * n} files written")
