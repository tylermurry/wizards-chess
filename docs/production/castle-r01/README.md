# Castle r01 · 3D layout review

The [original hall](../../../dist/hall.webp) sets the target. This is a low-detail spatial study using the real game board and pieces. The private site still runs the validated VR proof.

[Walk through the local study](http://127.0.0.1:8196/). Choose **Two Players**, **Begin Match**, then **Enter Board**. Walk with WASD and drag to look. The toolbar and keys 1–7 jump to review viewpoints. **Swap rear** reloads the study with the other end wall. Start a new match and choose **Rear**. The local server can be restarted from the repository with `node docs/production/castle-r01/preview.mjs`.

## What to judge

The board sits level with a dark floor inside a long hall. A broad stair and three windows establish the far end. Paired braziers lead toward the stair. Clustered piers, a second gallery and overhead ribs continue around the player. The camera can move between ranks and look in every direction. Walking stays on the board.

![Front at pawn height](gate1.jpg)

[Overview](gate3.jpg) · [Aisle](gate4.jpg) · [Ceiling](gate5.jpg) · [Close camera study](gate6.jpg) · [Wide composition](gate7.jpg) · [Portrait crop](gate8.jpg)

These are desktop renders with the interface hidden. The close camera is a framing test only. The prototype has static flame shapes, simple color gradients, flat stone and approximate joins. The hotter foreground flames need darker baskets. No hardware performance measurements yet.

## The unseen wall

| A · Great doors | B · Second stair |
| --- | --- |
| ![Entry doors](gate2.jpg) | ![Mirrored stair](mirror2.jpg) |
| Recommended. The doors give the room an entrance and distinguish the two sides at a glance. | Repeats the original composition for both players and saves modeling time, but makes orientation harder. |

## Approval requested

Approve the castle-r01 layout with A or B and these material directions for a first finished section. Keep the board, pieces, controls and audio unchanged.

- Cool grey cut stone with worn edges on arches, columns, galleries and vaults.
- Dark slate flagstones with broken reflections of the firelight.
- Blackened iron baskets with amber flame and soft spill. Option A adds dark oak doors with matching iron straps.
- Pale blue leaded windows with a restrained diagonal shaft of light above the landing.

Estimate 1–2 development days to finish one representative section and check it beside the reference in desktop and headset views. Bake most lighting into the environment, limiting animated light to the fires. This trades fully moving shadows for lower stereo rendering cost. Review that section and measure frame time before extending the finish around the room. No new runtime dependency or publication proposed at this gate.
