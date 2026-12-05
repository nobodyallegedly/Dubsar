// "Written for people" (MICS v37 at MOR main, Identity's section): bech32m (BIP-350), lowercase,
// one label per kind of thing hashed: mid, mact, mspec. Only what the standard's texts show is here.
// Checked against MOR's published vectors by the test runner (test/run.ts).

const CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
const GENERATORS = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
const BECH32M_CONSTANT = 0x2bc830a3;

function polymod(values: number[]): number {
  let chk = 1;
  for (const v of values) {
    const top = chk >>> 25;
    chk = (((chk & 0x1ffffff) << 5) ^ v) >>> 0;
    for (let i = 0; i < 5; i++) if ((top >>> i) & 1) chk = (chk ^ GENERATORS[i]) >>> 0;
  }
  return chk;
}

export function bech32m(label: string, hex: string): string {
  if (!/^[0-9a-f]*$/.test(hex) || hex.length % 2 !== 0) throw new Error(`not hexadecimal: ${hex}`);
  const five: number[] = [];
  let acc = 0;
  let bits = 0;
  for (let i = 0; i < hex.length; i += 2) {
    acc = ((acc << 8) | parseInt(hex.slice(i, i + 2), 16)) & 0xffff;
    bits += 8;
    while (bits >= 5) {
      bits -= 5;
      five.push((acc >>> bits) & 31);
    }
  }
  if (bits > 0) five.push((acc << (5 - bits)) & 31);
  const expanded: number[] = [];
  for (const c of label) expanded.push(c.charCodeAt(0) >> 5);
  expanded.push(0);
  for (const c of label) expanded.push(c.charCodeAt(0) & 31);
  const pm = polymod([...expanded, ...five, 0, 0, 0, 0, 0, 0]) ^ BECH32M_CONSTANT;
  const check: number[] = [];
  for (let i = 0; i < 6; i++) check.push((pm >>> (5 * (5 - i))) & 31);
  return label + "1" + [...five, ...check].map((d) => CHARSET[d]).join("");
}

export const mact = (hex: string): string => bech32m("mact", hex);
export const mid = (hex: string): string => bech32m("mid", hex);
export const mspec = (hex: string): string => bech32m("mspec", hex);
