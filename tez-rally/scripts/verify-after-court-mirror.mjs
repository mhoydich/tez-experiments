import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

const argumentsList = process.argv.slice(2);
const option = name => argumentsList[argumentsList.indexOf(name) + 1];
assert.ok(argumentsList.includes('--rally') && argumentsList.includes('--pointcast'),
  'Supply --rally <RALLY project directory> and --pointcast <PointCast project directory>.');
const rally = resolve(option('--rally'));
const pointcast = resolve(option('--pointcast'));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const stable = value => Array.isArray(value) ? value.map(stable) : value && typeof value === 'object'
  ? Object.fromEntries(Object.keys(value).sort().map(key => [key, stable(value[key])])) : value;
const manifests = await Promise.all([
  readFile(resolve(rally, 'src/after-court/manifest.json')),
  readFile(resolve(pointcast, 'src/lib/after-court/manifest.json')),
]);
assert.deepEqual(manifests[0], manifests[1], 'The two shared manifests differ.');
const manifest = JSON.parse(manifests[0]);
assert.equal(manifest.version, '1-' + digest(JSON.stringify(stable({ modules: manifest.modules, assets: manifest.assets }))).slice(0, 12));
for (const [name, expected] of Object.entries(manifest.modules)) {
  for (const [root, directory] of [[rally, 'src/after-court'], [pointcast, 'src/lib/after-court']]) {
    assert.equal(digest(await readFile(resolve(root, directory, name))), expected, `Module changed: ${root}/${name}`);
  }
}
for (const [name, expected] of Object.entries(manifest.assets)) {
  for (const root of [rally, pointcast]) {
    const bytes = await readFile(resolve(root, 'public/images/after-court', name));
    assert.equal(bytes.length, expected.bytes, `Asset size changed: ${root}/${name}`);
    assert.equal(digest(bytes), expected.sha256, `Asset changed: ${root}/${name}`);
  }
}
console.log(`After Court ${manifest.version}: three shared modules and six artwork assets verified in both hosts.`);
