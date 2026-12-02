# The three constraints of layers-and-items.md (draft 2), §2.5, run on its eight defaults by the second stranger's read (read-2.md).
# Counts, not checks: the spec's own script (§5) is the check. Needs Python 3 and numpy; run: python3 -I read-2-colours.py
import math, itertools
import numpy as np

FILLS = {
 "layer-identity":    ("#0072B2", "white"),
 "layer-text":        ("#4D4D4D", "white"),
 "layer-envelopes":   ("#E69F00", "black"),
 "layer-money":       ("#009E73", "black"),
 "layer-agreements":  ("#CC79A7", "black"),
 "layer-development": ("#56B4E9", "black"),
 "refused":           ("#D55E00", "black"),
 "notice":            ("#F0E442", "black"),
}
INK = {"white": (1.0,1.0,1.0), "black": (0.0,0.0,0.0)}

def hex_to_srgb(h):
    h = h.lstrip("#"); return tuple(int(h[i:i+2],16)/255 for i in (0,2,4))
def lin(c):  # sRGB -> linear (IEC 61966-2-1, as WCAG 2.x writes it)
    return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
def unlin(c):
    c = min(max(c,0.0),1.0)
    return 12.92*c if c <= 0.0031308 else 1.055*c**(1/2.4)-0.055
def luminance(rgb):
    r,g,b = (lin(x) for x in rgb); return 0.2126*r+0.7152*g+0.0722*b
def contrast(a,b):
    la,lb = luminance(a),luminance(b); hi,lo = max(la,lb),min(la,lb); return (hi+0.05)/(lo+0.05)

# sRGB (D65) -> XYZ -> CIELAB, D65 reference white, 2 degree observer
M = np.array([[0.4124564,0.3575761,0.1804375],[0.2126729,0.7151522,0.0721750],[0.0193339,0.1191920,0.9503041]])
WHITE = M @ np.array([1.0,1.0,1.0])
def rgb_to_lab(rgb):
    xyz = M @ np.array([lin(c) for c in rgb]); t = xyz/WHITE
    f = np.where(t > (6/29)**3, np.cbrt(t), t/(3*(6/29)**2) + 4/29)
    return 116*f[1]-16, 500*(f[0]-f[1]), 200*(f[1]-f[2])

def ciede2000(lab1, lab2, kL=1, kC=1, kH=1):  # Sharma, Wu, Dalal 2005
    L1,a1,b1 = lab1; L2,a2,b2 = lab2
    C1 = math.hypot(a1,b1); C2 = math.hypot(a2,b2); Cbar = (C1+C2)/2
    G = 0.5*(1-math.sqrt(Cbar**7/(Cbar**7+25**7)))
    a1p,a2p = (1+G)*a1,(1+G)*a2
    C1p,C2p = math.hypot(a1p,b1),math.hypot(a2p,b2)
    def hp(a,b):
        if a==0 and b==0: return 0.0
        h = math.degrees(math.atan2(b,a)); return h+360 if h<0 else h
    h1p,h2p = hp(a1p,b1),hp(a2p,b2)
    dLp = L2-L1; dCp = C2p-C1p
    if C1p*C2p==0: dhp=0.0
    else:
        d = h2p-h1p
        dhp = d if abs(d)<=180 else (d-360 if d>180 else d+360)
    dHp = 2*math.sqrt(C1p*C2p)*math.sin(math.radians(dhp/2))
    Lbp = (L1+L2)/2; Cbp = (C1p+C2p)/2
    if C1p*C2p==0: hbp = h1p+h2p
    else:
        s = h1p+h2p
        hbp = s/2 if abs(h1p-h2p)<=180 else ((s+360)/2 if s<360 else (s-360)/2)
    T = 1-0.17*math.cos(math.radians(hbp-30))+0.24*math.cos(math.radians(2*hbp))+0.32*math.cos(math.radians(3*hbp+6))-0.20*math.cos(math.radians(4*hbp-63))
    dtheta = 30*math.exp(-((hbp-275)/25)**2)
    RC = 2*math.sqrt(Cbp**7/(Cbp**7+25**7))
    SL = 1+0.015*(Lbp-50)**2/math.sqrt(20+(Lbp-50)**2); SC = 1+0.045*Cbp; SH = 1+0.015*Cbp*T
    RT = -math.sin(math.radians(2*dtheta))*RC
    return math.sqrt((dLp/(kL*SL))**2+(dCp/(kC*SC))**2+(dHp/(kH*SH))**2+RT*(dCp/(kC*SC))*(dHp/(kH*SH)))

# Machado, Oliveira and Fernandes (2009), severity 1.0, typed from the published table; applied in linear RGB.
CVD = {
 "protanopia":   np.array([[0.152286,1.052583,-0.204868],[0.114503,0.786281,0.099216],[-0.003882,-0.048116,1.051998]]),
 "deuteranopia": np.array([[0.367322,0.860646,-0.227968],[0.280085,0.672501,0.047413],[-0.011820,0.042940,0.968881]]),
 "tritanopia":   np.array([[1.255528,-0.076749,-0.178779],[-0.078411,0.930809,0.147602],[0.004733,0.691367,0.303900]]),
}
def simulate(rgb, Mx):
    out = Mx @ np.array([lin(c) for c in rgb]); return tuple(unlin(c) for c in out)

print("Constraint 1: contrast of the initial or symbol on its fill (threshold 4.5)")
for role,(h,ink) in FILLS.items():
    print(f"  {role:18s} {h} on {ink:5s}: {contrast(hex_to_srgb(h), INK[ink]):.2f}")

print("\nConstraint 2: CIEDE2000 between any two of the eight fills (threshold 15); constraint 3: the same under three simulations (threshold 10)")
names = list(FILLS)
print(f"  {'pair':40s} {'normal':>7s} {'protan':>7s} {'deutan':>7s} {'tritan':>7s}")
mins = {"normal":(99,None)}; mins.update({k:(99,None) for k in CVD})
for a,b in itertools.combinations(names,2):
    ra,rb = hex_to_srgb(FILLS[a][0]),hex_to_srgb(FILLS[b][0])
    row = {"normal": ciede2000(rgb_to_lab(ra),rgb_to_lab(rb))}
    for k,Mx in CVD.items():
        row[k] = ciede2000(rgb_to_lab(simulate(ra,Mx)),rgb_to_lab(simulate(rb,Mx)))
    for k,v in row.items():
        if v < mins[k][0]: mins[k]=(v,(a,b))
    print(f"  {a+' / '+b:40s} {row['normal']:7.2f} {row['protanopia']:7.2f} {row['deuteranopia']:7.2f} {row['tritanopia']:7.2f}")
print("\nSmallest difference in each column:")
for k,(v,p) in mins.items(): print(f"  {k:13s} {v:.2f}  ({p[0]} / {p[1]})")
below2 = sum(1 for a,b in itertools.combinations(names,2) if ciede2000(rgb_to_lab(hex_to_srgb(FILLS[a][0])),rgb_to_lab(hex_to_srgb(FILLS[b][0])))<15)
print(f"\nPairs: {len(list(itertools.combinations(names,2)))}; below 15 with normal vision: {below2}")
for k,Mx in CVD.items():
    n = sum(1 for a,b in itertools.combinations(names,2) if ciede2000(rgb_to_lab(simulate(hex_to_srgb(FILLS[a][0]),Mx)),rgb_to_lab(simulate(hex_to_srgb(FILLS[b][0]),Mx)))<10)
    print(f"below 10 under {k}: {n}")
