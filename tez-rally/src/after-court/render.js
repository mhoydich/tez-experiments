import { afterCourtData } from './data.js';

const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

function safeAssetsBase(value) {
  if (typeof value !== 'string' || !/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\/?$/.test(value)) {
    throw new TypeError('assetsBase must be an absolute local asset path.');
  }
  return value.replace(/\/$/, '');
}

function safeSisterUrl(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:') throw new TypeError('sisterUrl must use HTTPS.');
  return escapeHtml(url.href);
}

function image(track, assetsBase, { hero = false } = {}) {
  const id = escapeHtml(track.id);
  return `<img class="ac-artwork" src="${assetsBase}/${id}.webp" srcset="${assetsBase}/${id}-640.webp 640w, ${assetsBase}/${id}.webp 1254w" sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1100px) 50vw, 55vw" width="1254" height="1254" alt="${escapeHtml(track.imageAlt)}" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function trackRow(track, index, assetsBase) {
  return `<section class="ac-scene ac-scene--${escapeHtml(track.id)}${index % 2 ? ' ac-scene--reverse' : ''}" id="ac-${escapeHtml(track.id)}" aria-labelledby="ac-${escapeHtml(track.id)}-title">
    <figure class="ac-scene-image">
      ${image(track, assetsBase)}
      <figcaption><span class="ac-caption-number">${escapeHtml(track.number)} / AI ARTWORK</span><span>${escapeHtml(track.artCaption)}</span></figcaption>
    </figure>
    <div class="ac-scene-copy">
      <div class="ac-scene-marker"><span class="ac-scene-number" aria-hidden="true">${escapeHtml(track.number)}</span><p class="ac-label">${escapeHtml(track.theme)}</p></div>
      <h2 id="ac-${escapeHtml(track.id)}-title">${escapeHtml(track.artTitle)}</h2>
      <div class="ac-listening-note"><p class="ac-label">Listening note · Original interpretation</p><p>${escapeHtml(track.listeningNote)}</p></div>
      <div class="ac-track">
        <p class="ac-label">The selection${track.explicit ? ' <span class="ac-explicit">Explicit</span>' : ''}</p>
        <p class="ac-track-title">${escapeHtml(track.trackTitle)}</p>
        <p class="ac-track-credits">${track.performingCredits.map(escapeHtml).join(' · ')}</p>
        <a class="ac-track-link" href="${escapeHtml(track.spotifyUrl)}">Open in Spotify<span class="ac-sr-only">: ${escapeHtml(track.trackTitle)} by ${track.performingCredits.map(escapeHtml).join(' and ')}</span><span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>`;
}

export function renderAfterCourt({ host = 'rally', assetsBase = '/images/after-court', sisterUrl } = {}) {
  if (!['rally', 'pointcast'].includes(host)) throw new TypeError('host must be rally or pointcast.');
  const base = safeAssetsBase(assetsBase);
  const sisterName = host === 'rally' ? 'PointCast' : 'RALLY';
  const sibling = safeSisterUrl(sisterUrl || (host === 'rally'
    ? 'https://pointcast.xyz/pickleball/after-court/'
    : 'https://tez-rally.pages.dev/after-court/'));
  const data = afterCourtData;

  return `<article class="after-court after-court--${host}" data-after-court>
    <div class="ac-edition-bar"><p>${escapeHtml(data.series)} <span aria-hidden="true">/</span> Art + listening</p><p>Edition ${escapeHtml(data.edition)} <span aria-hidden="true">/</span> October 2026</p></div>
    <div class="ac-hero">
      <div class="ac-hero-copy"><p class="ac-label">A little time after the game</p><h1><span>first</span><span>impressions<span class="ac-title-stop" aria-hidden="true">.</span></span></h1><p class="ac-standfirst">${escapeHtml(data.standfirst)}</p><a class="ac-hero-jump" href="#ac-memory">Take the long way home <span aria-hidden="true">↓</span></a></div>
      <figure class="ac-hero-image">${image(data.tracks[0], base, { hero: true })}<figcaption><span>Coast. Court. A different point of view.</span><span>AI artwork</span></figcaption></figure>
    </div>
    <section class="ac-introduction" aria-labelledby="ac-introduction-title">
      <div><p class="ac-label">The listening room</p><h2 id="ac-introduction-title">Leave a little<br>room for the evening.</h2></div>
      <div><p>${escapeHtml(data.introduction)}</p><nav class="ac-scene-nav" aria-label="Jump to an artwork">${data.tracks.map(track => `<a href="#ac-${escapeHtml(track.id)}"><span>${escapeHtml(track.number)}</span>${escapeHtml(track.theme)}<span aria-hidden="true">↘</span></a>`).join('')}</nav></div>
    </section>
    <div class="ac-scenes">${data.tracks.map((track, index) => trackRow(track, index, base)).join('')}</div>
    <section class="ac-closing" aria-labelledby="ac-closing-title"><p class="ac-label">After the last point</p><h2 id="ac-closing-title">${data.closing.split('\n').map(escapeHtml).join('<br>')}</h2><div><p>${escapeHtml(data.closingNote)}</p><a href="${sibling}" class="ac-sister-link">See the sister edition at ${sisterName} <span aria-hidden="true">↗</span></a></div></section>
    <section class="ac-provenance" aria-labelledby="ac-provenance-title"><div class="ac-provenance-heading"><p class="ac-label">Made for After Court</p><h2 id="ac-provenance-title">About this edition</h2></div><div class="ac-provenance-grid"><div><h3>New AI art</h3><p>${escapeHtml(data.provenance.art)} ${escapeHtml(data.provenance.scenes)}</p></div><div><h3>Words & music</h3><p>${escapeHtml(data.provenance.writing)} ${escapeHtml(data.provenance.music)}</p></div><div><h3>Listening sources</h3><p>${escapeHtml(data.sourceNote)} Checked <time datetime="${escapeHtml(data.sourceCheckedAt)}">3 October 2026</time>.</p><ul>${data.tracks.map(track => `<li><a href="${escapeHtml(track.spotifyUrl)}">${escapeHtml(track.trackTitle)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul></div></div></section>
  </article>`;
}
