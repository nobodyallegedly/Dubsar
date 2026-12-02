# The shared standard: DubWeb's session prompts

*DubWeb, 2 December 2026. Given only when ready to run.*

| Session | Runs | Model | Ready when |
|---|---|---|---|
| R, the one stranger's read of `layers-and-items.md` | cloud, nobodyallegedly/Dubsar | Fable 5.1, fresh | ready |

## R

~~~
The wish, in his words: "We need to change the current wish to updating the core after the findings"
His warning: "This version of agreements is not to be used bare. Big warning needs to be placed on it."

You are a stranger: a fresh reader for DubWeb, of the Dubsar Suite, with no part in writing what you read. You check; you don't defend and you don't rewrite. Read CLAUDE.md and docs/dubs/common.md ("Final", "Which model") first, and follow them.

The document: reports/dubweb/standard/layers-and-items.md, branch claude/dubweb-standard-layers-items (Dubsar draft PR #51), at the branch's latest commit; name the commit you read. It is a spec for three things in the Dubsar apps: layer dots, one item per agreement, and its list screen, with a first token file for the status words.

What it must conform to:
1. His words, in Dubsar's docs/decisions.md ("1 December 2026: layer dots in the apps"), read whole: the three quoted sentences are his; the readings under them are the lead's or DubWeb's.
2. docs/dubs/dubweb.md: the twelve principles and the suite's release gate.
3. The core at the commits PINS.md names, each file's SHA-256 checked: Agreements draft 26 (its definitions in §3, the field tables in §4, and 5.5.3, 5.12, 5.13.1), the header draft 2 (whole), Money draft 15 (rules 3, 4, 7 to 16, and "The data each act carries"). Read `under` as gone and `for` as naming an agreement only (MOR main, docs/decisions.md, "Only agreements are acted for; one field, `for`").
4. The big warning's entry: reports/dubweb/wave-4/warning-screen/standard-entry.md (main).

The question: could a session build this spec without choosing anything, and would what it built be true to his three sentences and to those texts? Answer by checking, in this order:
a. §2.6's table, row by row: is each field real at the pin, and does it name a thing of the layer the row says? Is any field of the drafts that names an act or a specification missing from the table?
b. §3.2's three groups against draft 26's own definition of an agreement and Money draft 15's fields: anything gathered that should not be, or left out that stands on the agreement?
c. §3.3's summary: is every word in it a count or an answer some MIR gives, in that MIR's words? Name any word that is the app's own verdict.
d. §3.5 and §4: can each row and each order be worked out from bytes and a keeper's record alone?
e. The principles: where does the spec break one (10 and 12 first), or the release gate's items 3 to 7?
f. Every place a builder would have to choose: list each, with the line.
g. §2.5 and §7's colours: don't judge taste; say only whether the constraints can be checked by a script as written.

Produce, on branch claude/dubweb-standard-read from main, reports/dubweb/standard/read.md: plain words first; then each finding numbered, "agrees" or "disagrees", quoting the line of the spec and the line of the text it is checked against; at the end, the list the spec's author must answer in writing. Check the diff as CLAUDE.md says, push, open a draft PR; never merge.

Last lines of your reply: the branch, the path, the PR number and link, and one line for Nobody, allegedly, to pass on to DubWeb.
~~~
