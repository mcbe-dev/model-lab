# Postbox Strider

A postbox grew tired of waiting for letters. It now walks the quay on four legs and opens its door to anyone with a stamp.

![Postbox Strider 3d](previews/postbox_strider-3d.png)

[Standalone add-on](postbox_strider.mcaddon) · [Blockbench project](postbox_strider.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:postbox_strider ~ ~ ~`. This creature rig has 21 bones and 105 cubes. The entity has 34 health. It plays `deliver` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.3 s

![postbox_strider full animation reel](previews/postbox_strider-all.gif)

idle → walk ×3 → deliver → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/postbox_strider-idle.gif) · 4 s · loop | [Walk](previews/postbox_strider-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![postbox_strider idle](previews/postbox_strider-idle.gif) | ![postbox_strider walk](previews/postbox_strider-walk.gif) |

| [Deliver](previews/postbox_strider-deliver.gif) · 3.4 s · hold | [Hit](previews/postbox_strider-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![postbox_strider deliver](previews/postbox_strider-deliver.gif) | ![postbox_strider hit](previews/postbox_strider-hit.gif) |

[Death](previews/postbox_strider-death.gif) · 2.6 s · hold

![postbox_strider death](previews/postbox_strider-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Postbox Strider front](previews/postbox_strider-front.png) | ![Postbox Strider back](previews/postbox_strider-back.png) | ![Postbox Strider left](previews/postbox_strider-left.png) |
| Right | Top | Bottom |
| ![Postbox Strider right](previews/postbox_strider-right.png) | ![Postbox Strider top](previews/postbox_strider-top.png) | ![Postbox Strider bottom](previews/postbox_strider-bottom.png) |

## Artwork

| Editor texture | [32 px icon](postbox_strider.png) |
| --- | --- |
| ![Postbox Strider texture](previews/postbox_strider-texture.png) | ![Postbox Strider icon](previews/postbox_strider-icon.png) |

[Geometry](RP/models/entity/postbox_strider.geo.json) · [Animation](RP/animations/postbox_strider.animation.json) · [Emissive texture](RP/textures/entity/postbox_strider.png) · [Behavior](BP/entities/postbox_strider.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
