# Sketches: the acts on the Agreements side, one per candidate

*DubLaw, session A, 30 November 2026. Author: Nobody, allegedly. Every block below is a SKETCH, in field names only: never a cMIP, never bytes, never a vector. "This version of agreements is not to be used bare. Big warning needs to be placed on it." Built on Agreements draft 26 at MOR commit `6b058a9a`, a draft, not a frozen core. Field names are draft 26's (§4.2, §4.3) unless marked NEW. A name in angle brackets is a stand-in, DubLaw's, for a cMIP no one has written. Money's acts (invoice, receipt, invoice end) appear only as names in the ground note's labels, Money's, to check with the redraft; their fields are not sketched.*

The offer's Terms, T, common to all four (SKETCH):

```
Terms T
  parties     [ seller (signer), role (spot socket: <K5 spot cMIP>, its parameters) ]
  authors     [ position of seller ]
  body        [ act id of the Text act of the words, <K1 words cMIP> ]
  amount      the price, in Money's form            (draft 26's; no key yet: encoding 3, open item 21)
  relies_on   [ fingerprints of anything else used ] (e.g. the payee pointer, Money's, to check)
  condition   <K4 ending cMIP> or empty (every known party)
  clock       optional; needed for any term in time (5.8.6)
  keeper      optional, with <K9 cMIP>
  previous    none
```

## Candidate 1: the agreement as a party (SKETCH)

T adds:

```
  powers      [ (sort: <K7 invoice-for-the-agreement kind>, socket: <K3 who may issue>),
                (sort: resolves, socket: <K3 who may resolve the issuer's line>) ]   (optional, 5.12.5)
```

The invoice, made within T:

```
Statement
  terms       T
  kind        <K7 invoice-for-the-agreement kind>
  content     fingerprint of Money's invoice act, or inline as the kind says (Money's, to check)
  for         root of T
  under       T
  previous    the issuer's previous act in T
  relies_on   optional
```

The taker's assent:

```
Statement
  terms       T
  kind        assent
  previous    none
  relies_on   [ the invoice Statement ]   (optional; this is what a fork of the issuer's line stops, 5.12.3)
  settlement  optional: the receipt (Money's, to check)
```

Variant, Money's act made for the agreement (the ground note's answer 6): the invoice is Money's act carrying `for` = root of T and `under` = T, and T's `powers` carries `(sort: <act type of Money's invoice> NEW, socket: <K3>)`. Not an Agreements act under draft 26 as written: a power's sort is a Statement kind (§4.2), and K3 accepts a Statement (§6).

## Candidate 2: the taker's assent is the invoice (SKETCH)

As one act: none can be written (an assent's `content` is empty, §4.3). As two:

```
Money's invoice, signed by the taker          (whether the payer may sign one: Money's, to check)

Statement
  terms       T
  kind        assent
  previous    none
  relies_on   [ the taker's invoice ]
  settlement  optional: the receipt (Money's, to check)
```

The amount stands in T and again in the taker's invoice (against 5.9.2, "It is held once").

## Candidate 3: the Terms declare the invoice (SKETCH)

T as above, nothing added: `amount` and `relies_on` are the declaration. Each instance:

```
Statement
  terms       T
  kind        assent
  previous    none, or the taker's previous act in T (a second purchase)
  settlement  the receipt, where the taker paid first (Money's, to check)
```

The instance is the filling <K5 spot cMIP> names: T, the role's position, and its proof (the assent, and the receipt if the cMIP asks for it). Where the receipt comes after the assent, which act names which is Money's, to check. What an invoice end points at for an instance (DubLaw's lean: the assent's act id): Money's, to check.

## The fourth: the Terms are the invoice; the agreement answers the assent (SKETCH)

T as in candidate 3, adding only where a rail needs a payee-issued request (DubPay's):

```
  powers      [ (sort: <K7 request-for-the-agreement kind>, socket: <K3 who may issue>) ]
```

The taker's assent, as in candidate 3 (no `relies_on` to a request). Then:

```
Statement
  terms       T
  kind        <K7 request-for-the-agreement kind>
  content     what the rail needs, by fingerprint or inline (Money's and DubPay's, to check)
  for         root of T
  under       T
  previous    the issuer's previous act in T
  relies_on   [ the taker's assent ]      (the knot runs from the request to the assent)
```

<K5 spot cMIP> fills on the assent and the receipt; <K1 words cMIP> says, on T's clock, when what the filling gave no longer applies.
