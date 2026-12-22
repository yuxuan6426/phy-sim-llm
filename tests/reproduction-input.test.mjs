import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const script = fileURLToPath(new URL('../scripts/reproduce.mjs', import.meta.url));
function run(...args) {
  return spawnSync(process.execPath, [script, ...args], {
    encoding: 'utf8', timeout: 30000, env: { ...process.env, DASHSCOPE_API_KEY: '' }
  });
}

test('ambiguous modes, duplicate flags and incomplete arguments fail before setup', async t => {
  const root = await mkdtemp(join(tmpdir(), 'physim-args-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const out = join(root, 'untouched');
  for (const args of [
    ['--init', '--dry-run'], ['--check', '--dry-run'], ['--init', '--init'],
    ['--confirm-prices'], ['--budget-cny', '200'], ['--drr-run'],
    ['--out', out], ['--budget-cny'], ['--out']
  ]) {
    const result = run('--out', out, ...args);
    assert.equal(result.status, 2, args.join(' '));
    assert.match(result.stderr, /Invalid options/);
    assert.equal(existsSync(out), false);
  }
});

test('offline replay checks the saved text and both frozen wireframes', async t => {
  const root = await mkdtemp(join(tmpdir(), 'physim-inputs-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const out = join(root, 'run');
  function offline(...args) {
    const result = run('--out', out, ...args);
    assert.equal(result.status, 0, result.stderr);
    const report = JSON.parse(result.stdout);
    assert.equal(report.modelCalls, 0);
    return report.mode;
  }
  offline('--init');
  assert.equal(offline(), 'dry-run');
  assert.equal(offline('--check'), 'check');
  const file = join(out, 'frozen-requirements.txt');
  const original = await readFile(file);
  await writeFile(file, 'wrong copy');
  const mismatch = run('--dry-run', '--out', out);
  assert.equal(mismatch.status, 1);
  assert.match(mismatch.stderr, /Frozen requirements/);
  await writeFile(file, original);
  const manifest = join(out, 'init.json');
  const initial = JSON.parse(await readFile(manifest));
  for (const wireframes of [[], [initial.wireframes[1], initial.wireframes[1]]]) {
    await writeFile(manifest, JSON.stringify({ ...initial, wireframes }));
    const missing = run('--check', '--out', out);
    assert.equal(missing.status, 1);
    assert.match(missing.stderr, /Frozen wireframe/);
  }
  await writeFile(manifest, JSON.stringify(initial));
  assert.equal(offline('--dry-run'), 'dry-run');
  const png = join(out, 'preflight', 'inputs', 'wireframe-2.png');
  await writeFile(png, '');
  assert.match(run('--dry-run', '--out', out).stderr, /Frozen wireframe/);
});
