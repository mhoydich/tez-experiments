# After Court — first impressions

The same original art and listening edition lives at RALLY `/after-court/` and PointCast `/pickleball/after-court/`. Host shells keep each site's identity. Neither page requires a music player, an account, or browser JavaScript to read.

Canonical content, HTML renderer and scoped styles are RALLY `src/after-court/{data.js,render.js,styles.css}`. Mirror these files unchanged to PointCast `src/lib/after-court/`. Both hosts carry the same `manifest.json` with module and asset SHA-256 values and a content fingerprint. Keep the six files in `public/images/after-court/` identical. Change the canonical source first, mirror it, regenerate the manifest from module and asset hashes, and validate both hosts before approving a coordinated release. Do not alter the earlier pickleball-home mirror as part of this edition.

Run from either repository:

```sh
node scripts/verify-after-court-mirror.mjs --rally /absolute/rally/project --pointcast /absolute/pointcast/project
```

RALLY's public site build prerenders its page and JSON. PointCast prerenders the Astro page and JSON route. RALLY uses `npm run build:site`, `npm run test:home` and `npm run test:after-court`; PointCast uses scoped source tests and `npm run build:bare` when the shared build lane is available. Never use RALLY's contract-deployment command to publish pages. PointCast publishing follows `docs/OPERATIONS.md`.

The three original artworks were generated with OpenAI on 3 October 2026 from new descriptive prompts. A personally cataloged July 18 Midjourney coastal archive informed the visual brief; those source images are not embedded in this feature. Inspected source catalog references include `morning-hours-lauds-6` and `votive-window-5a` at PointCast commit `551bd6e62b4126a811cbc5eba7e4ea831c5bc5c0`. Generated scenes are imaginary and identify no real courts. No lyrics, audio, Spotify UI, or album-cover artwork is reproduced. Artwork original and web-file hashes are retained in the coordinator's generation receipts and the shared manifest.

The screenshot supplied the selection and sequence. Exact owned playlist URL remains unverified, so public content uses three verified individual Spotify links and `playlistUrl: null`. Individual times are omitted because catalog editions and screenshot display rounding differ. Snoop Dogg's selection carries an explicit label. Listening notes are original interpretations, with an editorial byline and no artist affiliation claim. The date is `createdAt`; publication remains a separate approval step.
