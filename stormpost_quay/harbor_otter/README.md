# Harbor Otter

An otter ties every airship to the quay with a knot from its grandmother. Nobody else can untie it, including the otter.

![Harbor Otter 3d](previews/harbor_otter-3d.png)

[Standalone add-on](harbor_otter.mcaddon) · [Blockbench project](harbor_otter.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:harbor_otter ~ ~ ~`. This creature rig has 9 bones and 34 cubes. The entity has 14 health. It plays `lookout` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![harbor_otter full animation reel](previews/harbor_otter-all.gif)

idle → lope ×4 → lookout → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/harbor_otter-idle.gif) · 3.2 s · loop | [Lope](previews/harbor_otter-lope.gif) · 0.7 s · loop |
|:---:|:---:|
| ![harbor_otter idle](previews/harbor_otter-idle.gif) | ![harbor_otter lope](previews/harbor_otter-lope.gif) |

| [Lookout](previews/harbor_otter-lookout.gif) · 3.2 s · hold | [Hit](previews/harbor_otter-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![harbor_otter lookout](previews/harbor_otter-lookout.gif) | ![harbor_otter hit](previews/harbor_otter-hit.gif) |

[Death](previews/harbor_otter-death.gif) · 1.8 s · hold

![harbor_otter death](previews/harbor_otter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Harbor Otter front](previews/harbor_otter-front.png) | ![Harbor Otter back](previews/harbor_otter-back.png) | ![Harbor Otter left](previews/harbor_otter-left.png) |
| Right | Top | Bottom |
| ![Harbor Otter right](previews/harbor_otter-right.png) | ![Harbor Otter top](previews/harbor_otter-top.png) | ![Harbor Otter bottom](previews/harbor_otter-bottom.png) |

## Artwork

| Editor texture | [32 px icon](harbor_otter.png) |
| --- | --- |
| ![Harbor Otter texture](previews/harbor_otter-texture.png) | ![Harbor Otter icon](previews/harbor_otter-icon.png) |

[Geometry](RP/models/entity/harbor_otter.geo.json) · [Animation](RP/animations/harbor_otter.animation.json) · [Emissive texture](RP/textures/entity/harbor_otter.png) · [Behavior](BP/entities/harbor_otter.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
