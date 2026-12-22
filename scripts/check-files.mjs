// Compare the working files to the classroom package, including all public research records.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstat, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
if (args.length && !(args.length === 1 && args[0] === '--write')) {
  throw Error('Usage: node scripts/check-files.mjs [--write]');
}
const manifest = 'SHA256SUMS.json';
const target = resolve(root, manifest);
assert.ok((await lstat(target)).isFile());
const previous = JSON.parse(await readFile(target, 'utf8'));
const names = execFileSync('git', ['ls-files', '-z'], {cwd: root, encoding: 'utf8'})
  .split('\0').filter(name => name && name !== manifest).sort();
const files = [];
for (const file of names) {
  const path = resolve(root, file);
  assert.ok((await lstat(path)).isFile(), file);
  const bytes = await readFile(path);
  files.push({file, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex')});
}
const version = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8')).version;
const programSha256 = files.find(item => item.file === 'index.html')?.sha256;
assert.ok(programSha256 && programSha256 === previous.programSha256, 'Review the classroom release separately');
assert.equal(version, previous.version);
const order = (a,b) => a.file < b.file ? -1 : Number(a.file > b.file);
if (args.length) {
  await writeFile(target, (JSON.stringify({version,programSha256,files}, null, 2) + '\n').replaceAll('\n', '\r\n'));
} else {
  const records = previous.files.slice().sort(order);
  assert.equal(records.length, files.length, 'Tracked file count changed');
  files.forEach((item, index) => assert.deepEqual(item, records[index], item.file));
}
console.log(JSON.stringify({version, programSha256, files:files.length, mode:args.length?'write':'check'}));
