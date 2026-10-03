// Validate the additive art/listening entry and the existing standalone home.
// Read-only: no browser, wallet, remote fetch, or chain writes.
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { afterCourtData } from '../src/after-court/data.js';
const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
const page = await read('dist/after-court/index.html');
const home = await read('dist/index.html');
assert.equal((page.match(/<main\b/g) || []).length, 1, 'one listening-page main');
assert.equal((page.match(/<h1\b/g) || []).length, 1, 'one listening-page title');
assert.match(page, /<link[^>]+rel="canonical"[^>]+href="https:\/\/tez-rally\.pages\.dev\/after-court\/"/, 'RALLY route canonical');
assert.ok(page.includes('https://pointcast.xyz/pickleball/after-court/'), 'PointCast sister route');
assert.ok(page.includes('aria-current="page"'), 'current route indicated');
assert.ok(page.includes('href="#after-court-main"'), 'skip link resolves');
assert.ok(!/__AFTER_COURT[A-Z_]*__/.test(page), 'all build tokens resolved');
const scriptTags = [...page.matchAll(/<script\b[^>]*>/gi)].map(([tag]) => tag);
assert.equal(scriptTags.length, 1, 'static listening entry contains only its metadata script');
assert.match(scriptTags[0], /\btype="application\/ld\+json"/, 'only structured metadata is allowed');
assert.doesNotMatch(scriptTags[0], /\bsrc\s*=/i, 'metadata is inline and loads no executable bundle');
assert.ok(home.includes('href="/after-court/"'), 'home discovers the study');
const schemaText = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
assert.ok(schemaText, 'readable Article metadata');
const schema = JSON.parse(schemaText);
assert.equal(schema['@type'], 'Article');
assert.equal(schema.headline, afterCourtData.title);
assert.equal(schema.author.name, 'RALLY Editorial');
assert.equal(schema.publisher.name, 'RALLY');
assert.equal(schema.dateCreated, afterCourtData.createdAt);
assert.ok(!('datePublished' in schema) && !('dateModified' in schema), 'local draft is not marked as published');
assert.equal(schema.url, 'https://tez-rally.pages.dev/after-court/');
for (const track of afterCourtData.tracks) assert.ok(page.includes(track.spotifyUrl), 'checked track listening route');
assert.ok(!/<iframe\b|\bautoplay(?:=|\s|>)/i.test(page), 'listening is activated through outbound links');
for (const anchor of ['pb-learn', 'pb-courts']) assert.ok(home.includes(`id="${anchor}"`), 'host navigation home anchor exists');
assert.ok(page.includes('name="twitter:image:alt"') && page.includes('property="og:image:alt"'), 'social descriptions present');
const edition = JSON.parse(await read('dist/after-court/edition.json'));
assert.equal(edition.host, 'rally');
assert.equal(edition.url, schema.url);
assert.equal(edition.sisterUrl, 'https://pointcast.xyz/pickleball/after-court/');
assert.equal(edition.images.length, 3);
assert.deepEqual(edition.tracks, afterCourtData.tracks);
assert.ok(page.includes('type="application/json" href="/after-court/edition.json"'), 'head JSON alternate');
assert.ok(page.includes('href="/after-court/edition.json">Edition data'), 'footer JSON discovery');
for (const image of edition.images) {
  assert.ok(image.kind === 'AI-generated artwork' && image.alt && image.width === 1254 && image.height === 1254);
  for (const value of [image.url, image.smallUrl]) assert.ok((await stat(new URL(`dist${new URL(value).pathname}`, root))).size > 0, 'edition art file exists');
}
const images = [...page.matchAll(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g)];
assert.ok(images.length > 0, 'actual art is prerendered');
for (const [tag, src] of images) {
  assert.match(tag, /\balt="[^"]+"/, 'art has readable alt text');
  assert.ok(src.startsWith('/images/after-court/'), 'local art path');
  assert.ok((await stat(new URL(`dist${src}`, root))).size > 0, 'real built art file');
  const srcset = tag.match(/\bsrcset="([^"]+)"/)?.[1];
  for (const candidate of (srcset || '').split(',').filter(Boolean)) {
    const path = candidate.trim().split(/\s+/)[0];
    assert.ok(path.startsWith('/images/after-court/'), 'local responsive art');
    assert.ok((await stat(new URL(`dist${path}`, root))).size > 0, 'real responsive art file');
  }
}
for (const route of ['tonight', 'score', 'bag', 'paddle-calendar', 'paddle-fund', 'guide', 'pros']) {
  assert.equal(await read(`dist/${route}/index.html`), await read(`public/${route}/index.html`), `${route} preserved verbatim`);
}
const manifest = JSON.parse(await read('src/pickleball-home/shared-version.json'));
assert.equal(manifest.version, '1-9aa7f7903e25', 'v1 mirror version preserved');
for (const [path, digest] of Object.entries(manifest.files)) {
  const bytes = await readFile(new URL(`src/pickleball-home/${path}`, root));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), digest, `${path} canonical bytes preserved`);
}
console.log(`RALLY after-court integration passed: static entry, ${images.length} real images, sister route, home discovery, seven unchanged tools, and unchanged v1 mirror.`);
