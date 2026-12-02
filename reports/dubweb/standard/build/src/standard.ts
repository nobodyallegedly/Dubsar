// The shared standard's library: layer dots, the item, the list screen.
// Built to reports/dubweb/standard/layers-and-items.md, draft 3, read at Dubsar main 5deb41c.
// Built on drafts, not a frozen core: Agreements draft 26 (bbcdb0a0), Money draft 15 third pass (31cdcbf0),
// the header draft 2 (833b5755), each file's SHA-256 checked.
// This version of agreements is not to be used bare. Big warning needs to be placed on it. (Nobody, allegedly.)
//
// Pure functions: no clock, no network, no storage, no randomness. The same input gives the same text.
// The library verifies nothing: every answer comes in (stand-ins.md, 2). Acts come in decoded (stand-ins.md, 1).
// Keepers read and evidence come in with their source's name (stand-ins.md, 3).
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
export type Answers = {
  acts: Record<string, ActAnswers>;
  agreements: Record<string, { completion: AgreementAnswer; ending: AgreementAnswer }>;
  invoices: Record<string, string>;
};
export type KeeperRead = { name: string; position?: string };
export type Evidence = { source: string; termsClock: boolean; kind: string; act: string; time?: string; position?: string };
type Word = "checked" | "unchecked" | "refused";

type Row =
  | { held: true; n: number; act: Act; tie: { field: string; to: number } | null; orderNotProven: boolean }
  | { held: false; n: number; id: string; namedBy: number; field: string };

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
type OwnRow = { spec: string; type?: string; media?: string; layer: string | null };
type FieldRow = { words: string; acts: string[]; field: string; part: string | null; when: string | null; lights: string };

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
              else out.push({ field, part: "sort K7", value: v });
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

function rowFor(act: Act, kind: string, n: Naming): FieldRow {
  const when =
    n.field === "payee" ? (act.for !== undefined && act.for === act.payee ? "for holds the same bytes" : "no for holds the same bytes")
    : n.field === "spec" ? "names a cMIP"
    : null;
  const row = FIELDS.find(
    (r) => r.field === n.field && r.part === n.part && (r.acts.includes(kind) || r.acts.includes("*")) && r.when === when,
  );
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

type Named = { field: string; part: string | null; fp: string; lights: string };

/** Every act or specification the act names, field by field, in the act's own order of fields. */
function namedBy(act: Act): Named[] {
  const kind = kindOf(act);
  const out: Named[] = [];
  for (const n of partsOf(act)) {
    const row = rowFor(act, kind, n);
    if (row.lights === "none") continue;
    for (const fp of fingerprintsIn(n.value)) out.push({ field: n.field, part: n.part, fp, lights: row.lights });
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
    if (row.lights === "own" || row.lights === "none") continue;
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

/** §2.6, for one act on its own: an unfixed field lights nothing, since no act is held beside it. */
export function layersOf(act: Act): Set<string> {
  return layersWith(act, new Map());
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

// ---------------------------------------------------------------- §3.1, §3.2: the item

export function itemOf(root: string, actsHeld: Act[], answers: Answers, keepersRead: KeeperRead[], evidence: Evidence[]): Item {
  const acts = new Map<string, Act>();
  for (const a of actsHeld) {
    if (!isFingerprint(a.id)) throw new Error(`act id is not 64 hexadecimal characters: ${a.id}`);
    layersOf(a); // every field listed, or the tests stop
    acts.set(a.id, a);
  }
  const R = acts.get(root);
  const empty: Item = { root, rootHeld: false, acts, answers, keepersRead, evidence, rows: [], words: new Map() };
  if (!R || !(R.spec === "Agreements" && R.type === "Terms")) return empty;

  const isStatement = (a: Act) => a.spec === "Agreements" && a.type === "Statement";
  const isTerms = (a: Act) => a.spec === "Agreements" && a.type === "Terms";
  const isMoney = (a: Act, t: string) => a.spec === "Money" && a.type === t;

  // Group 1: the agreement's acts.
  const g1 = [R, ...actsHeld.filter((a) => isStatement(a) && a.terms === root)];
  const g1ids = new Set(g1.map((a) => a.id));

  // Group 2: acts standing on it, each with the field that puts it there (§3.2's order of rules).
  const g2 = new Map<string, { field: string; to: string }>();
  for (const a of actsHeld) if (isMoney(a, "Invoice") && g1ids.has(a.serves as string)) g2.set(a.id, { field: "serves", to: a.serves as string });
  const invoices2 = new Set(g2.keys());
  for (const a of actsHeld) if (!g2.has(a.id) && isMoney(a, "Receipt") && invoices2.has(a.answers as string)) g2.set(a.id, { field: "answers", to: a.answers as string });
  for (const a of actsHeld) if (!g2.has(a.id) && isMoney(a, "Invoice end") && invoices2.has(a.closes as string)) g2.set(a.id, { field: "closes", to: a.closes as string });
  for (const a of actsHeld) if (!g1ids.has(a.id) && !g2.has(a.id) && a.for === root) g2.set(a.id, { field: "for", to: root });
  for (const a of actsHeld) {
    if (g1ids.has(a.id) || g2.has(a.id) || !(isTerms(a) || isStatement(a))) continue;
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
  const order = (ids: string[]): string[] => {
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

  const rows: Row[] = [];
  const rowOf = new Map<string, number>();
  const addHeld = (ids: string[], section: string[], tieOf: (id: string) => { field: string; to: number } | null) => {
    for (const id of ids) {
      const n = rows.length + 1;
      rowOf.set(id, n);
      const orderNotProven = section.some((y) => y !== id && !proven(id, y));
      rows.push({ held: true, n, act: acts.get(id) as Act, tie: tieOf(id), orderNotProven });
    }
  };
  const s1 = order(g1.map((a) => a.id));
  addHeld(s1, s1, (id) => (id === root ? null : { field: "terms", to: rowOf.get(root) as number }));
  const s2 = order([...g2.keys()]);
  addHeld(s2, s2, (id) => {
    const t = g2.get(id) as { field: string; to: string };
    return { field: t.field, to: rowOf.get(t.to) as number };
  });

  // Group 3: what they name, but `previous` and `prev`, first named by the first row in list order.
  const g3 = new Map<string, { namedBy: number; field: string }>();
  for (const r of [...rows]) {
    if (!r.held) continue;
    for (const x of namedBy(r.act)) {
      if (x.lights === "own" || g1ids.has(x.fp) || g2.has(x.fp) || g3.has(x.fp)) continue;
      const named = acts.get(x.fp);
      const namesAnAgreement = (r.act.spec === "Agreements" && r.act.type === "Terms" && (x.field === "closing_pointer" || (x.field === "parties" && x.part === "agreement"))) || (named !== undefined && isTerms(named));
      if (namesAnAgreement) throw new Gap("agreement-named-in-an-item", `row ${r.n} names an agreement in ${x.field}; §3.2: "shown as a link to its own item, never folded in", in no row form the spec gives`);
      g3.set(x.fp, { namedBy: r.n, field: x.field });
    }
  }
  const s3 = order([...g3.keys()]);
  for (const id of s3) {
    const g = g3.get(id) as { namedBy: number; field: string };
    const n = rows.length + 1;
    if (acts.has(id)) {
      rowOf.set(id, n);
      const orderNotProven = s3.some((y) => y !== id && !proven(id, y));
      rows.push({ held: true, n, act: acts.get(id) as Act, tie: { field: g.field, to: g.namedBy }, orderNotProven });
    } else rows.push({ held: false, n, id, namedBy: g.namedBy, field: g.field });
  }

  // §7: the word of each act on the list, from the verifier's answers alone.
  const words = new Map<string, Word>();
  for (const r of rows) {
    if (!r.held) continue;
    const a = answers.acts[r.act.id];
    if (!a || !a.answers?.length || !a.signer) throw new Error(`no answer given for act ${r.act.id} (stand-ins.md, 2)`);
    words.set(r.act.id, lesser(a.answers.map((x) => wordOf(x.answer))));
  }
  const ag = answers.agreements[root];
  if (!ag) throw new Error(`no completion and ending answers given for ${root} (stand-ins.md, 2)`);
  wordOf(ag.completion.answer);
  wordOf(ag.ending.answer);
  for (const [, v] of Object.entries(answers.invoices)) wordOf(v);

  return { root, rootHeld: true, acts, answers, keepersRead, evidence, rows, words };
}

// ---------------------------------------------------------------- the big warning (the entry, §2)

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

/** The full form (the entry, §2). The short form needs to know the reader pressed "I have read this", which no input carries (gaps.md). */
function warning(R: Act): string[] {
  if (!isBare(R)) return [...WARNING_FULL];
  return [...WARNING_FULL.slice(0, FOURTH_POINT + 1), BARE_LINE, ...WARNING_FULL.slice(FOURTH_POINT + 1)];
}

// ---------------------------------------------------------------- §3.3: the summary

const restsOn = (a: { under?: string; byDefault?: boolean }) => (a.under ? `under ${mspec(a.under)}` : a.byDefault ? "by default" : null);

export function summaryText(item: Item, ascii = false): string {
  if (!item.rootHeld) throw new Gap("empty-page", `§5 asks for "nothing held, as far as I can see", never "no agreement", but §3.3 gives no summary for a root not held`);
  const R = item.acts.get(item.root) as Act;
  const held = item.rows.filter((r) => r.held) as Extract<Row, { held: true }>[];
  const onList = held.map((r) => r.act);
  const lines = warning(R);

  const lit = new Set<string>();
  for (const a of onList) for (const l of layersWith(a, item.acts)) lit.add(l);
  lines.push(dotsText(lit, ascii));

  const ag = item.answers.agreements[item.root];
  const c = ag.completion;
  const cRest = restsOn(c);
  if (!cRest) throw new Error("the completion answer rests on neither a cMIP nor the default (stand-ins.md, 2)");
  lines.push(`Terms: ${mact(R.id)}, signer ${mid(R.signer)}; completion: ${c.answer}, ${cRest}${c.reason ? `: ${c.reason}` : ""} (Agreements', as shown)`);

  const parties = (R.parties as Record<string, unknown>[]) ?? [];
  const spots = parties.filter((p) => "role" in p).length;
  const statements = onList.filter((a) => a.spec === "Agreements" && a.type === "Statement" && a.terms === item.root);
  const assents = statements.filter((s) => s.kind === "assent");
  const assentsNamingSpots = assents.filter((s) => typeof s.role === "number" && parties[s.role as number] !== undefined && "role" in parties[s.role as number]).length;
  if (parties.length > 0) lines.push(`parties: ${parties.length}; spots: ${spots}, assents naming them: ${assentsNamingSpots}`);

  if (assents.length > 0) {
    const count = (k: string) => statements.filter((s) => s.kind === k).length;
    const k7 = new Map<string, number>();
    for (const s of statements) {
      if (typeof s.kind === "object" && s.kind !== null) {
        const cm = (s.kind as { cmip: string }).cmip;
        k7.set(cm, (k7.get(cm) ?? 0) + 1);
      }
    }
    if (k7.size > 1) throw new Gap("two-k7-cmips", "§3.3 gives one part per cMIP, but no order between the parts");
    const parts = [...k7].map(([cm, n]) => `, under ${mspec(cm)}: ${n}`).join("");
    lines.push(`statements: assent ${assents.length}, counter_signature ${count("counter_signature")}, contest ${count("contest")}, resolve ${count("resolve")}${parts}`);
  }

  const invoices = onList.filter((a) => a.spec === "Money" && a.type === "Invoice");
  const receipts = onList.filter((a) => a.spec === "Money" && a.type === "Receipt");
  const ends = onList.filter((a) => a.spec === "Money" && a.type === "Invoice end");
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
    const lacking: string[] = [];
    let q = 0;
    for (const inv of notSettled) {
      const settledBy = new Set(endsOf(inv.id).map((e) => e["settled by"]));
      const its = receipts.filter((r) => r.answers === inv.id || settledBy.has(r.id));
      const open = its.flatMap((r) => item.answers.acts[r.id].answers).filter((a) => ["pending", "unknown", "unchecked"].includes(a.answer));
      if (open.length === 0) continue;
      q++;
      for (const a of open) {
        if (!a.reason) throw new Gap("what-is-lacking", `an answer ${a.answer} with no reason: §3.3 asks what is lacking`);
        if (!lacking.includes(a.reason)) lacking.push(a.reason);
      }
    }
    if (lacking.length > 1) throw new Gap("several-things-lacking", "§3.3 gives one <what is lacking>, and no way to join several");
    const cannot = q > 0 ? `; of the not settled, ${q} this app could not check: ${lacking[0]}` : "";
    lines.push(`invoices: ${invoices.length}: settled ${invoices.length - notSettled.length}, not settled ${notSettled.length} (Money's, as shown); of the not settled: closed ${closed}, with no invoice end ${notSettled.length - closed}; forks ${forks}${cannot}`);
  }
  if (receipts.length > 0) {
    const invoiceIds = new Set([...item.acts.values()].filter((a) => a.spec === "Money" && a.type === "Invoice").map((a) => a.id));
    const answeringNone = receipts.filter((r) => !invoiceIds.has(r.answers as string)).length;
    lines.push(`receipts: ${receipts.length}; answering no invoice held: ${answeringNone}`);
  }

  const e = ag.ending;
  lines.push(`ending: ${e.answer}${e.reason ? `: ${e.reason}` : ""} (Agreements', ${R.clock !== undefined ? "per clock" : "as shown"})`);

  const words = [...item.words.values()];
  const n = (w: Word) => words.filter((x) => x === w).length;
  const gaps = item.rows.filter((r) => !r.held).length;
  lines.push(`acts: ${held.length} held: ${n("checked")} checked, ${n("unchecked")} unchecked, ${n("refused")} refused; ${gaps} named, not held`);

  if (item.keepersRead.length === 0) throw new Gap("no-keeper-read", "§3.3's last line gives the keepers read in brackets, and no form for none");
  const keepers = item.keepersRead.map((k) => (k.position !== undefined ? `${k.name} at ${k.position}` : k.name)).join("; ");
  lines.push(`assembled by <app> <version>, as far as I can see: ${item.keepersRead.length} keepers read (${keepers})`);
  return lines.join("\n") + "\n";
}

// ---------------------------------------------------------------- §4: the list screen

const NO_ROUTE_TODAY = new Set(["Bake", "specification", "Encryption key", "Vow"]); // the header's routes table, "none today"

function kindText(a: Act): string {
  if (a.spec === "Agreements" && a.type === "Terms") return "Agreements, Terms";
  if (a.spec === "Agreements" && a.type === "Statement") {
    return typeof a.kind === "string" ? `Agreements, Statement, ${a.kind}` : `Agreements, Statement, under ${mspec((a.kind as { cmip: string }).cmip)}`;
  }
  if (a.spec === "Money") return `Money, ${a.type}`;
  if (a.spec === "Envelopes" && kindOf(a) === "specification") return "Development, specification";
  if (a.spec === "Envelopes") return `Envelopes, ${a.type}`;
  return "<kind, as the header's C3>"; // Identity and Text carry no header lines; a cMIP's act type: gaps.md
}

export function listRows(item: Item, ascii = false): string[] {
  if (!item.rootHeld) throw new Gap("empty-page", `§5 asks for "nothing held, as far as I can see", never "no agreement", but §4 gives no list for a root not held`);
  const out: string[] = [];
  for (const r of item.rows) {
    if (!r.held) {
      out.push(`${r.n}  named by row ${r.namedBy}, in ${r.field}: <fingerprint>; not held, as far as I can see`);
      continue;
    }
    const a = r.act;
    const ev = item.evidence.filter((x) => x.act === a.id);
    if (ev.some((x) => x.termsClock)) throw new Gap("clock-on-a-row", `§3.5 places "<time>, per clock" and "first, per clock" on the row; §4.2's row has no place for them`);
    if (ev.length) throw new Gap("evidence-label", "§4.2's row ends with <evidence label>, whose text the spec does not give");
    const given = item.answers.acts[a.id];
    if (given.answers.length > 1) throw new Gap("two-answers-on-a-row", `§7: both answers follow the word, "each under its layer's name"; the form of that, and what stands between the two, are not given`);
    const ans = given.answers[0];
    if (ans.qualifier) throw new Gap("qualifier-on-a-row", "§7 puts the qualifier after the answer; §4.2 and §4.4 give no form for it on a row");
    const rest = restsOn(ans);
    const answerText = `${ans.answer}${rest ? ` ${rest}` : ""}${ans.reason ? `: ${ans.reason}` : ""}`;
    const signer = given.signer === "checked" ? "checked" : `unchecked: ${given.signer.unchecked}`;
    const tie = r.tie ? `tied by ${r.tie.field} to row ${r.tie.to}` : "tied by <field> to <row n>";
    let line = `${r.n}  ${dotsText(layersWith(a, item.acts), ascii)}  ${kindText(a)}  ${mact(a.id)}  signer ${mid(a.signer)}, ${signer}  ${item.words.get(a.id)}: ${answerText}  ${tie}`;
    if (r.orderNotProven) line += "  order not proven";
    if (NO_ROUTE_TODAY.has(kindOf(a))) line += "  text: none: no route";
    out.push(line);
  }
  return out;
}

// ---------------------------------------------------------------- §3.6: the open book

export function openBook(item: Item): string {
  void item;
  throw new Gap("open-book", `§3.6: "§3.3's rows as counts only": which rows, and in what form, are not given`);
}
