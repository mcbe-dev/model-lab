# Tea Whisk Hedgehog

A hedgehog whose spines grew in like the tines of a bamboo tea whisk. It froths a bowl of matcha by shaking itself, and nobody else is allowed to try.

![Tea Whisk Hedgehog 3d](previews/tea_whisk_hedgehog-3d.png)

[Standalone add-on](tea_whisk_hedgehog.mcaddon) · [Blockbench project](tea_whisk_hedgehog.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:tea_whisk_hedgehog ~ ~ ~`. This creature rig has 8 bones and 29 cubes. The entity has 12 health. It plays `whisk` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.7 s

![tea_whisk_hedgehog full animation reel](previews/tea_whisk_hedgehog-all.gif)

idle → walk ×4 → whisk → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tea_whisk_hedgehog-idle.gif) · 3.2 s · loop | [Walk](previews/tea_whisk_hedgehog-walk.gif) · 0.7 s · loop |
|:---:|:---:|
| ![tea_whisk_hedgehog idle](previews/tea_whisk_hedgehog-idle.gif) | ![tea_whisk_hedgehog walk](previews/tea_whisk_hedgehog-walk.gif) |

| [Whisk](previews/tea_whisk_hedgehog-whisk.gif) · 2.4 s · hold | [Hit](previews/tea_whisk_hedgehog-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![tea_whisk_hedgehog whisk](previews/tea_whisk_hedgehog-whisk.gif) | ![tea_whisk_hedgehog hit](previews/tea_whisk_hedgehog-hit.gif) |

[Death](previews/tea_whisk_hedgehog-death.gif) · 2 s · hold

![tea_whisk_hedgehog death](previews/tea_whisk_hedgehog-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tea Whisk Hedgehog front](previews/tea_whisk_hedgehog-front.png) | ![Tea Whisk Hedgehog back](previews/tea_whisk_hedgehog-back.png) | ![Tea Whisk Hedgehog left](previews/tea_whisk_hedgehog-left.png) |
| Right | Top | Bottom |
| ![Tea Whisk Hedgehog right](previews/tea_whisk_hedgehog-right.png) | ![Tea Whisk Hedgehog top](previews/tea_whisk_hedgehog-top.png) | ![Tea Whisk Hedgehog bottom](previews/tea_whisk_hedgehog-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tea_whisk_hedgehog.png) |
| --- | --- |
| ![Tea Whisk Hedgehog texture](previews/tea_whisk_hedgehog-texture.png) | ![Tea Whisk Hedgehog icon](previews/tea_whisk_hedgehog-icon.png) |

[Geometry](RP/models/entity/tea_whisk_hedgehog.geo.json) · [Animation](RP/animations/tea_whisk_hedgehog.animation.json) · [Emissive texture](RP/textures/entity/tea_whisk_hedgehog.png) · [Behavior](BP/entities/tea_whisk_hedgehog.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
