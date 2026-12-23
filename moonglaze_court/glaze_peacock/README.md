# Glaze Peacock

A peacock painted in a single breath of cobalt. Its train carries the eyes of every lantern in the court, and it opens them all at once to stare down the moon.

![Glaze Peacock 3d](previews/glaze_peacock-3d.png)

[Standalone add-on](glaze_peacock.mcaddon) · [Blockbench project](glaze_peacock.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:glaze_peacock ~ ~ ~`. This creature rig has 29 bones and 50 cubes. The entity has 18 health. It plays `display` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.7 s

![glaze_peacock full animation reel](previews/glaze_peacock-all.gif)

idle → walk ×2 → display → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glaze_peacock-idle.gif) · 3.6 s · loop | [Walk](previews/glaze_peacock-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![glaze_peacock idle](previews/glaze_peacock-idle.gif) | ![glaze_peacock walk](previews/glaze_peacock-walk.gif) |

| [Display](previews/glaze_peacock-display.gif) · 3.2 s · hold | [Hit](previews/glaze_peacock-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![glaze_peacock display](previews/glaze_peacock-display.gif) | ![glaze_peacock hit](previews/glaze_peacock-hit.gif) |

[Death](previews/glaze_peacock-death.gif) · 2.2 s · hold

![glaze_peacock death](previews/glaze_peacock-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Glaze Peacock front](previews/glaze_peacock-front.png) | ![Glaze Peacock back](previews/glaze_peacock-back.png) | ![Glaze Peacock left](previews/glaze_peacock-left.png) |
| Right | Top | Bottom |
| ![Glaze Peacock right](previews/glaze_peacock-right.png) | ![Glaze Peacock top](previews/glaze_peacock-top.png) | ![Glaze Peacock bottom](previews/glaze_peacock-bottom.png) |

## Artwork

| Editor texture | [32 px icon](glaze_peacock.png) |
| --- | --- |
| ![Glaze Peacock texture](previews/glaze_peacock-texture.png) | ![Glaze Peacock icon](previews/glaze_peacock-icon.png) |

[Geometry](RP/models/entity/glaze_peacock.geo.json) · [Animation](RP/animations/glaze_peacock.animation.json) · [Emissive texture](RP/textures/entity/glaze_peacock.png) · [Behavior](BP/entities/glaze_peacock.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
