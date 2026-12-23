# Glaze Darter

A dragonfly patrols the lantern row on four painted panes. It stops in midair to check each flame.

![Glaze Darter 3d](previews/glaze_darter-3d.png)

[Standalone add-on](glaze_darter.mcaddon) · [Blockbench project](glaze_darter.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:glaze_darter ~ ~ ~`. This creature rig has 38 bones and 107 cubes. The entity has 10 health. It plays `dart` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![glaze_darter full animation reel](previews/glaze_darter-all.gif)

idle → fly ×3 → dart → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glaze_darter-idle.gif) · 2.6 s · loop | [Fly](previews/glaze_darter-fly.gif) · 1 s · loop |
|:---:|:---:|
| ![glaze_darter idle](previews/glaze_darter-idle.gif) | ![glaze_darter fly](previews/glaze_darter-fly.gif) |

| [Dart](previews/glaze_darter-dart.gif) · 2 s · hold | [Hit](previews/glaze_darter-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![glaze_darter dart](previews/glaze_darter-dart.gif) | ![glaze_darter hit](previews/glaze_darter-hit.gif) |

[Death](previews/glaze_darter-death.gif) · 2.4 s · hold

![glaze_darter death](previews/glaze_darter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Glaze Darter front](previews/glaze_darter-front.png) | ![Glaze Darter back](previews/glaze_darter-back.png) | ![Glaze Darter left](previews/glaze_darter-left.png) |
| Right | Top | Bottom |
| ![Glaze Darter right](previews/glaze_darter-right.png) | ![Glaze Darter top](previews/glaze_darter-top.png) | ![Glaze Darter bottom](previews/glaze_darter-bottom.png) |

## Artwork

| Editor texture | [32 px icon](glaze_darter.png) |
| --- | --- |
| ![Glaze Darter texture](previews/glaze_darter-texture.png) | ![Glaze Darter icon](previews/glaze_darter-icon.png) |

[Geometry](RP/models/entity/glaze_darter.geo.json) · [Animation](RP/animations/glaze_darter.animation.json) · [Emissive texture](RP/textures/entity/glaze_darter.png) · [Behavior](BP/entities/glaze_darter.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
