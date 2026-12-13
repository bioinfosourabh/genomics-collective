// Reads the parts of the RNA-seq copy-the-code page from rnaseq-commands.json.
//
// That file is the only source of the commands, the expected output and the
// wording of each check. Nothing on the page is typed by hand. To refresh it
// from the code hub:
//   scripts/sync-rnaseq-commands.sh path/to/commands.json
//
// File: { note, limits, test_data: { source, branch, commit, licence, reads },
//         parts: [ { part, title, language, status, date, tools: { name: version },
//                    command, expected_output, repo_path, check, breaks_when,
//                    cannot_catch?, note? } ] }
// A part 0, if present, is setup (getting the test data); it is shown before
// part 1 and is not one of the nine stages.
// A part counts as run only when its status says so ("ran", "run", "verified"
// or "passed"), it has a date and it has a command. Anything else is shown as
// "Not yet run".
import data from './rnaseq-commands.json';
export { RNASEQ_DRAFT, RNASEQ_DRAFT_LINE } from './series-flags';

const list = Array.isArray(data) ? data : data.parts || data.commands || [];
const top = Array.isArray(data) ? {} : data;

const str = (v) => (typeof v === 'string' ? v : '');

export const RNASEQ_PARTS = list
  .map((p) => ({
    part: Number(p.part),
    title: str(p.title),
    language: str(p.language) || 'bash',
    status: str(p.status),
    date: str(p.date),
    tools: p.tools && typeof p.tools === 'object' ? p.tools : {},
    command: str(p.command),
    expected_output: str(p.expected_output),
    repo_path: str(p.repo_path),
    check: str(p.check),
    breaks_when: str(p.breaks_when),
    cannot_catch: str(p.cannot_catch),
    note: str(p.note),
  }))
  .sort((a, b) => a.part - b.part);

/* The nine stages, without any setup part. */
export const RNASEQ_NINE = RNASEQ_PARTS.filter((p) => p.part >= 1 && p.part <= 9);

/* What the test set can and cannot show, in the data file's own words. */
export const RNASEQ_LIMITS = str(top.limits);

const td = top.test_data && typeof top.test_data === 'object' ? top.test_data : {};
export const RNASEQ_TEST_DATA = {
  source: str(td.source),
  branch: str(td.branch),
  commit: str(td.commit),
  licence: str(td.licence),
  reads: str(td.reads),
};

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
