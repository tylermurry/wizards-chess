# Castle section r01 · Moonlit landing

Tyler approved [castle-r01 A](../castle-r01/README.md) at `0cbfdd8`. This first section is isolated from the published game. The decision is whether to carry its stone, slate, iron, flame and moonlight treatment around the hall, retaining the option A entrance. The rear doors show the proposed oak finish on the existing study geometry.

[Compare the original and the empty 3D hall](index.html) · [Walk through the build](http://127.0.0.1:8197/)

Choose Two Players, Begin Match, then Enter Board. Use WASD and drag to look. Press **8** for the empty reference angle, **1** to restore the pieces, **4** for a brazier and **2** for the door sample. Press Escape to return to the ordinary game. These camera shortcuts are for desktop review only.

![Real game at pawn height](view1.jpg)

[Overview](view3.jpg) · [Brazier](view4.jpg) · [Wide](view7.jpg) · [Close](view6.jpg) · [Portrait crop](view9.jpg) · [Door sample](view2.jpg) · [Stereo overview](stereo-above.jpg) · [Stereo floor](stereo-floor.jpg)

## What changed

The Blender model includes nine stone steps, clustered shafts, recessed galleries, pointed windows with quatrefoils, and iron baskets. An offline visibility pass stores occlusion, fire exposure and moon visibility in the mesh. The shader adds surface wear, fire flicker, moving embers and a shaft of light. The floor estimates the reflected fire direction for each eye. The reference artwork is only in the comparison viewer.

The slate reflections are softer and the masonry more regular than the reference. Flame shapes use animated camera-facing surfaces inside the 3D baskets. The rear and sides still use blockout geometry. The 6,132,244-byte uncompressed landing GLB is for review. Hardware tuning and a physical headset review remain open.

## Rendering checks

Headless Chromium with SwiftShader, Low, 960 × 720 combined, two synthetic 480 × 720 views at 64 mm separation. Each result uses 60 browser frame intervals after warmup. These are software-rendered timings, not headset measurements or GPU timings.

| Scene | Median | 95th percentile |
| --- | ---: | ---: |
| Validated room above | 40.5 ms | 45.6 ms |
| Landing above | 67.9 ms | 69.6 ms |
| Validated room at pawn height | 36.6 ms | 38.6 ms |
| Landing at pawn height | 68.4 ms | 73.0 ms |

The first pass measured 91.0 and 99.9 ms median respectively. Compiling separate surface variants and culling hidden faces reduced cost. Final combined stereo counts were 776 calls and 522,768 triangles above, 354 calls and 395,692 triangles at pawn height, including the game. Profile on the target headset before adopting this detail level throughout the chamber.

## Reproduce

From the repository root with the existing dependencies, run `node docs/production/castle-section-r01/preview.mjs`. The review server bundles the game in memory and serves only on loopback. To regenerate the model and light positions with Blender 5.3.1 run `/Applications/Blender.app/Contents/MacOS/Blender -b -t 4 --python-exit-code 1 -P docs/production/castle-section-r01/bake.py`, then restart the review server.
