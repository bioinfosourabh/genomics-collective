// Reads the nine parts of the copy-the-code page from exome-commands.json.
//
// That file is the only source of the commands. When the verified
// commands.json from the code hub is ready, copy it over exome-commands.json
// unchanged and rebuild; check it first with
//   node scripts/check-exome-commands.mjs src/data/exome-commands.json
//
// Each part: { part, title, status, date, tools: { name: version },
//              command, expected_output, repo_path, check, breaks_when,
//              cannot_catch? }
// A part 0, if present, is setup (getting the test data); it is shown before
// part 1 and is not one of the nine stages.
// A part counts as run only when its status says so ("Ran ...", "run",
// "verified" or "passed"), it has a date and it has a command. Anything else
// is shown as "Not yet run".
import data from './exome-commands.json';

const list = Array.isArray(data) ? data : data.parts || data.commands || [];

const str = (v) => (typeof v === 'string' ? v : '');

export const EXOME_PARTS = list
  .map((p) => ({
    part: Number(p.part),
    title: str(p.title),
    status: str(p.status),
    date: str(p.date),
    tools: p.tools && typeof p.tools === 'object' ? p.tools : {},
    command: str(p.command),
    expected_output: str(p.expected_output),
    repo_path: str(p.repo_path),
    check: str(p.check),
    breaks_when: str(p.breaks_when),
    cannot_catch: str(p.cannot_catch),
  }))
  .sort((a, b) => a.part - b.part);

/* The nine stages, without any setup part. */
export const NINE = EXOME_PARTS.filter((p) => p.part >= 1 && p.part <= 9);

export const partLabel = (p) => (p.part === 0 ? 'Setup' : `Part ${p.part}`);

const RUN_WORDS = /^(ran|run|verified|passed|pass)\b/i;

export function hasRun(p) {
  return RUN_WORDS.test(p.status.trim()) && p.date.trim() !== '' && p.command !== '';
}

export function toolsText(p) {
  return Object.entries(p.tools)
    .map(([name, version]) => (version ? `${name} ${version}` : name))
    .join(', ');
}

export function statusText(p) {
  return hasRun(p) ? `Ran on public test data, ${p.date.trim()}` : 'Not yet run';
}

export const PENDING_COMMAND = 'Command being verified';
