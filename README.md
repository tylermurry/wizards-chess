# Wizards Chess

Single-page Three.js chess for local play and Stockfish. Requires WebGL 2 and a modern browser. All assets are same-origin. There is no account service or server-side match storage.

## Run and publish

Install the Node version in `.node-version` and Python 3. From the project root:

```sh
npm ci
npm test
npm run build
npm run dev
```

Open [the local game](http://127.0.0.1:8080/) and rebuild after editing JavaScript.
The build replaces `dist/game.js` and `dist/oath-worker.js`. The approved VR models, textures and castle segments are tracked in `dist/`. Keep the rest of `dist/`, which contains the original
HTML, CSS, artwork, fonts, audio, licenses, and Stockfish worker and WASM. Python
is needed for the local development server and optional offline asset tools.

The VR build includes the board and cinematic roster, captures and checkmate. Use Enter Board for desktop walking or Enter VR on a supported headset. The capture build plugin extracts the rig functions from the tracked production studies. Local review files outside the build inputs are unnecessary. Run `node scripts/verify-assets.mjs` after building.

### Play over LAN

Open the game on both devices on the same local network. Select **Play over LAN** and choose opposite colors in either order. Allow microphone access and keep the devices nearby with speakers at low volume. Pairing tones play even when the game is muted. Enter VR once the board loads.

If sound pairing fails, choose **Other options** for QR code or copy and paste. White hosts and Black joins. Exchange the invitation and reply only with your opponent. WebRTC uses a direct connection without a signaling service or relay. Wi-Fi client isolation can prevent a connection. LAN games leave the existing local save intact.

### Production deployment

[Play Wizards Chess on GitHub Pages](https://tylermurry.github.io/wizards-chess/).
[GitHub Actions](https://github.com/tylermurry/wizards-chess/actions) tests and
builds pull requests and pushes to `main`. After a merge it deploys the exact
checked `dist/` artifact to the `github-pages` environment and checks that all
assets match the build. Pages uses the workflow's GitHub permissions.

Open a PR for every change to `main`. Tyler or his designated reviewer must
review the exact head after **Test and build** passes. Record that approval in
the PR. If a commit is added, repeat review and checks before merging. When the
PR was created through Tyler's own GitHub account, he can record a written
approval in the PR conversation. Merge the PR at the reviewed SHA.

### Rollback

Open a PR reverting the offending change while retaining the Pages workflow.
Review and merge it, then verify that the new workflow run succeeds and the
game loads. The deployment history lists the prior Actions runs and commit
SHAs. Reverting through Git keeps the live deployment and `main` aligned.

Saved matches and preferences are stored by browser origin. Existing Site saves
continue to work on the original Site. The new GitHub Pages URL starts with its own
save and settings slots.

## Controls and rules

Tap a piece and its destination or type e2e4. Select the same piece or press Escape to clear. Input locks through animation and engine work. Keyboard activation of buttons uses Enter or Space. Local rotation happens after a turn. Auto quality reduces resolution and shadow detail on small screens or after slow frames. High favors detail. Settings and one completed-turn snapshot are kept in localStorage when available. Resume replays the saved history. Starting another match replaces it.

chess.js 1.4 is authoritative for turn, check, mate, stalemate, legal moves, promotion, en passant and castling. Threefold repetition and the 50-move threshold automatically end play instead of awaiting a claim. This preempts fivefold and 75-move thresholds. Insufficient material follows the library. It does not detect all theoretical dead positions such as locked pawn constructions. No independent combat outcome changes chess.

## Architecture and assets

- app.js owns the DOM, state machine, chess event sequencing and single-threaded Stockfish Worker lifecycle. Engine uses UCI_LimitStrength and approximate Elo 1320–3190 with a 600 ms search budget.
- stage.js builds the physically shaded checkerboard, procedural veining and bump maps, lights, perspective camera, picking, movement and surrender. The chamber is an illustrated backdrop. It has no walkable geometry.
- army.js generates all six original rigid-jointed sculptures with merged armor, weapons, plinths and mounts. No external models. duels.js holds the ordered scripts. fracture.js groups triangles from a posed unit, preserving surface detail, with simplified solid interiors and ballistic debris.
- audio.js mixes stereo effects and music with Web Audio. dist/king.webp and hall.webp are original generated artwork produced for this game. The title portrait is separate from the real-time king.
- Three.js 0.180 (MIT), chess.js 1.4 (BSD-2-Clause), Cinzel and EB Garamond via Fontsource (OFL). See dist/licenses.txt. Stockfish.js 17.1 lite single worker and WASM distributed unmodified from npm stockfish 17.1.0 (GPLv3). See dist/Stockfish.txt and dist/credits.txt.

## Preview captures

Open http://127.0.0.1:8080/#gallery on a fresh load. Choose attacker color and Center, Corner or Crowded, then a pair. The first letter attacks. P pawn, N knight, B bishop, R rook, Q queen, K king. Staging bypasses chess legality for inspection. The gallery only runs on localhost and 127.0.0.1. The following matrix lists opening / response / finish / camera variant.

|Attacker|Pawn|Knight|Bishop|Rook|Queen|
|---|---|---|---|---|---|
|P|jab / block / cut / 1|duck / rear / jab / 2|cut / parry / jab / 3|jab / wall / low / 4|low / riposte / jab / 5|
|N|sweep / block / down / 2|jab / rear / sweep / 4|down / slip / cut / 1|ride / wall / down / 5|sweep / parry / jab / 3|
|B|jab / slip / down / 4|sweep / rear / low / 5|cut / parry / sweep / 2|duck / counter / jab / 3|down / riposte / cut / 1|
|R|down / block / sweep / 5|brace / rear / down / 3|sweep / slip / down / 4|down / wall / cut / 1|low / riposte / sweep / 2|
|Q|cut / block / jab / 3|low / rear / cut / 1|jab / parry / low / 5|slip / counter / down / 2|sweep / riposte / cut / 4|
|K|brace / block / cut / 4|down / rear / jab / 1|cut / parry / down / 5|jab / wall / sweep / 3|brace / riposte / low / 2|

## QA and remaining work

npm test substitutes a headless renderer and a fixed 50 ms simulation tick. 180 timelines passed across 30 pairs, two colors and three setups. Checks include finite camera transforms, elapsed duration, hidden defender, attacker placement, debris cleanup and camera reset. Also passed castling, en passant, promotion captures into each piece, self-check, illegal castle, stalemate, insufficient material, repetition, fifty moves, mate, surrender, reset and rotation. These tests do not measure visual quality.

Remote Chromium checks included menu, computer opening as White, local e4 d5 exd5, keyboard Fool's Mate, result and rematch, persistence and a rook vs knight corner preview. Portrait previews used 390×844 and 820×870 embedded viewports. A phone-width Low capture logged 31 frames over 4.67 seconds, an isolated Low corner duel 41 over 4.62, and a Low desktop surrender 17 over 3.71. High opening movement logged 3 frames over 1.09 seconds. Animation timing is clamped for stalls. These results fall below the requested performance goals. Real mobile and desktop GPU performance, audible mix, full interruption recovery, all matchup visuals and exhaustive rapid input are unverified.

Art limitations include stylized segmented bodies, sliding bases, approximated contact and weapon reach, simplified horse gait, procedural gestures instead of individually skinned animation clips, repeated camera and attack motifs, a static hall plate, and potential clipping. Finishing strikes fracture the surface at once. Checkmate uses a bowed king and staggered fragment bursts instead of full skeletal kneeling and spreading crack maps. A production realism pass still needs sculpted and skinned models, paired animation cleanup, a modeled chamber, authored destruction and recorded orchestral and stone sound assets.

## Second edition • December 19

Piece letters default to Normal. Use Settings to choose Off, Normal or Large. The overlay maps P, N, B, R, Q and K to occupied squares, follows the camera orientation, and hides during action. The second edition combat camera follows a continuous orbit with smooth acceleration and deceleration over a 5.65 second timeline. It takes approximately 1.5 seconds to descend and 1.56 seconds to return. Reduced motion reduces the orbit and push.

The previous geometry was replaced. The original generated character studies in art/ show front, side and back views. Run `node bake.mjs` to regenerate dist/stone/ from the studies. patterns.js defines three-dimensional section curves for body parts, horse anatomy, armor and garments. army.js lofts the surfaces, fits UVs, builds joint and weapon hierarchies and batches motionless geometry. The two active fighters receive denser geometry and material relief when High or full Auto is active. The costumes are rigid parts with projected detail. Capes can stretch and overlap, hands and swords can intersect, and individual facial features and hair are largely texture detail. These assets do not have the sculpt detail, deformation or paired motion capture of a studio production.

Additional QA passed 180 simulated fights and 64 sampled camera paths with orientation continuity and matching overview endpoints. Browser tests covered the three label options, restored game, phone-size e4 d5 exd5, and gallery duels including a crowded king against queen. Renderer diagnostics count simulation time with capped deltas, not real wall time. The remote preview produced 31 frames in one mobile-width duel and 16 in a crowded High duel, well short of the target. The physical device frame rate is unverified.

## Third edition

direction.js directs the 5.85 second capture with edits on the parry, wind-up and release. Reduced motion retains a continuous shot. impact.js adds heated cracks, sparks and dust. focus.js adds depth blur at full quality. The figures still use procedural animation with approximate weapon contact. Performance depends on WebGL hardware.

The 26 MP3 files ship with the game. To regenerate them offline run python score.py and python foley.py with NumPy, SciPy, ffmpeg, libfluidsynth.so.3 and TimGM6mb installed. The music bus carries the ambient score, three battle variations and the victory theme. Effects include the two-note check cue. Checkmate has a separate finish.

## Continuous finish and fire

The camera cuts at 34.4% and 48.5% of the duel. The last shot widens through the strike and fracture, then rises back to the board. At low frame rates this section can take longer to preserve contact frames. The camera tests check zoom, translation and orientation around the impact.

Run python fire.py alongside the other audio scripts to regenerate the 23-second hearth bed, 17-second ember layer and short flare. The two crossfaded loops vary independently. The full game now includes 28 sound files.

## Current capture camera

Every capture follows one uninterrupted camera path in camera.js. The descent lasts 2.55 seconds and the return lasts 2.65 seconds. The central 2.691 seconds retain the combat timing. The music offset preserves the parry and fracture cues. The timeline may run longer when frames drop to protect the strike. All 320 sampled paths now check camera position, orientation and lens continuity throughout the shot.
