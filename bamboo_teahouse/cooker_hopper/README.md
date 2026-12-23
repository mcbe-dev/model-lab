# Cooker Hopper

A rice cooker that sits on its own little stove and gets about on one big brass spring. The lid rattles and lets off a puff of steam every time it lands.

![Cooker Hopper 3d](previews/cooker_hopper-3d.png)

[Standalone add-on](cooker_hopper.mcaddon) · [Blockbench project](cooker_hopper.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:cooker_hopper ~ ~ ~`. This creature rig has 14 bones and 66 cubes. The entity has 24 health. It plays `boil` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.2 s

![cooker_hopper full animation reel](previews/cooker_hopper-all.gif)

idle → hop ×3 → boil → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/cooker_hopper-idle.gif) · 2.4 s · loop | [Hop](previews/cooker_hopper-hop.gif) · 0.8 s · loop |
|:---:|:---:|
| ![cooker_hopper idle](previews/cooker_hopper-idle.gif) | ![cooker_hopper hop](previews/cooker_hopper-hop.gif) |

| [Boil](previews/cooker_hopper-boil.gif) · 2.6 s · hold | [Hit](previews/cooker_hopper-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![cooker_hopper boil](previews/cooker_hopper-boil.gif) | ![cooker_hopper hit](previews/cooker_hopper-hit.gif) |

[Death](previews/cooker_hopper-death.gif) · 2.4 s · hold

![cooker_hopper death](previews/cooker_hopper-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Cooker Hopper front](previews/cooker_hopper-front.png) | ![Cooker Hopper back](previews/cooker_hopper-back.png) | ![Cooker Hopper left](previews/cooker_hopper-left.png) |
| Right | Top | Bottom |
| ![Cooker Hopper right](previews/cooker_hopper-right.png) | ![Cooker Hopper top](previews/cooker_hopper-top.png) | ![Cooker Hopper bottom](previews/cooker_hopper-bottom.png) |

## Artwork

| Editor texture | [32 px icon](cooker_hopper.png) |
| --- | --- |
| ![Cooker Hopper texture](previews/cooker_hopper-texture.png) | ![Cooker Hopper icon](previews/cooker_hopper-icon.png) |

[Geometry](RP/models/entity/cooker_hopper.geo.json) · [Animation](RP/animations/cooker_hopper.animation.json) · [Emissive texture](RP/textures/entity/cooker_hopper.png) · [Behavior](BP/entities/cooker_hopper.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
