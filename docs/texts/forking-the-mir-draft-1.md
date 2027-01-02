# Forking the MIR, one part at a time

*A companion of Dubsar's, beside the four overarching documents (`docs/plan.md`, items 10 and 22), for anyone who wants to work with the MIR's text: read it, fork a part of it, put parts from several hands into one document, or write a proposal toward MOR 2. Draft 1, 2 January 2027, written by DubWeb in its window from the shape of the composition cMIP, and touched up the same day to the cMIP's draft 1 as session C1 wrote it (`reports/dubweb/composition/cmip-composition-draft-1.md`, draft pull request 130), on his words of 30 December 2026: "a user should be able to fork only parts of the document. Also, users should be able to merge parts into a document", and "Credit by signature alone. The core takes nothing" (`docs/decisions.md`, 11:36 and 11:41). Author: Nobody, allegedly. Built on the MIR as pinned (`PINS.md`: MOR main `dcde58a7`, sha256 `f2360d96…`), a draft, not a frozen core: the names this text speaks of are fixed only at the freeze. Where this text and the cMIP differ, the cMIP governs; where the cMIP and the MIR differ, the MIR does. Its place among Dubsar's texts is the lead's to settle.*

> **This version of agreements is not to be used bare. Big warning needs to be placed on it.** (Nobody, allegedly.) Agreements is one of the parts you can fork; the warning travels with every copy of it.

## 1. What the MIR is, in four sentences

The MIR is one document, frozen at the freeze: the frame, which every act is written in, and six parts, Identity, Text, Envelopes, Money, Agreements, Development, one per layer. It has no creator: no one signs it, and no one may change it, since every act on MOR names it. It has seven names, one per chapter, each a fingerprint computed from that chapter's own text by one recipe, and one root, the fingerprint over the whole; an act names its chapter by that name (Development, rule 21). Anyone may publish the text as a Text act so that it can be fetched as every text is, and that act names nothing, since the fingerprint is the name.

## 2. What you can do with it, and what that does to MOR

You can read it, fork one chapter, fork a fork, put parts from several people's hands into one document, and write a proposal for the document that comes after it. None of that changes MOR. A forked chapter is a different text with a different name (rule 21, last sentence); nothing on MOR reads it as the MIR, and no act names it as its chapter unless a whole new protocol is built on it. That protocol is not MOR: "a successor changes the prefix" (rule 22), and it is another document with another root and seven names of its own. Nothing crosses as it is: an identity leaves for a successor by its own end, an agreement by its dissolution here and new Terms there, and what is owed here stays owed here. So forking is free in both senses: it needs no one's permission, and it breaks nothing.

The core takes nothing for any of this. There is no act type for a fork, no field for a contributor, no task but the one every text already has, the text format (Text, task 4). What follows is a Text format, a cMIP, and a Module beside it, and the apps that show what they produce.

## 3. Forking one part

A fork is a Text act: your words, your signature, under the composition format, opening with one line that names what you forked.

1. **Take the chapter.** The chapter-forking Module cuts the frozen text into its seven chapters to the byte, as rule 21 states the cut, and computes the seven names and the root; Ummia shows each chapter with its name. You take the chapter's text, or a piece of it.
2. **Write your version.** Change what you would change, keep the rest; the text is canonical text as every text on MOR is (Text, rules 7 to 13).
3. **Name the parent.** Your text's first line is the parent line, `¶ forks <name>`: the chapter's name, in the human form a specification's name is written in (`mspec…`), or, for a fork of a fork, the parent text's act id (`mact…`); with a cut, `[start..end]`, where you forked a piece and not the whole, the positions counted in characters from 0, the end left out, so that `[0..N]` is a whole text of N characters and two cuts can meet without a gap. Only the seven chapters can be named, not the whole document's root.
4. **Publish it** as a Text act under the composition format: from Ummia, the chapter's page, "Fork this chapter", or from any client that writes Text acts; Kišib signs it as it signs any text, after showing you the whole of it (Text, rule 6).

What you now have: a text of your own, named by its act id, credited to you by your signature, which says of itself what it forked. What you do not have: the chapter. It is where it was, with its name, and every act on MOR still names it.

How it is found: the format's parent line is read by every client that holds the format, and Ummia shows, under each chapter and each fork, the forks that name it as parent, newest first, with their signers. His four questions of December have their answers there: who forked it, in the signature; how many, in the count; where to read it, by its act id; was the fork forked, in the forks that name it. A client that does not hold the format shows the text as plain text, parent line included, since the format hides nothing a reader needs: under the format only the marker and the space after it are hidden, and the word `forks`, the name, the cut and any title stay visible (Text, rule 3, and the floor of task 4). A text whose marker lines are ill-formed is shown whole as plain text, with what is wrong said beside it; nothing is ever refused for it.

## 4. Merging parts into one document

A composition is a Text act whose lines name other texts: `§ <name>`, each line one section, in the order you want them read, the name a Text act's id or a chapter's name, with a cut where you take a piece, and, after ` : `, a title of your own for the section if you want one; between the section lines, your own words, which stand where they stand. The sections may be anyone's: a chapter of the MIR, a fork of one, a section someone wrote on its own, a post, another composition, which is followed, its own sections listed under it with their own signers; a cut of a composition shows the characters cut and follows nothing; a composition that comes back to itself is stopped at the line that closes the circle, and the rest stands.

Who contributed where is in the signatures and nowhere else. Each section is a Text act signed by its author; the composition is a Text act signed by you, and what it adds is the order and your own words, credited to you. No one copies anyone's text into their own act: a composition names, it does not carry, so the author's words stay under the author's signature. The Module reads a composition, together with the named texts as the client has verified them, and gives the credit table: each section in order, its signer, its parent where it is a fork and how far it departs from it, counted in lines added, removed and changed over the parent's words (the parent's own parent line left out), or "not held" where the client could not fetch it, which is a gap and no more. Ummia shows the document as a reader wants it, the sections one after the other, each headed by its signer and its parent, and the gaps named.

Credit by signature alone. No one owes anything by composing, no one is paid by being composed, and nothing of it enters any agreement: his word. Where a contribution should earn, that is an agreement above the text, made by those who want it, and it changes nothing here.

## 5. Toward MOR 2

A proposal for the document after this one, which MOR calls a MIP, is a composition: it names the chapter it would change, it names a fork of that chapter, yours or another's, and it says in your own words why. Others read it, fork it, compose it with theirs; the Module shows, for each fork, what changes against the frozen text, line by line, and who wrote what. That is all the machinery there is, and it is enough: the gathering of proposals into a successor is a human work, done in the open on texts everyone can check, and the successor, when there is one, is written as the MIR was, frozen, named, and built under a prefix of its own (rule 22). MOR itself is never updated, by this or by anything: it is published once, and what comes after it is published again.

## 6. What is not checked, and not promised

- A fork is not the MIR, and the Module never says which of two texts is right; it says how they differ, and the count of lines is a reader's help, not a claim: two Modules may count differently.
- That a client shows each named text in its place, under the composition, rests on one reading of task 4's words ("It MUST NOT add a character, a word or a line that the text's bytes do not hold"): the cMIP reads the bound over the composition's own display and shows the named texts as the other acts they are, each under its signer, beside it. The cMIP asks, through the leads, for one line of the core that settles the reading. Under the other reading a composition is a list you open line by line, and everything else here stands.
- A composition lists; it does not vouch. A section the client cannot fetch is shown as a gap, and the rest is checked.
- The format adds nothing to a text and hides at most its own markers, never a letter or a digit: the floor of task 4. Plain text is always to hand, and what you sign is what you saw.
- Names are fixed at the freeze. Until then the seven names are the draft's, recomputed at every pin, and a fork of a draft chapter names a draft.
- "Used is not checked" holds here too: that a chapter has forks says nothing about the chapter, and that a fork is composed into many documents says nothing about the fork.

## 7. Where the rules are

The composition format and what a client does under it: the composition cMIP (`reports/dubweb/composition/cmip-composition-draft-1.md`), with its cases (`vectors.json`), its checker (`check.mjs`, which also computes the seven names from the pinned text) and the session's report. The seven names, the cut and the credit table: the chapter-forking Module (`module-chapter-forking-draft-1.md`, beside it). The names themselves and what a successor is: the MIR, Development, rules 21 and 22. What a text format may and may not do: the MIR, Text, §5, task 4. What Ummia shows: the apps' standard (`reports/dubweb/standard/layers-and-items.md`) and Ummia's own specification, when published.
