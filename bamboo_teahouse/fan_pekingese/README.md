# Fan Pekingese

A pekingese who carries a red folding fan where its tail should be. It opens the fan with a snap whenever a guest admires it, and sometimes when nobody does.

![Fan Pekingese 3d](previews/fan_pekingese-3d.png)

[Standalone add-on](fan_pekingese.mcaddon) · [Blockbench project](fan_pekingese.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:fan_pekingese ~ ~ ~`. This creature rig has 32 bones and 81 cubes. The entity has 16 health. It plays `flourish` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.6 s

![fan_pekingese full animation reel](previews/fan_pekingese-all.gif)

idle → walk ×4 → flourish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/fan_pekingese-idle.gif) · 4.4 s · loop | [Walk](previews/fan_pekingese-walk.gif) · 0.7 s · loop |
|:---:|:---:|
| ![fan_pekingese idle](previews/fan_pekingese-idle.gif) | ![fan_pekingese walk](previews/fan_pekingese-walk.gif) |

| [Flourish](previews/fan_pekingese-flourish.gif) · 3.4 s · hold | [Hit](previews/fan_pekingese-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![fan_pekingese flourish](previews/fan_pekingese-flourish.gif) | ![fan_pekingese hit](previews/fan_pekingese-hit.gif) |

[Death](previews/fan_pekingese-death.gif) · 2.6 s · hold

![fan_pekingese death](previews/fan_pekingese-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Fan Pekingese front](previews/fan_pekingese-front.png) | ![Fan Pekingese back](previews/fan_pekingese-back.png) | ![Fan Pekingese left](previews/fan_pekingese-left.png) |
| Right | Top | Bottom |
| ![Fan Pekingese right](previews/fan_pekingese-right.png) | ![Fan Pekingese top](previews/fan_pekingese-top.png) | ![Fan Pekingese bottom](previews/fan_pekingese-bottom.png) |

## Artwork

| Editor texture | [32 px icon](fan_pekingese.png) |
| --- | --- |
| ![Fan Pekingese texture](previews/fan_pekingese-texture.png) | ![Fan Pekingese icon](previews/fan_pekingese-icon.png) |

[Geometry](RP/models/entity/fan_pekingese.geo.json) · [Animation](RP/animations/fan_pekingese.animation.json) · [Emissive texture](RP/textures/entity/fan_pekingese.png) · [Behavior](BP/entities/fan_pekingese.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
