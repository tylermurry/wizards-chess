# Production status

## Fight Performance r01 on LAN Multiplayer r02

Tyler requested release to GitHub Pages. Branch `release/lan-fight-performance-r01` applies the capture performance work from `459ddd0` to `74148ef`. It prepares shaders and debris before impact, retains synchronous playback as a fallback and keeps the LAN turn protocol unchanged. Local tests, including mounted fragment playback, and the 93-asset build check passed. Headset frame pacing remains unverified. Follow the release PR for checked revision approval and deployment.

## LAN Multiplayer r02

Tyler requested publication to GitHub Pages from the tested VR release. Branch `release/lan-multiplayer-r02` keeps Court Board r02 and adds automatic sound pairing by color, QR codes and text exchange. The production game and worker match the VR build. Chrome tests using simulated microphone input recovered from a late start and a missed reply. Physical headset audio and cross-device networking remain unverified. See the release PR for the checked revision, approval and merge status.

## Court Board r02

Tyler approved the ivory and Nero board on 2026-12-23. This release applies the finishes to idle pieces, movement, captures and the finale. The source models, textures and game rules are unchanged. The README requires review of the checked PR commit before deployment.

## VR release r01

The release branch packages the approved six roles, movement, 30 capture matchups, checkmate, castle and WebXR controls. The production build includes 90 files (122 MB). Physical headset and phone testing remain open. The original Site is unchanged. Review the checked PR head before merging to main.

## Migration history

- Phase 1, faithful migration of published Wizards Chess v6.
- Active branch is `migration/github-pages`. Gate M acceptance is pending.
- Original source is `37ad46aee1230b050b10af8c8a1c79816113c3ed`. The public
  `sites-v6-baseline` tag preserves that tree with the original hosting binding removed.
- Tyler approved public source and selected GitHub Pages for independent hosting.
- Next step is migration PR review, deployment, and live parity verification.
- Gate M must be accepted before the first creative review.

See [migration evidence](MIGRATION.md) and [approval history](APPROVALS.md).
