import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, rmdir, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('local lookup accepts zero in source paths and requires a relative slash-separated filename', async t => {
  const root = await mkdtemp(join(tmpdir(), 'physim-lookup-'));
  const scripts = join(root, 'scripts');
  const source = join(scripts, 'figure-01.md');
  const manifest = join(root, 'agent.json');
  const cli = join(scripts, 'reuse.mjs');
  await mkdir(scripts);
  t.after(async () => {
    for (const file of [source, manifest, cli]) {
      try { await unlink(file); } catch (error) { if (error.code !== 'ENOENT') throw error; }
    }
    await rmdir(scripts);
    await rmdir(root);
  });
  await copyFile(new URL('../scripts/reuse.mjs', import.meta.url), cli);
  await writeFile(source, '# Plate\nSpacing\n');
  const run = async path => {
    const task = {id:'plate', path, anchor:'Spacing', url:'figure-01.md#L2'};
    await writeFile(manifest, JSON.stringify({tasks:[task]}));
    return spawnSync(process.execPath, [cli, 'show', 'plate'], {encoding:'utf8', timeout:15000});
  };
  const ok = await run('scripts/figure-01.md');
  assert.equal(ok.status, 0, ok.stderr);
  assert.equal(JSON.parse(ok.stdout).source.line, 2);
  for (const path of ['scripts/../scripts/figure-01.md', 'scripts//figure-01.md',
                     'scripts/./figure-01.md', 'scripts'+String.fromCharCode(92)+'figure-01.md',
                     'scripts/figure-01.md'+String.fromCharCode(0)]) {
    const result = await run(path);
    assert.equal(result.status, 1);
    assert.equal(JSON.parse(result.stderr).ok, false);
  }
});
