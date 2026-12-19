# Moon Moth

A moth that only flies when the moon sits in the pool. It fans the lanterns with four pale wings and never lands on a lit one.

![Moon Moth 3d](previews/moon_moth-3d.png)

[Standalone add-on](moon_moth.mcaddon) · [Blockbench project](moon_moth.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:moon_moth ~ ~ ~`. This creature rig has 12 bones and 21 cubes. The entity has 8 health. It plays `dust` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.9 s

![moon_moth full animation reel](previews/moon_moth-all.gif)

idle → fly ×3 → dust → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/moon_moth-idle.gif) · 3.2 s · loop | [Fly](previews/moon_moth-fly.gif) · 1 s · loop |
|:---:|:---:|
| ![moon_moth idle](previews/moon_moth-idle.gif) | ![moon_moth fly](previews/moon_moth-fly.gif) |

| [Dust](previews/moon_moth-dust.gif) · 2.4 s · hold | [Hit](previews/moon_moth-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![moon_moth dust](previews/moon_moth-dust.gif) | ![moon_moth hit](previews/moon_moth-hit.gif) |

[Death](previews/moon_moth-death.gif) · 2 s · hold

![moon_moth death](previews/moon_moth-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Moon Moth front](previews/moon_moth-front.png) | ![Moon Moth back](previews/moon_moth-back.png) | ![Moon Moth left](previews/moon_moth-left.png) |
| Right | Top | Bottom |
| ![Moon Moth right](previews/moon_moth-right.png) | ![Moon Moth top](previews/moon_moth-top.png) | ![Moon Moth bottom](previews/moon_moth-bottom.png) |

## Artwork

| Editor texture | [32 px icon](moon_moth.png) |
| --- | --- |
| ![Moon Moth texture](previews/moon_moth-texture.png) | ![Moon Moth icon](previews/moon_moth-icon.png) |

[Geometry](RP/models/entity/moon_moth.geo.json) · [Animation](RP/animations/moon_moth.animation.json) · [Emissive texture](RP/textures/entity/moon_moth.png) · [Behavior](BP/entities/moon_moth.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
