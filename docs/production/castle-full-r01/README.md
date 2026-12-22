# Castle full r01 · Environment acceptance

[Play the local build](http://127.0.0.1:8198/) · [Approved section](../castle-section-r01/README.md) · [Layout A](../castle-r01/README.md)

Choose **Two Players → Begin Match → Enter Board**. Walk with WASD and drag to look. Press **2** for the entrance, **5** for the vault, **7** to inspect the doors and **8** to compare the empty chamber with the original. **1** returns to the front. Escape leaves the board. The review cameras are desktop only. In WebXR, start with **Enter VR** and use the grip to descend.

| Reference or approved study | Full chamber |
| --- | --- |
| ![Original background](../../../dist/hall.webp) | ![Empty chamber](view8.jpg) |
| ![Approved landing](../castle-section-r01/view1.jpg) | ![Across the board](view1.jpg) |
| ![Layout A](../castle-r01/gate2.jpg) | ![Grand entrance](view2.jpg) |
| ![Ceiling study](../castle-r01/gate5.jpg) | ![Finished rib vault](view5.jpg) |

[Overhead](view3.jpg) · [Side aisle](view4.jpg) · [Gallery](view6.jpg) · [Door hardware](view7.jpg) · [Portrait crop](view9.jpg) · [Stereo entrance](stereo-doors.jpg) · [Stereo vault](stereo-vault.jpg)

The original image defines the landing. The unseen walls extend its stone, slate, moonlight and firelight around the board. I chose dark oak, iron straps and brass details for the entrance and repeated the brass along the vault ribs. The landing uses the approved mesh with compact vertex storage. The flames use animated camera-facing surfaces and floor reflections are approximate. These choices keep the lighting inexpensive in stereo. Captures keep the player's viewpoint.

## Rendering checks

Chrome for Testing on Apple M5 with Metal, Auto quality, simulated WebXR with two 1440 × 1536 views on a 60 Hz browser clock. Each sample lasts 2.3 seconds after warmup except the 7.6-second capture. Intervals measure browser callbacks. Fence times measure elapsed time from callback start through GPU completion and include polling overhead. Draw counts cover both eyes in the last sampled frame.

| View | Frames | Median / p95 interval (ms) | Median / p95 fence (ms) | Calls |
| --- | ---: | ---: | ---: | ---: |
| Above | 139 | 16.7 / 17.6 | 8.1 / 12.7 | 588 |
| Floor | 138 | 16.7 / 17.6 | 6.8 / 11.2 | 310 |
| exd5 | 456 | 16.7 / 17.6 | 8.5 / 13.6 | 496 |
| Half turn | 137 | 16.7 / 20.1 | 7.2 / 15.9 | 180 |
| Entrance | 138 | 16.7 / 17.5 | 6.3 / 9.8 | 180 |
| Looking up | 139 | 16.7 / 17.6 | 6.0 / 7.4 | 180 |

The approved section under the same fixture returned 410 frames during capture and 778 calls above. The full room uses 1,479,733 bytes of compressed geometry across five files. Repeated bays share geometry and materials. Either eye can keep a bay visible. The build batches board surfaces, instances resting contact shadows, caches idle shadows and adjusts peripheral resolution where the headset exposes refresh rate and foveation controls.

The controller test played e4, d5 and exd5, switched to floor view and exited. Desktop entry, reference toggle, movement, look and exit passed. Physical headset refresh, compositor drops, sustained heat and comfort remain unmeasured. The turn had the least headroom. Check repeated turns and captures on the target headset before release.

## Reproduce

From the repo root, run `node docs/production/castle-full-r01/preview.mjs`. The server builds in memory and serves the committed gzip files on loopback. No production files change. Run `npm test`, `node scripts/verify-assets.mjs` and `node docs/production/castle-full-r01/check.mjs`. With Playwright and Chromium available, run `TOUR=1 node docs/production/castle-full-r01/profile.cjs` to measure and refresh stereo images. CHROME can point to Chrome for Testing. To rebuild geometry from this directory run `blender -b --python-exit-code 1 -P bake.py` then `node pack.mjs`.

**Decision requested** — Accept **castle-full-r01** for integration by reviewed PR, or identify the view that needs revision. I recommend accepting the visual finish and retaining physical headset validation as a release check. Both Sites and GitHub Pages remain unchanged.
