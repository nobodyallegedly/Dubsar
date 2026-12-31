"""Checks layers.json against the MIR as pinned, field by field, and reports. A check, not a fix.

Run from Dubsar's root:  python3 reports/dubweb/standard/check_layers.py <path to MIR.md>
Python 3.9 or later, standard library only. It reads layers.json beside it and changes nothing there.
It prints the MIR's sha256, then the report, and writes the report to check-layers-output.md beside it.

The text is MOR's docs/mir/next/MIR.md at commit dcde58a7 (PINS.md); any other is refused by its
sha256. Fetch it outside this repository, by the commit's full id: GitHub refuses the short one.
  git init mor
  git -C mor fetch --depth 1 https://github.com/nobodyallegedly/MOR.git dcde58a7150de1757c5a1a4db41133a91279ad3e
  git -C mor show FETCH_HEAD:docs/mir/next/MIR.md > MIR.md

What it checks, both ways, so that neither side holds what the other lacks:
- types: the headings "### Type <n>, <Name>" of the six parts, against `types`, by number and name;
- fields: each type's payload fields, and those of an act's outside and inside, against `fields`, by
  number; a row whose field is null says its type has no payload field, and that is checked too;
- tasks: the frame's table of tasks, against `tasks`, by number, layer and name.
It then lists each field whose name in the file is not the text's: wording to read, not a fault.
A field's name is its cell in the table; in Agreements and Development, whose payloads are written
in CDDL, it is the first word of the comment beside the field.

What it does not check: what a field lights. That is the spec's reading (layers-and-items.md, §2.6),
not the text's. Nor does it read a row's other words (holds, form, when, words), or places, ownLayer,
declarations, headerLines and kindLines.

Exit code: 0, no mismatch; 1, at least one; 2, stopped before checking.
"""
import datetime
import hashlib
import json
import re
import shlex
import sys
from collections import Counter
from itertools import accumulate
from pathlib import Path

COMMIT, MIR_FILE, SHA_BEGINS = "dcde58a7", "docs/mir/next/MIR.md", "f2360d96"
TYPES_EXPECTED, ROWS_EXPECTED, TASKS_EXPECTED = 25, 129, 16
PARTS = ["Identity", "Text", "Envelopes", "Money", "Agreements", "Development"]
CDDL_PARTS = ["Agreements", "Development"]  # payloads written in CDDL; the other four parts use tables
EMPTY = "The payload is an empty map"
HERE = Path(__file__).resolve().parent


def stop(why):
    """Ends the run before anything is checked or written."""
    print(f"Stopped: {why}.", file=sys.stderr)
    sys.exit(2)


def only(found, what):
    """The one line that holds a marker. None, or several, and the text is not laid out as this script reads it."""
    if len(found) != 1:
        stop(f"the text has {what} on {len(found)} lines, not on one")
    return found[0]


def say(key):
    """A key in words: ("Identity", 1, 4) is Identity, type 1, field 4."""
    if key[0] == "task":
        return " ".join(["Task", *map(str, key[1:])])
    words = f"Frame, {key[1]}" if key[0] == "frame" else f"{key[0]}, type {key[1]}"
    return words + (f", field {key[2]}" if len(key) > 2 and key[2] is not None else "")


class Pin:
    """What the text gives. types, fields and tasks are {key: (name, line)}, in the text's order."""

    def __init__(self, text):
        self.lines = [""] + text.removesuffix("\n").split("\n")  # lines[n] is the text's line n
        self.fenced = [count % 2 == 1 for count in accumulate(line.startswith("```") for line in self.lines)]
        self.headings = [n for n, line in enumerate(self.lines) if re.match("#+ ", line) and not self.fenced[n]]
        self.types, self.fields, self.tasks = {}, {}, {}
        self.comments = {}  # {field: the CDDL comment beside it, whole}
        self.empty = {}     # {type: the line that says its payload is empty}
        self.retired = {}   # {field or task: the line that says its number is not written, or not given}
        self.opens = {}     # {part, type, side of the frame, or the tasks: the line it opens at}

        starts = [self.heading(f"# {part}") for part in PARTS]
        ends = [start - 1 for start in starts[1:]] + [len(self.lines) - 1]
        self.parts = {"frame": (1, starts[0] - 1), **dict(zip(PARTS, zip(starts, ends)))}
        self.opens.update({(part,): first for part, (first, _) in self.parts.items()})

        self.read_frame()
        self.read_tasks()
        for n in self.headings:
            if found := re.fullmatch(r"### Type (\d+), (.+)", self.lines[n]):
                self.read_type((self.part_at(n), int(found[1])), found[2], n)

    def heading(self, words):
        return only([n for n in self.headings if self.lines[n] == words], f'the heading "{words}"')

    def under(self, heading):
        """The lines under a heading, to the next heading of any level."""
        return range(heading + 1, next((n for n in self.headings if n > heading), len(self.lines)))

    def part_at(self, n):
        return next(part for part, (first, last) in self.parts.items() if first <= n <= last)

    def add(self, table, key, name, n):
        if key in table:
            stop(f"the text gives {say(key)} twice, on lines {table[key][1]} and {n}")
        table[key] = (name, n)

    def retire(self, key, words, n):
        if not words.startswith(("not written", "not given")):
            stop(f"line {n} gives {say(key)} no name, and does not say that the number is not written")
        self.retired[key] = n

    def rows(self, span):
        """The rows of a numbered table: each number its first cell gives, the other cells, the line."""
        for n in span:
            if not self.lines[n].startswith("|"):
                continue
            first, *cells = (cell.strip() for cell in self.lines[n].strip("|").split("|"))
            if first in ("field", "number") or not first.strip("-"):
                continue  # the table's head, and the rule under it
            if not re.fullmatch(r"\d+(, \d+)*|\d+ to \d+", first):  # "9", "7, 8" or "5 to 9"
                stop(f"line {n} is a table row that does not begin with a number")
            numbers = [int(number) for number in re.findall(r"\d+", first)]
            for number in range(numbers[0], numbers[1] + 1) if " to " in first else numbers:
                yield number, cells, n

    def read_table(self, owner, span):
        for number, cells, n in self.rows(span):
            if cells[0]:
                self.add(self.fields, (*owner, number), cells[0], n)
            else:
                self.retire((*owner, number), cells[1], n)

    def read_cddl(self, owner, span):
        for n in span:
            code, _, comment = self.lines[n].partition(";")
            if not self.fenced[n] or "=>" not in code:
                continue
            found = re.fullmatch(r" +(?:\? )?(\d+) => .*", code)
            if not found:
                stop(f"line {n} is a CDDL field that does not begin with a number")
            key = (*owner, int(found[1]))
            self.comments[key] = comment.strip()
            self.add(self.fields, key, re.match(r"[^\s:;,]*", self.comments[key])[0], n)

    def read_type(self, key, name, n):
        self.add(self.types, key, name, n)
        self.opens[key] = n
        (self.read_cddl if key[0] in CDDL_PARTS else self.read_table)(key, self.under(n))
        if not any(field[:2] == key for field in self.fields):
            # No field found is not proof that there is none: the text must say so itself.
            self.empty[key] = only([k for k in self.under(n) if self.lines[k].startswith(EMPTY)],
                                   f'no field under line {n}, {say(key)}, and "{EMPTY}"')

    def read_frame(self):
        span = self.under(self.heading("### The shape of an act"))
        for side in ("outside", "inside"):
            words = f"The {side} is a map with these fields"
            self.opens["frame", side] = only([n for n in span if self.lines[n].startswith(words)], f'"{words}"')
        outside, inside = self.opens["frame", "outside"], self.opens["frame", "inside"]
        self.read_table(("frame", "outside"), range(outside, inside))
        self.read_table(("frame", "inside"), range(inside, span.stop))

    def read_tasks(self):
        self.opens[("task",)] = self.heading("## 6. Sockets")
        for number, (layer, name), n in self.rows(self.under(self.opens[("task",)])):
            if layer:
                self.add(self.tasks, ("task", number), f"{layer}, {name}", n)
            else:
                self.retire(("task", number), name, n)

    def look(self, key):
        """Where to look in the pin for something the file has and the pin has not."""
        if key in self.retired:
            return f"the pin says that number is not written, or not given (MIR line {self.retired[key]})"
        owner = key[:-1]
        while owner and owner not in self.opens:
            owner = owner[:-1]
        return f"the pin gives none under MIR line {self.opens[owner]}" if owner else "the pin has no such part"

    def set_aside(self, wanted):
        """A sentence on the numbers a table gives only to say they are not written; none, no sentence."""
        by_line = {}
        for key, n in self.retired.items():
            if wanted(key):
                by_line.setdefault((key[:-1], n), []).append(str(key[-1]))
        rows = [f"{say(owner)}: {', '.join(numbers)} (MIR line {n})" for (owner, n), numbers in by_line.items()]
        return [f"Not counted, since the pin says these numbers are not written, or not given: {'; '.join(rows)}."
                ] if rows else []


def one_sided(given, rows, array, pin):
    """What only the pin has, then what only the file has. given: {key: (name, line)}; rows: [(key, name)]."""
    held = dict(rows)
    return [f'{say(key)}, "{name}" (MIR line {line}): no row in `{array}`.'
            for key, (name, line) in given.items() if key not in held] + \
           [f'{say(key)}, "{name}": a row in `{array}`, and {pin.look(key)}.'
            for key, name in held.items() if key not in given]


def repeated(given, keys, array, parts=None):
    """What the file has more than once. A field may have several rows, each for another of its parts."""
    return [f"{say(key)} (MIR line {given[key][1]}): {times} rows in `{array}` for the same thing."
            for (key, _), times in Counter(zip(keys, parts or [None] * len(keys))).items()
            if times > 1 and key in given]


def renamed(given, rows, pin):
    """What stands on both sides under two names."""
    found = []
    for key, name in dict.fromkeys(rows):
        if key in given and given[key][0] != name:
            comment = f' The comment there: "{pin.comments[key]}"' if key in pin.comments else ""
            found.append(f'{say(key)} (MIR line {given[key][1]}): "{given[key][0]}" in the pin, '
                         f'"{name}" in the file.{comment}')
    return found


def unexpected(count, expected, what):
    return [f"{count} {what}, where {expected} are expected."] if count != expected else []


# Each check returns its title, what it says of both sides, its one line where nothing is found, and its faults.

def check_counts(pin, file):
    rows = [(row["layer"], row["type"], row["field"]) for row in file["fields"]]
    table = ["| part | lines of the MIR | types, pin | rows in `types` | fields, pin | rows in `fields` |",
             "| --- | --- | --- | --- | --- | --- |"]
    for part, (first, last) in pin.parts.items():
        counts = [sum(key[0] == part for key in pin.types), sum(row["layer"] == part for row in file["types"]),
                  sum(key[0] == part for key in pin.fields), sum(key[0] == part for key in rows)]
        table.append(f"| {part} | {first} to {last} | " + " | ".join(map(str, counts)) + " |")
    table.append(f"| all | 1 to {last} | {len(pin.types)} | {len(file['types'])} | {len(pin.fields)} | {len(rows)} |")
    unnumbered = sum(row[2] is None for row in rows)
    several = [say(key) for key, times in Counter(rows).items() if times > 1]
    return ("Counts",
            ["\n".join(table),
             f"`fields` has {len(rows)} rows ({ROWS_EXPECTED} expected): {len(rows) - unnumbered} with a field number, "
             f"{unnumbered} with none. They are {len(set(rows))} distinct (layer, type, field); "
             + (f"with more than one row: {'; '.join(several)}." if several else "no field has more than one row.")],
            "`fields` has the rows expected.",
            unexpected(len(rows), ROWS_EXPECTED, "rows in `fields`"))


def check_types(pin, file):
    rows = [((row["layer"], row["type"]), row["name"]) for row in file["types"]]
    return ("Types",
            [f"The pin has {len(pin.types)} type headings ({TYPES_EXPECTED} expected); `types` has {len(rows)} rows."],
            "every type heading has its one row, under the same number and name, and every row its heading.",
            unexpected(len(pin.types), TYPES_EXPECTED, "type headings in the pin")
            + one_sided(pin.types, rows, "types", pin)
            + repeated(pin.types, [key for key, _ in rows], "types")
            + renamed(pin.types, rows, pin))


def check_fields(pin, file, title, wanted, sides=()):
    """The numbered fields of the payloads, or of the frame, as `wanted` says of a key; `sides` are counted apart."""
    given = {key: value for key, value in pin.fields.items() if wanted(key)}
    rows = [((row["layer"], row["type"], row["field"]), row) for row in file["fields"] if row["field"] is not None]
    rows = [(key, row) for key, row in rows if wanted(key)]
    keys = [key for key, _ in rows]
    said = f"The pin gives {len(given)} fields; `fields` has {len(rows)} numbered rows."
    said += "".join(f" The {side}: {sum(key[1] == side for key in given)} and {sum(key[1] == side for key in keys)}."
                    for side in sides)
    return (title, [said, *pin.set_aside(wanted)],
            "every field of the pin has its row, under the same number, and every row is a field of the pin.",
            one_sided(given, [(key, row["name"]) for key, row in rows], "fields", pin)
            + repeated(given, keys, "fields", [row["part"] for _, row in rows]))


def check_empty(pin, file):
    """The rows that say a type has no payload field, against the types whose payload the pin says is empty."""
    keys = [(row["layer"], row["type"]) for row in file["fields"] if row["field"] is None]
    empty = {key: (pin.types[key][0], line) for key, line in pin.empty.items()}
    faults = []
    for key in dict.fromkeys(keys):
        if key not in pin.types:
            faults.append(f"{say(key)}: a row in `fields` with no field number, and {pin.look(key)}.")
        elif key not in empty:
            lines = [line for field, (_, line) in pin.fields.items() if field[:2] == key]
            faults.append(f"{say(key)}: a row in `fields` says it has no payload field; the pin gives it "
                          f"{len(lines)}, from MIR line {lines[0]}.")
    faults += [f'{say(key)}, "{name}" (MIR line {line}): no payload field in the pin, and no row in `fields` says so.'
               for key, (name, line) in empty.items() if key not in keys]
    listed = "\n".join(f'- {say(key)}, {empty[key][0]}: "{EMPTY}" (MIR line {empty[key][1]}).'
                       for key in dict.fromkeys(keys) if key in empty)
    return ("Types with no payload field",
            [f"{len(keys)} rows of `fields` have no field number: each says its type has no payload field. "
             f"The pin says so of {len(empty)} types.", *([listed] if listed else [])],
            "the pin gives none of these types a payload field, and gives one to every other type.",
            faults + repeated(empty, keys, "fields"))


def check_tasks(pin, file):
    rows = [(("task", row["task"]), f'{row["layer"]}, {row["name"]}') for row in file["tasks"]]
    return ("Tasks",
            [f"The pin's table gives {len(pin.tasks)} tasks ({TASKS_EXPECTED} expected); `tasks` has {len(rows)} rows.",
             *pin.set_aside(lambda key: key[0] == "task")],
            "every task has its one row, under the same number, layer and name, and every row is a task of the pin.",
            unexpected(len(pin.tasks), TASKS_EXPECTED, "tasks in the pin")
            + one_sided(pin.tasks, rows, "tasks", pin)
            + repeated(pin.tasks, [key for key, _ in rows], "tasks")
            + renamed(pin.tasks, rows, pin))


def main():
    if len(sys.argv) != 2:
        stop("it takes one argument, the path to the pinned MIR.md")
    try:
        text = Path(sys.argv[1]).read_bytes()
    except OSError as error:
        stop(f"cannot read {sys.argv[1]}: {error.strerror}")
    sha = hashlib.sha256(text).hexdigest()
    print(f"sha256 {sha}")
    if not sha.startswith(SHA_BEGINS):
        stop(f"this is not the pinned text, whose sha256 begins {SHA_BEGINS}")

    pin = Pin(text.decode("utf-8"))
    file = json.loads((HERE / "layers.json").read_text(encoding="utf-8"))
    checks = [check_counts(pin, file),
              check_types(pin, file),
              check_fields(pin, file, "Payload fields", lambda key: key[0] not in ("frame", "task")),
              check_empty(pin, file),
              check_fields(pin, file, "The frame: an act's outside and inside", lambda key: key[0] == "frame",
                           sides=("outside", "inside")),
              check_tasks(pin, file)]
    wording = renamed(pin.fields, [((row["layer"], row["type"], row["field"]), row["name"])
                                   for row in file["fields"]], pin)

    total = sum(len(faults) for *_, faults in checks)
    command = shlex.join(getattr(sys, "orig_argv", ["python3", *sys.argv]))
    today = datetime.datetime.now(datetime.timezone.utc).date()
    out = [f"Pin: MOR commit {COMMIT}, {MIR_FILE}, sha256 {sha}. Date: {today} (UTC). Command: `{command}`",
           "# layers.json against the pinned MIR",
           f"**Mismatches: {total}.** Field names worded differently: {len(wording)}, listed at the end; "
           "a difference of wording is not a fault.",
           "Checked: that each type, field and task of the text has its row in `layers.json`, and each row its place "
           "in the text. Not checked: what a row says about its field, including what it lights. The MIR is a draft, "
           'not a frozen core. On Agreements, his words: "This version of agreements is not to be used bare. Big '
           'warning needs to be placed on it."']
    for title, said, clean, faults in checks:
        out += [f"## {title}", *said, "\n".join(f"- {fault}" for fault in faults) if faults else f"No mismatch: {clean}"]
    out += ["## Field names worded differently",
            "The pin's name is the field's cell in its table. In Agreements and Development it is the first word of the "
            "comment beside the field, even where that word is only \"the\" or \"its\"; the comment is then given whole.",
            "\n".join(f"- {line}" for line in wording) if wording else "None: every field has the pin's name in the file."]
    report = "\n\n".join(out) + "\n"
    print(report, end="")
    (HERE / "check-layers-output.md").write_bytes(report.encode("utf-8"))
    sys.exit(1 if total else 0)


if __name__ == "__main__":
    main()
