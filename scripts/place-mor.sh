#!/bin/sh
# Place MOR's own files beside this repository's, at the commit MOR-REV names,
# so that the code that moved here from MOR builds exactly as it did there.
#
# What it places, none of it ever committed here: core/ (the core library,
# MOR's), spec/ (the core's texts), and three things under docs/ that the
# clients read (the case studies, the companions, one run guide). All but
# core/ are in .gitignore. core/ is not, because a test copies whatever git
# lists, ignored files left out, and must find the core; a check on GitHub
# fails if core/ or spec/ is ever committed (.github/workflows/rust.yml). The crates and clients here name
# them by the same relative paths they used in MOR's repository, so nothing
# that moved had to change, and the browser build comes out byte for byte
# the same (docs/move/step-4.md).
#
# Run it once after cloning, and again whenever MOR-REV changes:
#   sh scripts/place-mor.sh
# MOR_REPO may name another source (a local clone, for example).
set -e
root=$(cd "$(dirname "$0")/.." && pwd)
rev=$(tr -d ' \n' < "$root/MOR-REV")
repo=${MOR_REPO:-https://github.com/nobodyallegedly/MOR.git}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
git init -q "$tmp"
git -C "$tmp" fetch -q --depth 1 "$repo" "$rev"
got=$(git -C "$tmp" rev-parse FETCH_HEAD)
[ "$got" = "$rev" ] || { echo "place-mor: fetched $got, wanted $rev" >&2; exit 1; }
rm -rf "$root/core" "$root/spec" "$root/docs/run-guide-draft-2.md" "$root/docs/case-studies" "$root/docs/companions"
git -C "$tmp" archive "$rev" core spec docs/run-guide-draft-2.md docs/case-studies docs/companions | tar -x -C "$root"
echo "$rev" > "$root/core/.placed-from-mor"
echo "place-mor: core/, spec/ and three of MOR's docs placed from MOR at $rev"
