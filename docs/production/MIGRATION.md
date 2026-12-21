# Phase 1 migration

## Source and published parity

Sites reported public version 6 as successfully published at the [original
Site](https://wizards-chess.tylermurry.chatgpt.site/). Both the published version
record and the recovered Git branch resolved to
`37ad46aee1230b050b10af8c8a1c79816113c3ed`. The public repository preserves the six source revisions under
`sites-v6-baseline` at `3226939afdb830667a20e90d69b8d97ee75c7e54`. Git hashes
changed because the private Sites hosting binding was stripped from each tree
before publishing the history. The original Sites remote was only
used to recover the checkout. A verified, read-only Git bundle is retained
locally as `sites-v6-37ad46a.bundle`.

```text
Bundle SHA-256  3f8a96a6f665c8c43ac6c068b1035ed690d8d363b67e4e4d516192211
game.js SHA-256 19925f707f3613a506167b85cdafd7eb638025e9a69efa0e57f858a8c3746f32
```

The original build regenerated the checked-in `game.js` byte for byte using
`npm ci` and the locked esbuild. All 46 non-HTML asset responses from the original
public Site matched the checkout bytes. The original root response matched the
HTML after removing an injected Cloudflare challenge script. The migration
rebuild also leaves `dist/` byte-identical to the baseline.

## Source inventory

| Layer | Recovered implementation |
| --- | --- |
| Runtime | Static HTML/CSS and ES modules bundled by esbuild 0.28.2. Three.js 0.180.0 renders via WebGL 2. |
| Chess | chess.js 1.4.0 rules engine and Stockfish.js 17.1.0 lite single-threaded browser worker and WASM. |
| Artwork | Original procedural board and statues, seven offline PNG studies and their projected WebP textures, a WebP menu illustration and chamber backdrop. No GLB or other model downloads. |
| Audio | 28 bundled MP3s, generated offline and mixed via Web Audio. Scripts for optional regeneration are retained. |
| Fonts | Local Cinzel and EB Garamond WOFF2 files. |
| Storage | Origin-scoped `wizardsMatch` and `wizardsPrefs` in browser localStorage. No shared data store, network AI, auth, or runtime environment variables. |
| Build and test | npm lockfile and `npm ci`, `npm test`, `npm run build`, and Python 3 development server via `npm run dev`. |
| Hosting | Original manifest declared a static Sites deployment of `dist/`. Independent hosting uses a GitHub Pages workflow that publishes only `dist/`. |
| Licenses | Three.js MIT, chess.js BSD-2-Clause, fonts OFL, Stockfish GPLv3. `dist/credits.txt` links the original Stockfish package and upstream source. Bundled worker and WASM match the files in the locked npm package. Original game assets are retained in Tyler's private source repo for his public game. |

The full history passed Git object verification. Reviewed the historical path
inventory and searched historical text for common credential and private key
patterns. The recovered project has no Git LFS pointer files. Deployable output
has 47 files and 20,632,487 bytes. Stockfish's 7,280,741-byte WASM is the largest
file in the deployable output and in recovered Git history. The deployed site is below the
[GitHub Pages size limit](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

## Verification and known limitations

- Existing tests passed for 180 staged duels, 320 continuous camera paths, 12
  sculpture variants, special moves, chess rules, surrender, reset, and rotation.
- The original and local builds both passed desktop Chrome checks for audio
  unlock, WebGL, illegal-move rejection, a capture cinematic and return to the
  board, saved match reload, and a Stockfish opening move. Both builds also
  passed emulated 390 × 844 Chrome touch selection and capture.
- The original app requires WebGL 2. Its automatic draw thresholds, performance
  limits and other pre-existing constraints are recorded in the README.
- The locked version of `sharp` triggers an existing npm audit finding for
  its native image libraries. It is used by the offline artwork bake script.
  The browser bundle, CI build and deployed game do not import it.
- Saved games and preferences are origin-specific. The original Site and
  GitHub Pages each keep their own save and preferences.

## Production release

The [live game](https://tylermurry.github.io/wizards-chess/) runs from merge
commit `8109f4646448eb51a33bf1ac606fb98b4012ca56`. GitHub Pages deployment
`8742328078` succeeded through [GitHub Actions run 50926378424](https://github.com/tylermurry/wizards-chess/actions/runs/50926378424).
All 47 cache-busted asset requests matched the checked build byte for byte and
served expected MIME types. An unknown route returned HTTP 404.

Live Chrome at 1440 × 900 and 390 × 844 passed the opening screen, WebGL board,
audio unlock, illegal-move rejection, capture and return to the board, and
reload/resume. Desktop passed a Stockfish opening with the browser worker and
WASM. The 390 × 844 emulation passed touch selection and capture. Mobile
hardware performance remains unmeasured. The original Site stayed live.

Protected `main` requires a PR and a passing **Test and build** check, including
for repository administrators. Owner review is recorded manually. The Pages
environment accepts deployments from `main`. Rollback is documented in the
[README](../../README.md#rollback).
