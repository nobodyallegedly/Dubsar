#!/usr/bin/env python3
"""Counts for an app's feature inventory. DubWeb, 27 December 2026.

    python3 reports/dubweb/prep/count.py reports/dubweb/prep/inventory-<app>.md clients/<app>

Two things, both counts and neither a check:

1. From the inventory: how many rows its tables hold, per screen (the
   first column after the row number).
2. From the code, read as text and never run: the handlers a person can
   reach in the app's page (`src/page/*.ts`): every distinct value of
   `data-action="..."`, every `<form id="...">`, every command of
   `src/cli.ts` (`case '...'`), and the names of every other `data-*`
   attribute used; then, for each value, whether the inventory names it
   anywhere. A value the inventory does not name is a button or a
   command the inventory may have missed; a value the inventory names
   that the code does not have is a row to look at again. Values built
   at run time (`data-action="${...}"`) are listed apart.

A count says how much was looked at, never that a row is right.
"""
import os
import re
import sys


def table_rows(md):
    rows = []
    header = None
    for line in md.splitlines():
        if not line.startswith('|'):
            header = None
            continue
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if header is None:
            header = cells
            continue
        if all(re.fullmatch(r':?-{3,}:?', c) for c in cells):
            continue
        if len(header) >= 2 and header[1].lower().startswith('screen'):
            rows.append(dict(zip(header, cells)))
    return rows


def code_handlers(app):
    page = os.path.join(app, 'src', 'page')
    text = ''
    for name in sorted(os.listdir(page)) if os.path.isdir(page) else []:
        if name.endswith('.ts'):
            with open(os.path.join(page, name), encoding='utf-8') as f:
                text += f.read() + '\n'
    actions = set(re.findall(r'data-action="([^"$]+)"', text))
    dynamic = set(re.findall(r'data-action="(\$\{[^"]*\})"', text))
    forms = set(re.findall(r'<form[^>]*\bid="([^"$]+)"', text))
    attrs = {}
    for a in re.findall(r'\bdata-([a-z][a-z0-9-]*)=', text):
        attrs[a] = attrs.get(a, 0) + 1
    cli = set()
    cli_path = os.path.join(app, 'src', 'cli.ts')
    if os.path.exists(cli_path):
        with open(cli_path, encoding='utf-8') as f:
            cli = set(re.findall(r"case '([^']+)'", f.read()))
    buttons = len(re.findall(r'<button', text))
    return actions, dynamic, forms, attrs, cli, buttons


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    md_path, app = sys.argv[1], sys.argv[2].rstrip('/')
    with open(md_path, encoding='utf-8') as f:
        md = f.read()
    rows = table_rows(md)
    print(f'inventory: {md_path}')
    print(f'rows: {len(rows)}')
    per = {}
    for r in rows:
        screen = list(r.values())[1] if len(r) > 1 else '?'
        per[screen] = per.get(screen, 0) + 1
    for screen, n in per.items():
        print(f'  {n:4d}  {screen}')
    actions, dynamic, forms, attrs, cli, buttons = code_handlers(app)
    print(f'\ncode: {app}/src/page/*.ts, read as text, never run')
    print(f'<button occurrences: {buttons}')
    print(f'distinct data-action values: {len(actions)}; built at run time: {len(dynamic)}')
    print(f'distinct <form id> values: {len(forms)}')
    print(f'commands in src/cli.ts: {len(cli)}')
    print('data-* attribute names (occurrences): ' + ', '.join(f'{k} ({v})' for k, v in sorted(attrs.items())))

    def compare(label, values):
        missing = sorted(v for v in values if v not in md)
        print(f'\n{label}: {len(values)} in the code, {len(values) - len(missing)} named in the inventory')
        for v in missing:
            print(f'  not named in the inventory: {v}')

    compare('data-action', actions)
    compare('<form id>', forms)
    compare('cli commands', cli)
    if dynamic:
        print('\ndata-action built at run time (list each in a row by hand):')
        for v in sorted(dynamic):
            print(f'  {v}')
    named = set(re.findall(r'`([a-z][a-z0-9-]*)`', md))
    stale = sorted(v for v in named if re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)+', v) and v not in actions and v not in forms and v not in cli and v not in attrs)
    if stale:
        print('\nhyphenated names in backticks in the inventory that are no data-action, form id, command or data-* name of the code (look again, or they are something else):')
        for v in stale:
            print(f'  {v}')


if __name__ == '__main__':
    main()
