// Every business figure shown in the UI must come from src/lib/data.ts (the one synthetic data source).
// A literal amount in a page or component is how real numbers once slipped into this repo, so it fails here.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(tsx?|css)$/.test(e.name)) yield p;
  }
}

/** Lines in UI code that contain a literal dollar amount, a K/M figure, or a percentage change. */
export function hardcodedFigures(files) {
  const hits = [];
  for (const f of files) {
    fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      const code = line.replace(/\/\/.*$/, '');
      if (/\$\d/.test(code) || /(^|[^\w.])\d+(\.\d+)?[KM]\b/.test(code) || /[+-]\d+(\.\d+)?%/.test(code)) hits.push(`${path.relative(ROOT, f)}:${i + 1}: ${line.trim().slice(0, 90)}`);
    });
  }
  return hits;
}

const ui = () => [...walk(path.join(ROOT, 'src/app')), ...walk(path.join(ROOT, 'src/components'))];

test('no page or component contains a literal dollar amount, K/M figure or percentage change', () => {
  assert.deepEqual(hardcodedFigures(ui()), []);
});

test('the check really detects a hardcoded figure', () => {
  const tmp = fs.mkdtempSync(path.join(fs.realpathSync(process.env.TMPDIR || '/tmp'), 'ui-'));
  try {
    for (const [name, body] of Object.entries({
      a: '<div>$11.1K</div>', b: '<p>Revenue $987,654</p>', c: "const x = '+555% vs Dec'", d: '<b>66.6K</b>',
    })) fs.writeFileSync(path.join(tmp, name + '.tsx'), body);
    assert.equal(hardcodedFigures([...walk(tmp)]).length, 4);
  } finally {
    fs.rmSync(tmp, { recursive: true });
  }
});

test('the data module is the single source: it exports the formatters the pages use', () => {
  const data = fs.readFileSync(path.join(ROOT, 'src/lib/data.ts'), 'utf8');
  for (const name of ['usd', 'pct', 'change', 'activeTaskCount']) assert.match(data, new RegExp(`export const ${name}\\b`));
});
