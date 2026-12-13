#!/usr/bin/env bash
# Copies the RNA-seq code hub's commands.json over the site's data file,
# unchanged, and checks its shape. The site reads every command, expected
# output and check from that one file; nothing is typed by hand.
#
#   scripts/sync-rnaseq-commands.sh path/to/commands.json
#   RNASEQ_COMMANDS=path/to/commands.json scripts/sync-rnaseq-commands.sh
#
# Exit code 0 when the copy is identical to the source and the shape holds.
# Rebuild afterwards (npm run build). The draft line on /code/rnaseq is a
# separate switch: RNASEQ_DRAFT in src/data/series-flags.js.
set -euo pipefail

src="${1:-${RNASEQ_COMMANDS:-}}"
if [ -z "$src" ]; then
  echo "usage: $0 path/to/commands.json" >&2
  exit 2
fi
if [ ! -f "$src" ]; then
  echo "not a file: $src" >&2
  exit 2
fi

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dest="$here/../src/data/rnaseq-commands.json"

# Check the source before it replaces anything.
node - "$src" <<'NODE'
const fs = require('fs');
const raw = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const parts = Array.isArray(raw) ? raw : raw.parts || raw.commands || [];
const KEYS = ['part', 'title', 'status', 'date', 'tools', 'command', 'expected_output', 'repo_path', 'check', 'breaks_when'];
let failed = 0;
const fail = (m) => { console.error('FAIL  ' + m); failed += 1; };
for (const p of parts) {
  const missing = KEYS.filter((k) => !(k in p));
  if (missing.length) fail(`part ${p.part}: missing ${missing.join(', ')}`);
}
const nums = parts.map((p) => Number(p.part)).sort((a, b) => a - b).join(',');
if (nums !== '1,2,3,4,5,6,7,8,9' && nums !== '0,1,2,3,4,5,6,7,8,9') fail(`part numbers are ${nums}, expected 1 to 9 (and optionally 0)`);
for (const p of parts) console.log(`part ${p.part}: ${p.status || 'no status'} ${p.date || ''}  ${p.command ? p.command.length + ' characters' : 'no command'}`);
if (failed) { console.error(`\n${failed} problem(s). Nothing was copied.`); process.exit(1); }
NODE

cp "$src" "$dest"
cmp "$src" "$dest"
echo
echo "copied, identical to the source:"
sha256sum "$dest" | sed "s#$here/../##"
