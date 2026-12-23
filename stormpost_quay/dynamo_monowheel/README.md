# Dynamo Monowheel

A dynamo that rides inside its own wheel. It charges the quay lamps as it rolls, and on stormy nights it spins on the spot until its antenna sparks.

![Dynamo Monowheel 3d](previews/dynamo_monowheel-3d.png)

[Standalone add-on](dynamo_monowheel.mcaddon) · [Blockbench project](dynamo_monowheel.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:dynamo_monowheel ~ ~ ~`. This creature rig has 16 bones and 71 cubes. The entity has 28 health. It plays `spark` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![dynamo_monowheel full animation reel](previews/dynamo_monowheel-all.gif)

idle → roll ×2 → spark → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/dynamo_monowheel-idle.gif) · 2.4 s · loop | [Roll](previews/dynamo_monowheel-roll.gif) · 1.2 s · loop |
|:---:|:---:|
| ![dynamo_monowheel idle](previews/dynamo_monowheel-idle.gif) | ![dynamo_monowheel roll](previews/dynamo_monowheel-roll.gif) |

| [Spark](previews/dynamo_monowheel-spark.gif) · 3 s · hold | [Hit](previews/dynamo_monowheel-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![dynamo_monowheel spark](previews/dynamo_monowheel-spark.gif) | ![dynamo_monowheel hit](previews/dynamo_monowheel-hit.gif) |

[Death](previews/dynamo_monowheel-death.gif) · 2.2 s · hold

![dynamo_monowheel death](previews/dynamo_monowheel-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Dynamo Monowheel front](previews/dynamo_monowheel-front.png) | ![Dynamo Monowheel back](previews/dynamo_monowheel-back.png) | ![Dynamo Monowheel left](previews/dynamo_monowheel-left.png) |
| Right | Top | Bottom |
| ![Dynamo Monowheel right](previews/dynamo_monowheel-right.png) | ![Dynamo Monowheel top](previews/dynamo_monowheel-top.png) | ![Dynamo Monowheel bottom](previews/dynamo_monowheel-bottom.png) |

## Artwork

| Editor texture | [32 px icon](dynamo_monowheel.png) |
| --- | --- |
| ![Dynamo Monowheel texture](previews/dynamo_monowheel-texture.png) | ![Dynamo Monowheel icon](previews/dynamo_monowheel-icon.png) |

[Geometry](RP/models/entity/dynamo_monowheel.geo.json) · [Animation](RP/animations/dynamo_monowheel.animation.json) · [Emissive texture](RP/textures/entity/dynamo_monowheel.png) · [Behavior](BP/entities/dynamo_monowheel.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
