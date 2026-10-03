// The shared renderer supplies readable section content; this shell owns
// RALLY's document and navigation. No wallet or runtime account is involved.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { renderAfterCourt } from '../src/after-court/render.js';
import { afterCourtData, getAfterCourtData } from '../src/after-court/data.js';
const root = new URL('../', import.meta.url);
const shell = await readFile(new URL('src/after-court-shell.html', root), 'utf8');
const content = renderAfterCourt({
  host: 'rally', assetsBase: '/images/after-court',
  sisterUrl: 'https://pointcast.xyz/pickleball/after-court/',
});
const canonical = 'https://tez-rally.pages.dev/after-court/';
const jsonLd = {
  '@context': 'https://schema.org', '@type': 'Article',
  '@id': `${canonical}#article`, url: canonical, mainEntityOfPage: canonical,
  headline: afterCourtData.title || 'first impressions',
  description: 'Original coast and court artwork, with a listening queue for after the game.',
  image: ['https://tez-rally.pages.dev/images/after-court/memory.webp'],
  dateCreated: afterCourtData.createdAt, inLanguage: 'en-US',
  author: { '@type': 'Organization', name: 'RALLY Editorial', url: 'https://tez-rally.pages.dev/' },
  publisher: { '@type': 'Organization', name: 'RALLY', url: 'https://tez-rally.pages.dev/' },
  isPartOf: { '@type': 'CreativeWorkSeries', name: afterCourtData.series },
};
const schema = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;
const escapeAttribute = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));
const html = shell.replace('__AFTER_COURT__', content)
  .replace('__AFTER_COURT_JSONLD__', schema)
  .replaceAll('__AFTER_COURT_IMAGE_ALT__', escapeAttribute(afterCourtData.tracks[0].imageAlt)).replace(/[ \t]+$/gm, '');
await mkdir(new URL('after-court/', root), { recursive: true });
await writeFile(new URL('after-court/index.html', root), html);
const edition = {
  ...getAfterCourtData(), host: 'rally', brand: 'RALLY', url: canonical,
  sisterUrl: 'https://pointcast.xyz/pickleball/after-court/',
  images: afterCourtData.tracks.map(track => ({
    id: track.id, url: `https://tez-rally.pages.dev/images/after-court/${track.id}.webp`,
    smallUrl: `https://tez-rally.pages.dev/images/after-court/${track.id}-640.webp`,
    width: 1254, height: 1254, alt: track.imageAlt, kind: 'AI-generated artwork',
  })),
};
await mkdir(new URL('public/after-court/', root), { recursive: true });
await writeFile(new URL('public/after-court/edition.json', root), JSON.stringify(edition, null, 2) + '\n');
console.log('Prerendered RALLY /after-court/ and its edition JSON.');
