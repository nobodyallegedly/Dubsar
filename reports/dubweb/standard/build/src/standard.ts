// The shared standard's library: layer dots, the item, the list screen.
// Built to reports/dubweb/standard/layers-and-items.md, draft 4 (commit 2c55288): §8 governs where it differs from
// an earlier section. First built to draft 3 (Dubsar main 5deb41c).
// Built on drafts, not a frozen core: Agreements draft 26 (bbcdb0a0), Money draft 15 third pass (31cdcbf0),
// the header draft 2 (833b5755), each file's SHA-256 checked.
// This version of agreements is not to be used bare. Big warning needs to be placed on it. (Nobody, allegedly.)
//
// Pure functions: no clock, no network, no storage, no randomness. The same input gives the same text.
// The library verifies nothing: every answer comes in (stand-ins.md, 2). Acts come in decoded (stand-ins.md, 1).
// Keepers read (each with the ids of the acts it holds) and evidence come in with their source's name (stand-ins.md, 3).
// The app's name and version, and whether this reader has pressed "I have read this", come in too (§8.1; stand-ins.md, 4).
// Where the spec does not say what to do, the library stops with a Gap (gaps.md), or, inside a row or line
// whose template the spec gives, leaves the spec's own slot unfilled, as written in the spec; gaps.md lists both.

import layersData from "../layers.json" with { type: "json" };
import tokensData from "../tokens.json" with { type: "json" };
import { mact, mid, mspec } from "./bech32m.ts";

// ---------------------------------------------------------------- errors

/** An act carries a field, or a part of a field, that layers.json does not list (§2.6: the tests stop). */
export class StopUnlistedField extends Error {}
/** An answer §7's table does not hold (§7: the tests stop). */
export class StopUnlistedAnswer extends Error {}
/** The spec does not say what to do here (gaps.md, by the gap's name). */
export class Gap extends Error {
  gap: string;
  constructor(gap: string, message: string) {
    super(`gap ${gap}: ${message}`);
    this.gap = gap;
  }
}

// ---------------------------------------------------------------- types

export type Act = { id: string; signer: string; spec: string; type: string | number; [field: string]: unknown };
export type Answer = { layer?: string; answer: string; qualifier?: string; under?: string; byDefault?: boolean; reason?: string };
export type ActAnswers = { signer: "checked" | { unchecked: string }; answers: Answer[] };
export type AgreementAnswer = { answer: string; under?: string; byDefault?: boolean; reason?: string };
/** §8.1: one answer per socket of the Terms act R, as the warning's entry lists them (stand-ins.md, 2). */
export type SocketAnswer = { socket: string; cmip?: string; answer: string; under?: string; byDefault?: boolean; reason?: string };
export type Answers = {
  acts: Record<string, ActAnswers>;
  agreements: Record<string, { completion: AgreementAnswer; ending: AgreementAnswer; sockets?: SocketAnswer[] }>;
  invoices: Record<string, string>;
};
/** §8.1: each keeper read comes with the ids of the acts it holds. */
export type KeeperRead = { name: string; position?: string; holds: string[] };
/** §3.5, §8.2: `time`, `source` and `says` are the app's strings, printed and never read; `clockOrder` is the clock's order (stand-ins.md, 3). */
export type Evidence = { source: string; termsClock: boolean; kind?: string; act: string; time?: string; clockOrder?: "first" | "second"; says?: string };
/** §8.1: the app's name and version (stand-ins.md, 4). */
export type App = { name: string; version: string };
/** §8.1: whether this reader has pressed "I have read this" (stand-ins.md, 4). */
export type Reader = { hasRead: boolean };
type Word = "checked" | "unchecked" | "refused";

type HeldRow = { is: "held"; n: number; act: Act; tie: { field: string; to: number } | null; orderNotProven: boolean };
type Row =
  | HeldRow
  | { is: "gap"; n: number; id: string; namedBy: number; field: string; form: string }
  | { is: "agreement"; n: number; id: string; namedBy: number; field: string };

export type Item = {
  root: string;
  rootHeld: boolean;
  acts: Map<string, Act>;
  answers: Answers;
  keepersRead: KeeperRead[];
  evidence: Evidence[];
  rows: Row[];
  words: Map<string, Word>;
};

// ---------------------------------------------------------------- data

type Place = { layer: string; initial: string };
type OwnRow = { spec: string; type?: string; media?: string; names?: boolean; layer: string | null };
type FieldRow = { words: string; acts: string[]; field: string; part: string | null; when: string | null; lights: string; form: string | null };

const PLACES: Place[] = layersData.places;
const OWN: OwnRow[] = layersData.ownLayer as OwnRow[];
const FIELDS: FieldRow[] = layersData.fields as FieldRow[];
const MIRS = ["Identity", "Text", "Envelopes", "Money", "Agreements", "Development"];
const MAPPING = new Map<string, Word>(tokensData.mapping.map((m) => [m.answer, m.word as Word]));
const LESSER: Word[] = tokensData.lesser as Word[];

const isFingerprint = (v: unknown): v is string => typeof v === "string" && /^[0-9a-f]{64}$/.test(v);

// ---------------------------------------------------------------- §2.6: which layers one act involves

/** The act's type as layers.json keys it (stand-ins.md, 1). */
function kindOf(act: Act): string {
  if (!MIRS.includes(act.spec)) {
    if (isFingerprint(act.spec)) return "cMIP act";
    throw new StopUnlistedField(`act ${act.id}: spec ${JSON.stringify(act.spec)} is neither a MIR nor a cMIP`);
  }
  if (act.spec === "Envelopes" && act.type === "Bake" && act["0"] === "Development media spec") return "specification";
  return String(act.type);
}

/** The act's own layer, by the first table of layers.json; null for a cMIP's act type. */
function ownLayer(act: Act): string | null {
  const spec = MIRS.includes(act.spec) ? act.spec : "a cMIP";
  for (const row of OWN) {
    if (row.spec !== spec) continue;
    if (row.type !== undefined && row.type !== act.type) continue;
    if (row.media !== undefined && act["0"] !== row.media) continue;
    return row.layer;
  }
  throw new StopUnlistedField(`act ${act.id}: no row of the first table for spec ${act.spec}`);
}

type Naming = { field: string; part: string | null; value: unknown };

/** Each field of the act cut into the parts §2.6's rows name. */
function partsOf(act: Act): Naming[] {
  const out: Naming[] = [];
  for (const [field, value] of Object.entries(act)) {
    if (field === "id" || field === "type") continue; // the act id is computed, not carried; `type` is read by the first table
    if (field === "spec") {
      if (!MIRS.includes(act.spec)) out.push({ field, part: null, value });
      continue; // a MIR's spec is read by the first table
    }
    const each = (list: unknown): unknown[] => (Array.isArray(list) ? list : [list]);
    const obj = (v: unknown): Record<string, unknown> => {
      if (v === null || typeof v !== "object" || Array.isArray(v)) throw new StopUnlistedField(`act ${act.id}: ${field} is not in the decoded form of stand-in 1`);
      return v as Record<string, unknown>;
    };
    switch (field) {
      case "parties":
        for (const p of each(value)) for (const [k, v] of Object.entries(obj(p))) out.push({ field, part: k, value: v });
        break;
      case "body":
      case "amount":
      case "refund route":
        for (const [k, v] of Object.entries(obj(value))) out.push({ field, part: k, value: v });
        break;
      case "rails":
      case "entries":
        for (const e of each(value)) for (const [k, v] of Object.entries(obj(e))) out.push({ field, part: k, value: v });
        break;
      case "keeper":
        for (const [k, v] of Object.entries(obj(value))) out.push({ field, part: k, value: v });
        break;
      case "powers":
        for (const e of each(value)) {
          for (const [k, v] of Object.entries(obj(e))) {
            if (k === "socket") out.push({ field, part: "socket", value: v });
            else if (k === "sort") {
              if (typeof v === "string") out.push({ field, part: "sort word", value: v });
              else if (v && typeof v === "object" && "specification" in v) out.push({ field, part: "sort pair", value: (v as Record<string, unknown>).specification });
              else if (v && typeof v === "object" && "kind" in v) out.push({ field, part: "sort K7", value: (v as Record<string, unknown>).kind });
              else throw new StopUnlistedField(`act ${act.id}: a sort of powers is not in the decoded form of stand-in 1`);
            } else out.push({ field, part: k, value: v });
          }
        }
        break;
      case "kind":
        if (act.spec === "Agreements" && act.type === "Statement") out.push({ field, part: typeof value === "string" ? "word" : "cmip", value });
        else out.push({ field, part: null, value });
        break;
      case "content": {
        const o = obj(value);
        for (const [k, v] of Object.entries(o)) out.push({ field, part: k, value: v });
        break;
      }
      case "paid":
        out.push({ field, part: null, value: obj(value).act });
        break;
      default:
        out.push({ field, part: null, value });
    }
  }
  return out;
}

/** §8.7: an unlisted field stops the tests on an act of Agreements or Money; on any other act it lights nothing. */
const PINNED = new Set(["Agreements", "Money"]);

function rowFor(act: Act, kind: string, n: Naming): FieldRow | null {
  const when =
    n.field === "payee" ? (act.for !== undefined && act.for === act.payee ? "for holds the same bytes" : "no for holds the same bytes")
    : n.field === "spec" ? "names a cMIP"
    : null;
  const row = FIELDS.find(
    (r) => r.field === n.field && r.part === n.part && (r.acts.includes(kind) || r.acts.includes("*")) && r.when === when,
  );
  if (!row && !PINNED.has(act.spec)) return null;
  if (!row) throw new StopUnlistedField(`act ${act.id} (${kind}): field ${JSON.stringify(n.field)}${n.part ? `, part ${JSON.stringify(n.part)}` : ""} is not in layers.json`);
  return row;
}

/** The fingerprints a part names: a socket names its cMIP; a list names each entry. */
function fingerprintsIn(value: unknown): string[] {
  if (value === null || value === undefined) return [];
  if (typeof value === "string") return isFingerprint(value) ? [value] : [];
  if (Array.isArray(value)) return value.flatMap(fingerprintsIn);
  if (typeof value === "object" && "cmip" in (value as object)) return fingerprintsIn((value as Record<string, unknown>).cmip);
  return [];
}

type Named = { field: string; part: string | null; fp: string; lights: string; form: string | null };

/** Every act or specification the act names, field by field, in the act's own order of fields. */
function namedBy(act: Act): Named[] {
  const kind = kindOf(act);
  const out: Named[] = [];
  for (const n of partsOf(act)) {
    const row = rowFor(act, kind, n);
    if (!row || row.lights === "none") continue;
    for (const fp of fingerprintsIn(n.value)) out.push({ field: n.field, part: n.part, fp, lights: row.lights, form: row.form });
  }
  return out;
}

function layersWith(act: Act, held: Map<string, Act>): Set<string> {
  const kind = kindOf(act);
  const lit = new Set<string>();
  const own = ownLayer(act);
  if (own) lit.add(own);
  for (const n of partsOf(act)) {
    const row = rowFor(act, kind, n);
    if (!row || row.lights === "own" || row.lights === "none") continue;
    const fps = fingerprintsIn(n.value);
    if (row.lights === "unfixed") {
      for (const fp of fps) {
        const named = held.get(fp);
        const layer = named ? ownLayer(named) : null;
        if (layer) lit.add(layer);
      }
    } else if (fps.length > 0) lit.add(row.lights);
  }
  return lit;
}

/** §2.6, §8.1: an unfixed field lights the named act's own layer where it is among actsHeld; nothing where it is not. */
export function layersOf(act: Act, actsHeld: Act[] = []): Set<string> {
  return layersWith(act, new Map(actsHeld.map((a) => [a.id, a])));
}

/** §2.3: the text form of the dots; with ascii (the flag --ascii), `-` for a layer not involved. */
export function dotsText(layers: Set<string>, ascii = false): string {
  return "layers: " + PLACES.map((p) => (layers.has(p.layer) ? p.initial : ascii ? "-" : "·")).join(" ");
}

// ---------------------------------------------------------------- §7: the word

function wordOf(answer: string): Word {
  const w = MAPPING.get(answer);
  if (!w) throw new StopUnlistedAnswer(`the answer ${JSON.stringify(answer)} is not in §7's table`);
  return w;
}

function lesser(words: Word[]): Word {
  for (const w of LESSER) if (words.includes(w)) return w;
  throw new Error("no answer");
}

// ---------------------------------------------------------------- §3.1, §3.2, §8.3, §8.5: the item

const isTermsAct = (a: Act) => a.spec === "Agreements" && a.type === "Terms";
const isStatementAct = (a: Act) => a.spec === "Agreements" && a.type === "Statement";

export function itemOf(root: string, actsHeld: Act[], answers: Answers, keepersRead: KeeperRead[], evidence: Evidence[]): Item {
  const acts = new Map<string, Act>();
  for (const a of actsHeld) {
    if (!isFingerprint(a.id)) throw new Error(`act id is not 64 hexadecimal characters: ${a.id}`);
    layersOf(a); // every field listed, or the tests stop
    acts.set(a.id, a);
  }
  for (const k of keepersRead) if (!Array.isArray(k.holds)) throw new Error(`keeper ${k.name} comes without the ids of the acts it holds (§8.1; stand-ins.md, 3)`);
  const R = acts.get(root);
  if (!R) {
    // §8.5: the empty page is "a root asked for, no act held".
    if (actsHeld.length === 0) return { root, rootHeld: false, acts, answers, keepersRead, evidence, rows: [], words: new Map() };
    throw new Gap("root-not-held-acts-held", `the root is not held, and ${actsHeld.length} other acts are: §8.5 gives a page for no act held, and nothing for this`);
  }
  if (!isTermsAct(R)) throw new Error(`the root ${root} is not a Terms act`);

  const isMoney = (a: Act, t: string) => a.spec === "Money" && a.type === t;

  // Group 1: the agreement's acts.
  const g1 = [R, ...actsHeld.filter((a) => isStatementAct(a) && a.terms === root)];
  const g1ids = new Set(g1.map((a) => a.id));

  // Group 2: acts standing on it, each with the field that puts it there (§3.2's order of rules).
  const g2 = new Map<string, { field: string; to: string }>();
  for (const a of actsHeld) if (isMoney(a, "Invoice") && g1ids.has(a.serves as string)) g2.set(a.id, { field: "serves", to: a.serves as string });
  const invoices2 = new Set(g2.keys());
  for (const a of actsHeld) if (!g2.has(a.id) && isMoney(a, "Receipt") && invoices2.has(a.answers as string)) g2.set(a.id, { field: "answers", to: a.answers as string });
  for (const a of actsHeld) if (!g2.has(a.id) && isMoney(a, "Invoice end") && invoices2.has(a.closes as string)) g2.set(a.id, { field: "closes", to: a.closes as string });
  for (const a of actsHeld) if (!g1ids.has(a.id) && !g2.has(a.id) && a.for === root) g2.set(a.id, { field: "for", to: root });
  for (const a of actsHeld) {
    if (g1ids.has(a.id) || g2.has(a.id) || !(isTermsAct(a) || isStatementAct(a))) continue;
    for (const field of Object.keys(a)) {
      if (field !== "closing_pointer" && field !== "relies_on") continue;
      const hit = fingerprintsIn(a[field]).find((fp) => g1ids.has(fp));
      if (hit) { g2.set(a.id, { field, to: hit }); break; }
    }
  }

  // Proof of order (§3.5): what each held act names, directly or through held acts that name it.
  const direct = new Map<string, string[]>();
  for (const a of actsHeld) direct.set(a.id, namedBy(a).map((x) => x.fp));
  const reach = new Map<string, Set<string>>();
  const reachOf = (id: string): Set<string> => {
    const known = reach.get(id);
    if (known) return known;
    const seen = new Set<string>();
    const stack = [...(direct.get(id) ?? [])];
    while (stack.length) {
      const x = stack.pop() as string;
      if (seen.has(x)) continue;
      seen.add(x);
      for (const y of direct.get(x) ?? []) stack.push(y);
    }
    reach.set(id, seen);
    return seen;
  };
  const proven = (x: string, y: string) => reachOf(x).has(y) || reachOf(y).has(x);

  // Inside a section: an order that respects the proof; with no proof between them, by act id.
  const byProof = (ids: string[]): string[] => {
    const placed: string[] = [];
    const left = new Set(ids);
    while (left.size) {
      const ready = [...left].filter((x) => [...left].every((y) => y === x || !reachOf(x).has(y))).sort();
      if (!ready.length) throw new Error("the acts name one another in a ring");
      placed.push(ready[0]);
      left.delete(ready[0]);
    }
    return placed;
  };

  // §3.5, §8.2: two attempts to dissolve that the Terms' clock orders stand in that order, where naming proves none
  // between them. The clock's order comes in on the anchorings (stand-ins.md, 3); the library reads nothing into `time`.
  const ordered = evidence.filter((e) => e.termsClock && e.clockOrder !== undefined);
  const clockGap = (why: string) => new Gap("clock-order-beyond-two-attempts", `${why}: §8.2 orders two attempts to dissolve, in one section, with no proof between them, and says nothing else`);
  let clockPair: { first: string; second: string } | null = null;
  if (ordered.length > 0) {
    const first = ordered.filter((e) => e.clockOrder === "first"), second = ordered.filter((e) => e.clockOrder === "second");
    if (ordered.length !== 2 || first.length !== 1 || second.length !== 1) throw clockGap(`${ordered.length} anchorings carry the clock's order`);
    clockPair = { first: first[0].act, second: second[0].act };
    if (proven(clockPair.first, clockPair.second)) throw clockGap("naming proves an order between the two");
  }
  const order = (ids: string[]): string[] => {
    const placed = byProof(ids);
    if (!clockPair) return placed;
    const i = placed.indexOf(clockPair.first), j = placed.indexOf(clockPair.second);
    if (i < 0 && j < 0) return placed;
    if (i < 0 || j < 0) throw clockGap("the two are not in one section");
    const [lo, hi] = [Math.min(i, j), Math.max(i, j)];
    placed[lo] = clockPair.first;
    placed[hi] = clockPair.second;
    for (let p = 0; p < placed.length; p++) for (let q = p + 1; q < placed.length; q++) if (reachOf(placed[p]).has(placed[q])) throw clockGap("the clock's order would put an act before one it names");
    return placed;
  };

  const rows: Row[] = [];
  const rowOf = new Map<string, number>();
  const addHeld = (ids: string[], section: string[], tieOf: (id: string) => { field: string; to: number } | null) => {
    for (const id of ids) {
      const n = rows.length + 1;
      rowOf.set(id, n);
      const orderNotProven = section.some((y) => y !== id && !proven(id, y));
      rows.push({ is: "held", n, act: acts.get(id) as Act, tie: tieOf(id), orderNotProven });
    }
  };
  const s1 = order(g1.map((a) => a.id));
  addHeld(s1, s1, (id) => (id === root ? null : { field: "terms", to: rowOf.get(root) as number })); // §8.2: the root's row has no tie
  const s2 = order([...g2.keys()]);
  addHeld(s2, s2, (id) => {
    const t = g2.get(id) as { field: string; to: string };
    return { field: t.field, to: rowOf.get(t.to) as number };
  });

  // Group 3: what they name, but `previous` and `prev`, first named by the first row in list order (§3.2, reading 7).
  // §8.3: an agreement named (a party; an entry of closing_pointer; an entry of relies_on that names held Terms) is a link.
  const g3 = new Map<string, { namedBy: number; field: string; form: string | null; agreement: boolean }>();
  for (const r of [...rows]) {
    if (r.is !== "held") continue;
    for (const x of namedBy(r.act)) {
      if (x.lights === "own" || g1ids.has(x.fp) || g2.has(x.fp) || g3.has(x.fp)) continue;
      const named = acts.get(x.fp);
      const agreement = (x.field === "parties" && x.part === "agreement") || x.field === "closing_pointer" || (x.field === "relies_on" && named !== undefined && isTermsAct(named));
      g3.set(x.fp, { namedBy: r.n, field: x.field, form: x.form, agreement });
    }
  }
  const s3 = order([...g3.keys()]);
  for (const id of s3) {
    const g = g3.get(id) as { namedBy: number; field: string; form: string | null; agreement: boolean };
    const n = rows.length + 1;
    if (g.agreement) rows.push({ is: "agreement", n, id, namedBy: g.namedBy, field: g.field });
    else if (acts.has(id)) {
      rowOf.set(id, n);
      const orderNotProven = s3.some((y) => y !== id && !proven(id, y));
      rows.push({ is: "held", n, act: acts.get(id) as Act, tie: { field: g.field, to: g.namedBy }, orderNotProven });
    } else {
      if (!g.form) throw new Error(`layers.json gives no form for a gap row in ${g.field}`);
      rows.push({ is: "gap", n, id, namedBy: g.namedBy, field: g.field, form: g.form });
    }
  }

  // §7: the word of each act on the list, from the verifier's answers alone.
  const words = new Map<string, Word>();
  for (const r of rows) {
    if (r.is !== "held") continue;
    const a = answers.acts[r.act.id];
    if (!a || !a.answers?.length || !a.signer) throw new Error(`no answer given for act ${r.act.id} (stand-ins.md, 2)`);
    words.set(r.act.id, lesser(a.answers.map((x) => wordOf(x.answer))));
  }
  const ag = answers.agreements[root];
  if (!ag) throw new Error(`no completion and ending answers given for ${root} (stand-ins.md, 2)`);
  wordOf(ag.completion.answer);
  wordOf(ag.ending.answer);
  for (const s of ag.sockets ?? []) wordOf(s.answer);
  for (const [, v] of Object.entries(answers.invoices)) wordOf(v);

  return { root, rootHeld: true, acts, answers, keepersRead, evidence, rows, words };
}

// ---------------------------------------------------------------- the big warning (the entry, §2 and §3)

const WARNING_FULL = [
  "[notice] ⚠ Agreements is not to be used bare.",
  "",
  "\"This version of agreements is not to be used bare.\"",
  "  Nobody, allegedly, 26 November 2026",
  "\"If agreements it’s always a cMIP\"",
  "  Nobody, allegedly, 28 November 2026",
  "",
  "In plain words (DubWeb):",
  "- Agreements gives the parts that rule books are written from. It is not one way of agreeing.",
  "- What an agreement does is always decided by the rule books, called cMIPs, that its Terms name.",
  "- Look next: which rule books these Terms name, and whether this app checked each one.",
  "- This notice is the same on every agreement. It is not a verdict on this one.",
  "",
  "Built on a draft (Agreements, draft 26), not a frozen core.",
  "",
  "[I have read this]  [Go to the act]",
  "(agreements-not-bare)",
];
const BARE_LINE = "These Terms name no rule book of their own for completing, ending or acting in the parties' names. Only the draft's defaults apply.";
const FOURTH_POINT = 11;

const emptySocket = (v: unknown) => v === undefined || v === null;
function isBare(R: Act): boolean {
  const powers = R.powers as unknown[] | undefined;
  const keeper = R.keeper as { socket?: unknown } | undefined;
  return emptySocket(R.completion) && emptySocket(R.condition) && (!powers || powers.length === 0) && (!keeper || emptySocket(keeper.socket));
}

function warningFull(R: Act): string[] {
  if (!isBare(R)) return [...WARNING_FULL];
  return [...WARNING_FULL.slice(0, FOURTH_POINT + 1), BARE_LINE, ...WARNING_FULL.slice(FOURTH_POINT + 1)];
}

/**
 * §3.3, §8.4: the full form until "I have read this", then the short form, its counts from R's socket answers.
 * The entry (§3): the full form "every time on bare Terms".
 */
function warning(item: Item, R: Act, reader: Reader): string[] {
  if (isBare(R) || !reader.hasRead) return warningFull(R);
  const sockets = item.answers.agreements[item.root].sockets;
  if (!sockets) throw new Error("the reader has read the warning, and no answer per socket of the Terms is given (§8.1; stand-ins.md, 2)");
  const named = sockets.filter((s) => s.cmip !== undefined);
  const w = (x: Word) => named.filter((s) => wordOf(s.answer) === x).length;
  const e = sockets.filter((s) => s.cmip === undefined && s.byDefault).length;
  const m = sockets.filter((s) => s.answer === "a header line not matching").length;
  return [
    `[notice] ⚠ Agreements is not to be used bare. ${named.length} rule books named: ${w("checked")} checked, ${w("unchecked")} unchecked, ${w("refused")} refused` +
      `${e ? `; ${e} sockets empty, by default` : ""}${m ? `; ${m} lines not matching` : ""}. A count says a rule book is named, never that it works. (agreements-not-bare)  [Read again]`,
  ];
}

// ---------------------------------------------------------------- §3.3, §8.4: the summary

const restsOn = (a: { under?: string; byDefault?: boolean }) => (a.under ? `under ${mspec(a.under)}` : a.byDefault ? "by default" : null);
const appText = (app: App) => {
  if (!app || typeof app.name !== "string" || typeof app.version !== "string") throw new Error("no app's name and version given (§8.1; stand-ins.md, 4)");
  return `${app.name} ${app.version}`;
};

/** §8.4: `1 keeper read` for one; `0 keepers read`, with no brackets, for none. */
function assembledLine(item: Item, app: App): string {
  const k = item.keepersRead.length;
  if (k === 0) return `assembled by ${appText(app)}, as far as I can see: 0 keepers read`;
  const keepers = item.keepersRead.map((x) => (x.position !== undefined ? `${x.name} at ${x.position}` : x.name)).join("; ");
  return `assembled by ${appText(app)}, as far as I can see: ${k} ${k === 1 ? "keeper" : "keepers"} read (${keepers})`;
}

const heldRows = (item: Item) => item.rows.filter((r): r is HeldRow => r.is === "held");

/** The rows of §3.3 that the summary and the open book share; a row is left out only where every count on it is 0 (§8.4). */
function countedRows(item: Item, ascii: boolean) {
  const R = item.acts.get(item.root) as Act;
  const held = heldRows(item);
  const onList = held.map((r) => r.act);
  const rowNumber = new Map(held.map((r) => [r.act.id, r.n]));
  const any = (counts: number[]) => counts.some((c) => c > 0);

  const lit = new Set<string>();
  for (const a of onList) for (const l of layersWith(a, item.acts)) lit.add(l);
  const layers = dotsText(lit, ascii);

  const ag = item.answers.agreements[item.root];
  const c = ag.completion;
  const cRest = restsOn(c);
  if (!cRest) throw new Error("the completion answer rests on neither a cMIP nor the default (stand-ins.md, 2)");
  const terms = `Terms: ${mact(R.id)}, signer ${mid(R.signer)}; completion: ${c.answer}, ${cRest}${c.reason ? `: ${c.reason}` : ""} (Agreements', as shown)`;

  const parties = (R.parties as Record<string, unknown>[]) ?? [];
  const spots = parties.filter((p) => "role" in p).length;
  const statements = onList.filter((a) => isStatementAct(a) && a.terms === item.root);
  const assents = statements.filter((s) => s.kind === "assent");
  const assentsNamingSpots = assents.filter((s) => typeof s.role === "number" && parties[s.role as number] !== undefined && "role" in parties[s.role as number]).length;
  const partiesRow = any([parties.length, spots, assentsNamingSpots]) ? `parties: ${parties.length}; spots: ${spots}, assents naming them: ${assentsNamingSpots}` : null;

  const count = (k: string) => statements.filter((s) => s.kind === k).length;
  const k7 = new Map<string, number>();
  for (const s of statements) {
    if (typeof s.kind === "object" && s.kind !== null) {
      const cm = (s.kind as { cmip: string }).cmip;
      k7.set(cm, (k7.get(cm) ?? 0) + 1);
    }
  }
  const k7sorted = [...k7].sort(([x], [y]) => (x < y ? -1 : x > y ? 1 : 0)); // §8.4: the order of the fingerprints' bytes
  const sCounts = [assents.length, count("counter_signature"), count("contest"), count("resolve"), ...k7sorted.map(([, n]) => n)];
  const statementsRow = any(sCounts)
    ? `statements: assent ${sCounts[0]}, counter_signature ${sCounts[1]}, contest ${sCounts[2]}, resolve ${sCounts[3]}${k7sorted.map(([cm, n]) => `, under ${mspec(cm)}: ${n}`).join("")}`
    : null;

  const invoices = onList.filter((a) => a.spec === "Money" && a.type === "Invoice");
  const receipts = onList.filter((a) => a.spec === "Money" && a.type === "Receipt");
  const ends = onList.filter((a) => a.spec === "Money" && a.type === "Invoice end");
  let invoicesRow: string | null = null;
  if (invoices.length > 0) {
    const answer = (id: string) => {
      const v = item.answers.invoices[id];
      if (v !== "settled" && v !== "not settled") throw new Error(`no settled or not settled given for invoice ${id} (stand-ins.md, 2)`);
      return v;
    };
    const notSettled = invoices.filter((i) => answer(i.id) === "not settled");
    const endsOf = (id: string) => ends.filter((e) => e.closes === id);
    const closed = notSettled.filter((i) => endsOf(i.id).length > 0).length;
    const forks = invoices.filter((i) => endsOf(i.id).length > 1).length;
    const lacking: { n: number; reason: string }[] = [];
    let q = 0;
    for (const inv of notSettled) {
      const settledBy = new Set(endsOf(inv.id).map((e) => e["settled by"]));
      const its = receipts.filter((r) => r.answers === inv.id || settledBy.has(r.id));
      let open = false;
      for (const r of its) {
        for (const a of item.answers.acts[r.id].answers) {
          if (!["pending", "unknown", "unchecked"].includes(a.answer)) continue;
          open = true;
          if (!a.reason) throw new Gap("what-is-lacking", `an answer ${a.answer} with no reason: §3.3 asks what is lacking, and nothing says what to print without one`);
          lacking.push({ n: rowNumber.get(r.id) as number, reason: a.reason });
        }
      }
      if (open) q++;
    }
    // §8.4: each distinct reason once, in the list's order, joined by "; ".
    const reasons: string[] = [];
    for (const x of lacking.sort((a, b) => a.n - b.n)) if (!reasons.includes(x.reason)) reasons.push(x.reason);
    const cannot = q > 0 ? `; of the not settled, ${q} this app could not check: ${reasons.join("; ")}` : "";
    invoicesRow = `invoices: ${invoices.length}: settled ${invoices.length - notSettled.length}, not settled ${notSettled.length} (Money's, as shown); of the not settled: closed ${closed}, with no invoice end ${notSettled.length - closed}; forks ${forks}${cannot}`;
  }
  const invoiceIds = new Set([...item.acts.values()].filter((a) => a.spec === "Money" && a.type === "Invoice").map((a) => a.id));
  const answeringNone = receipts.filter((r) => !invoiceIds.has(r.answers as string)).length;

  const e = ag.ending;
  const ending = `ending: ${e.answer}${e.reason ? `: ${e.reason}` : ""} (Agreements', ${R.clock !== undefined ? "per clock" : "as shown"})`;

  const words = [...item.words.values()];
  const nw = (w: Word) => words.filter((x) => x === w).length;
  const gaps = item.rows.filter((r) => r.is === "gap").length;
  const actsRow = `acts: ${held.length} held: ${nw("checked")} checked, ${nw("unchecked")} unchecked, ${nw("refused")} refused; ${gaps} named, not held`;

  return { R, layers, terms, partiesRow, statementsRow, invoicesRow, receipts, answeringNone, ending, actsRow };
}

export function summaryText(item: Item, app: App, reader: Reader, ascii = false): string {
  if (!item.rootHeld) {
    // §8.5, whole. No warning: nothing of Agreements is shown.
    return [
      dotsText(new Set(), ascii),
      `nothing held for ${mact(item.root)}, as far as I can see`,
      "acts: 0 held; 0 named, not held",
      assembledLine(item, app),
    ].join("\n") + "\n";
  }
  if (!reader || typeof reader.hasRead !== "boolean") throw new Error("no reader given (§8.1; stand-ins.md, 4)");
  const x = countedRows(item, ascii);
  const lines = [...warning(item, x.R, reader), x.layers, x.terms];
  if (x.partiesRow) lines.push(x.partiesRow);
  if (x.statementsRow) lines.push(x.statementsRow);
  if (x.invoicesRow) lines.push(x.invoicesRow);
  if (x.receipts.length > 0) lines.push(`receipts: ${x.receipts.length}; answering no invoice held: ${x.answeringNone}`);
  lines.push(x.ending, x.actsRow, assembledLine(item, app));
  return lines.join("\n") + "\n";
}

// ---------------------------------------------------------------- §4, §8.2, §8.3: the list screen

const NO_ROUTE_TODAY = new Set(["Bake", "specification", "Encryption key", "Vow"]); // the header's routes table, "none today"

/** §8.2's <kind>. */
function kindText(a: Act): string {
  if (a.spec === "Agreements" && a.type === "Terms") return "Agreements, Terms";
  if (a.spec === "Agreements" && a.type === "Statement") {
    return typeof a.kind === "string" ? `Agreements, Statement, ${a.kind}` : `Agreements, Statement, under ${mspec((a.kind as { cmip: string }).cmip)}`;
  }
  if (a.spec === "Money") return `Money, ${a.type}`;
  if (a.spec === "Envelopes" && kindOf(a) === "specification") return "Development, specification";
  if (a.spec === "Envelopes") return `Envelopes, ${a.type}`;
  if (isFingerprint(a.spec)) return `${mspec(a.spec)}, type ${a.type}`; // §8.2: a stand-in, DubWeb's, until the header gives C3's form
  // §8.2: an act of Identity or Text: the layer's name, ", ", the type's name, both from layers.json's first table.
  const row = OWN.find((r) => r.spec === a.spec && r.names && r.type === a.type);
  if (!row || !row.layer) throw new Gap("kind-of-a-text-act", `an act of ${a.spec} of type ${JSON.stringify(a.type)}: layers.json's first table names no such type, and §8.2 takes the type's name from it`);
  return `${row.layer}, ${row.type}`;
}

/** §8.2: one answer is `<the answer>[ under <mspec> | by default][, <qualifier>][: <reason>]`. */
function answerText(a: Answer): string {
  const rest = restsOn(a);
  return `${a.answer}${rest ? ` ${rest}` : ""}${a.qualifier ? `, ${a.qualifier}` : ""}${a.reason ? `: ${a.reason}` : ""}`;
}

function answersText(given: Answer[], word: Word): string {
  if (given.length === 1) {
    const a = given[0];
    if (a.answer !== word) return answerText(a);
    // §8.2: "Where the answer is the word itself, it is not said twice: `unchecked: rail Module not held`."
    if (!a.reason || restsOn(a) || a.qualifier) throw new Gap("answer-is-the-word-with-more", `the answer is the word ${word}, ${a.reason ? "with what it rests on or a qualifier" : "with no reason"}: §8.2's one example has a reason alone`);
    return a.reason;
  }
  // §8.2: two answers, `Money's: <answer>; Agreements': <answer>`, each in the one-answer form.
  const money = given.filter((x) => x.layer === "Money"), agreements = given.filter((x) => x.layer === "Agreements");
  if (given.length !== 2 || money.length !== 1 || agreements.length !== 1) throw new Error("two answers are Money's and Agreements', each marked with its layer (§7; stand-ins.md, 2)");
  return `Money's: ${answerText(money[0])}; Agreements': ${answerText(agreements[0])}`;
}

export function listRows(item: Item, ascii = false): string[] {
  if (!item.rootHeld) return []; // §8.5: "The list has no rows."
  const out: string[] = [];
  for (const r of item.rows) {
    if (r.is === "gap") {
      const shown = r.form === "mspec" ? mspec(r.id) : mact(r.id);
      out.push(`${r.n}  named by row ${r.namedBy}, in ${r.field}: ${shown}; not held, as far as I can see`);
      continue;
    }
    if (r.is === "agreement") {
      out.push(`${r.n}  ${dotsText(new Set(["Agreements"]), ascii)}  agreement ${mact(r.id)}: its own item  named by row ${r.namedBy}, in ${r.field}`);
      continue;
    }
    const a = r.act;
    const given = item.answers.acts[a.id];
    const word = item.words.get(a.id) as Word;
    const signer = given.signer === "checked" ? "checked" : `unchecked: ${given.signer.unchecked}`;
    let line = `${r.n}  ${dotsText(layersWith(a, item.acts), ascii)}  ${kindText(a)}  ${mact(a.id)}  signer ${mid(a.signer)}, ${signer}  ${word}: ${answersText(given.answers, word)}`;
    if (r.tie) line += `  tied by ${r.tie.field} to row ${r.tie.to}`;
    if (r.orderNotProven) line += "  order not proven";
    if (NO_ROUTE_TODAY.has(kindOf(a))) line += "  text: none: no route";
    const clock = item.evidence.filter((x) => x.act === a.id && x.termsClock);
    const other = item.evidence.filter((x) => x.act === a.id && !x.termsClock);
    if (clock.length > 1 || other.length > 1) throw new Gap("several-labels-on-a-row", `${clock.length} anchorings to the Terms' clock and ${other.length} pieces of this reader's evidence name row ${r.n}: §8.2's row has one place for each`);
    if (clock.length === 1) {
      if (typeof clock[0].time !== "string") throw new Error("an anchoring to the Terms' clock comes without its time (stand-ins.md, 3)");
      line += `  ${clock[0].time}, per clock`;
      if (clock[0].clockOrder) line += `  ${clock[0].clockOrder}, per clock`;
    }
    if (!item.keepersRead.some((k) => k.holds.includes(a.id))) line += "  held here only";
    if (other.length === 1) {
      if (typeof other[0].says !== "string") throw new Error("a piece of this reader's evidence comes without what it says (stand-ins.md, 3)");
      line += `  this reader's evidence, ${other[0].source}: ${other[0].says}`;
    }
    out.push(line);
  }
  return out;
}

// ---------------------------------------------------------------- §3.6, §8.6: the open book

export function openBook(item: Item, app: App, ascii = false): string {
  if (!item.rootHeld) throw new Gap("open-book-of-an-empty-page", "§8.5 gives the empty page's summary and list, §8.6 an open book over held Terms; an open book over no act held is given by neither");
  const x = countedRows(item, ascii);
  const lines = [...warningFull(x.R), x.layers, x.terms];
  if (x.partiesRow) lines.push(x.partiesRow);
  if (x.statementsRow) lines.push(x.statementsRow);
  if (x.invoicesRow) lines.push(x.invoicesRow);
  if (x.receipts.length > 0) {
    lines.push(`receipts: ${x.receipts.length}`);
    const units = new Map<string, { value: number; count: number }>();
    for (const r of x.receipts) {
      const amount = r.amount as { unit: string; value: number } | undefined;
      if (!amount || typeof amount.value !== "number") throw new Error(`receipt ${r.id} carries no amount in the decoded form of stand-in 1`);
      const u = units.get(amount.unit) ?? { value: 0, count: 0 };
      units.set(amount.unit, { value: u.value + amount.value, count: u.count + 1 });
    }
    if (units.size > 1) throw new Gap("open-book-several-units", `${units.size} units: §8.6 gives one line "for each unit", and no order between them`);
    for (const [unit, u] of units) lines.push(`received: ${u.value} ${mact(unit)}, in ${u.count} receipts, summed by ${appText(app)}`);
  }
  lines.push(x.ending, assembledLine(item, app));
  return lines.join("\n") + "\n";
}
