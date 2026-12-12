#!/bin/sh
# Place MOR's own files beside this repository's, at the commit MOR-REV names,
# so that the code that moved here from MOR builds exactly as it did there.
#
# What it places, none of it committed here (.gitignore): core/ (the core
# library, MOR's), spec/ (the core's texts), and docs/run-guide-draft-2.md
# (one of MOR's documents a test reads). The crates and clients here name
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
rm -rf "$root/core" "$root/spec" "$root/docs/run-guide-draft-2.md"
git -C "$tmp" archive "$rev" core spec docs/run-guide-draft-2.md | tar -x -C "$root"
echo "$rev" > "$root/core/.placed-from-mor"
echo "place-mor: core/, spec/ and docs/run-guide-draft-2.md placed from MOR at $rev"
