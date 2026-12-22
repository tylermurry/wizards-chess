# VR interaction proof · vr-proof-r01

Tyler approved implementation on 2026-12-22. This playable prototype uses the original main-branch pieces. Hardware review and acceptance are pending.

## Try the proof

Start a match in a WebXR headset browser on a secure origin with floor tracking and two controllers. Choose **Enter VR** and look down. The first standing eye height sets the scale for the session. Point and pull the trigger to select. Gold marks your piece and green rings mark legal targets. A red cross rejects an illegal destination. Trigger the selected piece again to cancel.

Squeeze either grip to switch views. Raise the left controller near eye level and aim at its map with the right controller. The cyan dot marks your position on the board. The wrist controls also change views, choose promotions and exit VR. Return to the same match on the flat screen.

The view stays on the entry side during local play. A view change places you on an empty square facing the opposing army. Walking moves the viewpoint directly. At a 1.65 m starting eye height each square spans about 1.76 m, so the wrist map provides access to squares beyond the play space. There is no joystick movement or collision avoidance.

## Browser review

These images use synthetic poses and a simulated WebXR session in Chromium. They show the actual Three.js scene. They cannot establish headset comfort or performance.

[Overview](vr-proof-r01/over.jpg) · [Illegal e5 after selecting e2](vr-proof-r01/bad.jpg) · [Stereo capture](vr-proof-r01/stereo-duel.jpg) · [Return to overview](vr-proof-r01/stereo-return.jpg)

![Pawn height with the left wrist raised after e4 d5](vr-proof-r01/map.jpg)

The simulated controllers played e4, d5 and exd5, with the capture at ground level and Black to move on exit. A second run used the wrist to select e2, change views, play e4 and exit, then re-entered on Black’s turn. Simulated stereo used two views 64 mm apart. Some local server requests for audio reset during the stereo run. A repeat wrist test loaded all 28 sound files from disk. Audio quality was not evaluated.

## Headset review before acceptance

1. Start as each color. Check that both eyes agree on the board position and that pawn eye level feels right when standing. Lean, crouch and step sideways. Inspect the arches, ceiling and floor in every direction.
2. Test hover and selection against a crowded rank. Reject an illegal destination and retry. Check a wrist move, promotion, switching views mid-selection and a capture from both viewpoints.
3. Check an AI response, headset pause and resume, system exit during a move and re-entry. Measure frame timing during idle play and combat. Record the headset, browser, refresh rate and any discomfort.

## Approved scope

The [existing hall](../../dist/hall.webp) sets the lighting and architectural direction. The [overview](../../stage.js#L231) looks down about 58° from horizontal. Start with that sightline by placing the board below and ahead of the player. Let the headset control orientation throughout.

![Current flat hall artwork](../../dist/hall.webp)

## One game, two scales

- Enter VR from the game via WebXR and Three.js. Keep the existing game state, rules, AI, assets and desktop controls. Build a fresh XR control and presentation layer. Exit back to the same match.
- Open in Overview on the player’s side. Offer Enter Board and Return to Overview inside VR. Fade through the scale change to avoid a forced camera dive. Keep the same side, selection and turn.
- Start on a clear tile near friendly pawns. Scale the world so a standing player meets a pawn at eye level. Preserve physical steps, crouching and leaning with floor tracking. Test the usable area in a small room. Physical walking alone may cover only part of the board.
- On the player’s turn, point at a figure or tile. Light the tile, lock a distinct ring on trigger selection and show legal targets. Flash an illegal target red with a cross, keep selection and leave the position unchanged. Accept a legal destination once. During a capture keep both eyes tracked and play the fight in place with no camera cuts or forced movement.
- Attach a live, player-oriented map to the left controller. Raise the wrist to see all pieces, the selected square and the viewer’s position. Lower it to clear the view.
- Extend the floor flush with the board. Test near columns, arches, a vaulted ceiling and firelight on every side using simple geometry. Check depth by stepping sideways and looking back. Reserve detailed castle art for a separate review.

## Original estimate

Budget estimate of 2–4 development days for a rough playable proof with existing pieces and a simple hall, plus hardware tuning. First test a full move, illegal retry and capture in both views, check wrist updates, switch views mid-turn and exit. Check stereo depth, scale, controller alignment, comfort and frame timing on a target headset before acceptance. Desktop simulation cannot verify those qualities. Detailed art, new dependencies and release are outside this approval.

## Desktop input revision 1

Start or resume a match and choose **Enter Board**. Use W and S to walk forward and backward, A and D to strafe, and the mouse to look. If the browser blocks pointer lock, hold the left mouse button and drag to look. Aim with the center dot, click a warrior, then click its destination. Escape returns to the overview without resetting the match. Movement stays within the board edges and can pass through pieces.

[Desktop view in Chrome](vr-proof-r01/desktop.jpg). Local checks covered pointer lock, drag fallback, a first-person e2–e4 move, Escape, overview keyboard input, and simulated XR wrist interaction after the update.
