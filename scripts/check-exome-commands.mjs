#!/usr/bin/env node
// Checks the data file behind /code/exome.
//
//   node scripts/check-exome-commands.mjs                      # shape only
//   node scripts/check-exome-commands.mjs path/to/commands.json  # shape, and
//       every part's command (setup part 0 included) must equal the one in that
//       file, character for character
//
// Exit code 0 when everything holds, 1 otherwise. No dependencies.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const dataPath = join(here, '..', 'src', 'data', 'exome-commands.json');
const KEYS = ['part', 'title', 'status', 'date', 'tools', 'command', 'expected_output', 'repo_path', 'check', 'breaks_when'];
const parts = (raw) => (Array.isArray(raw) ? raw : raw.parts || raw.commands || []);

let failed = 0;
const fail = (msg) => { console.error('FAIL  ' + msg); failed += 1; };

const data = parts(JSON.parse(readFileSync(dataPath, 'utf8')));
for (const p of data) {
  const missing = KEYS.filter((k) => !(k in p));
  if (missing.length) fail(`part ${p.part}: missing ${missing.join(', ')}`);
}
// Parts 1 to 9 are required; a part 0 (setup, e.g. getting the test data) is allowed.
const nums = data.map((p) => Number(p.part)).sort((a, b) => a - b).join(',');
if (nums !== '1,2,3,4,5,6,7,8,9' && nums !== '0,1,2,3,4,5,6,7,8,9') fail(`part numbers are ${nums}, expected 1 to 9 (and optionally 0)`);

const other = process.argv[2];
if (other) {
  const ref = parts(JSON.parse(readFileSync(other, 'utf8')));
  const all = [...new Set([...data, ...ref].map((p) => Number(p.part)))].sort((a, b) => a - b);
  for (const n of all) {
    const a = data.find((p) => Number(p.part) === n);
    const b = ref.find((p) => Number(p.part) === n);
    if (!a || !b) { fail(`part ${n}: missing in ${a ? other : 'the site data file'}`); continue; }
    if (a.command === b.command) console.log(`ok    part ${n}: command identical (${a.command.length} characters)`);
    else fail(`part ${n}: command differs from ${other}`);
  }
}
const pending = data.filter((p) => !p.command).map((p) => p.part);
if (pending.length) console.log(`note  parts with no command yet (shown as "Command being verified"): ${pending.join(', ')}`);
if (failed) { console.error(`\n${failed} problem(s).`); process.exit(1); }
console.log('\nData file is valid.');
