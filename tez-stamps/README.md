# tez-stamps

**Deployed (MAINNET)**: registry `KT1PT6DHgiH4dxhUS2Tj8dzaeNsc4ygy5nBo`
(LIGO 1.15.6) — stampz.xyz points here.
**Deployed (Shadownet)**: registry `KT1MSMyZDAhhNN7TLHoZYttRBfpURnnzgg3P`
(LIGO 1.15.6). Types 0 "First Steps" (open), 1 "Showed Up" (open),
2 "Shipped" (signed) — thumbnails are on-chain data URIs.

**Live at [www.stampz.xyz](https://www.stampz.xyz)** — Cloudflare Pages project
`stampz`. DNS: Namecheap ALIAS @ / CNAME www → stampz.pages.dev. Merging here
doesn't change the site. To put a commit live, set `commit` in
`sister-sites/stampz.json` in [mhoydich/pointcast](https://github.com/mhoydich/pointcast/tree/main/sister-sites)
and merge that: GitHub builds it with the contract addresses in that file,
tries it at a test address, checks it, and then puts it live. To go back, put
the old commit back.

Template #2 in the tez-experiments series. The verificational primitive:

**do a thing → prove the thing → receive a stamp.**

A stamp is a soulbound FA2 token — non-transferable proof of participation, bound to the wallet forever. Stamps are what turn a seeded wallet (see `tez-onboard`) into an accumulating identity, and they're the raw material for activity-derived traits in `tez-nouns`.

## Pages — the office prints public one-sheets

**stampz.xyz/?p=`tz1…`&nbsp;or&nbsp;`name.tez`** — every passport gets a public
page: portrait, name, links, and the stamp strip. A link-in-bio where every
fact is already on-chain, and nothing new had to be deployed:

- **Links are casts.** A `link`-kind cast of `label | https://url` prints a
  link on your page; the newest cast per label wins; `label |` (empty url)
  retires it. The page is the current reading of your append-only tower.
- **Names are Tezos Domains.** `?p=name.tez` resolves through tzkt; a
  reverse record becomes the page's display name and canonical URL.
- **Utility:** QR code of the page, `save contact` (vCard with your links),
  `embed` (iframe snippet, served bare at `?embed=addr`), and the office
  lookup accepts addresses and `.tez` names alike.

Edit from your passport's **page desk** pane — every edit is a public cast,
forever. Growth path: signed-stamp issuers can print QR pages at events;
any app that reads the tower can render the same page.

The public wire and top-casters board count only human casts (kind 0 note,
1 link, 2 art). Machine anchors (kind 3) never enter either, including
when an account also publishes human casts. The board paginates the full
human history before ranking; a failed page leaves it empty rather than
showing partial totals. `VITE_HIDDEN_CASTERS` can still hide specific
addresses, but no anchor address needs to be configured.

## The model

```
   TASK                    VERIFIER                 STAMP
   "attend the thing"  →   signs attestation    →   FA2 token_id=N
   "finish the lesson" →   or on-chain check    →   minted to wallet,
   "tap the drum 100x" →   or open self-claim   →   non-transferable
```

- Each **stamp type** is one FA2 `token_id` with TZIP-21 metadata (name, image, what it attests).
- Each stamp type has a **gate**: who's allowed to trigger the mint.
  - `open` — anyone can self-claim (attendance-style, honor system)
  - `issuer` — only a designated issuer address mints (e.g. your backend verifies the task, then mints)
  - `signed` — user submits an off-chain signature from the issuer; contract verifies and mints. No relayer needed: the *user* pays the fee but can't forge the stamp.
- **Soulbound**: `transfer` fails for everyone except mint (from `None`) and optional issuer burn. Your history isn't for sale.

## What's in the box

```
tez-stamps/
├── contracts/
│   └── stamps.jsligo      # FA2 (TZIP-12) soulbound stamp registry
├── src/
│   ├── main.js            # connect + view your stamp passport
│   ├── claim.js           # open-claim and signed-claim flows
│   └── style.css
├── scripts/
│   ├── deploy.js          # originate the registry
│   ├── add-stamp-type.js  # create a new stamp type with metadata + gate
│   ├── issue.js           # issuer-mints a stamp to an address
│   └── sign-claim.js      # issuer signs an off-chain claim voucher
├── index.html
└── package.json
```

## Quick start

```bash
npm install
docker run --rm -v "$PWD":"$PWD" -w "$PWD" ligolang/ligo:1.6.0 \
  compile contract contracts/stamps.jsligo -o contracts/stamps.tz
node scripts/deploy.js
node scripts/add-stamp-type.js "First Steps" "Completed onboarding" open
npm run dev
```

> Verified: compiles clean with LIGO **1.15.6** (any 1.x should work; expect only `Tezos` → `Tezos.Next` deprecation warnings). No docker on your machine? A static `ligo` binary works the same: `ligo compile contract <file> -o <out>`.

## Education through activity

A curriculum is just an ordered list of stamp types with `signed` gates. The chain is the gradebook:

1. Lesson page checks the wallet's stamps to decide what's unlocked.
2. Learner completes the activity; your verifier signs a voucher.
3. Learner submits the voucher; the contract mints the stamp; the next lesson unlocks.

No accounts, no database of progress. The wallet *is* the transcript, portable to any app that reads the registry.

## Composing forward

`tez-nouns` reads this registry at mint time: the stamps a wallet holds deterministically influence the traits its noun gets. See `TRAITS.md` for the derivation spec.

## License

CC0. Proliferate.
