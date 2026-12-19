# Moon Saluki

A sighthound that races the moon along the terrace rim every night and has never once let it win. Its feathered ears stream behind it like banners.

![Moon Saluki 3d](previews/moon_saluki-3d.png)

[Standalone add-on](moon_saluki.mcaddon) · [Blockbench project](moon_saluki.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:moon_saluki ~ ~ ~`. This creature rig has 12 bones and 30 cubes. The entity has 18 health. It plays `bow` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.7 s

![moon_saluki full animation reel](previews/moon_saluki-all.gif)

idle → walk ×3 → bow → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/moon_saluki-idle.gif) · 4 s · loop | [Walk](previews/moon_saluki-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![moon_saluki idle](previews/moon_saluki-idle.gif) | ![moon_saluki walk](previews/moon_saluki-walk.gif) |

| [Bow](previews/moon_saluki-bow.gif) · 2.6 s · hold | [Hit](previews/moon_saluki-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![moon_saluki bow](previews/moon_saluki-bow.gif) | ![moon_saluki hit](previews/moon_saluki-hit.gif) |

[Death](previews/moon_saluki-death.gif) · 2.4 s · hold

![moon_saluki death](previews/moon_saluki-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Moon Saluki front](previews/moon_saluki-front.png) | ![Moon Saluki back](previews/moon_saluki-back.png) | ![Moon Saluki left](previews/moon_saluki-left.png) |
| Right | Top | Bottom |
| ![Moon Saluki right](previews/moon_saluki-right.png) | ![Moon Saluki top](previews/moon_saluki-top.png) | ![Moon Saluki bottom](previews/moon_saluki-bottom.png) |

## Artwork

| Editor texture | [32 px icon](moon_saluki.png) |
| --- | --- |
| ![Moon Saluki texture](previews/moon_saluki-texture.png) | ![Moon Saluki icon](previews/moon_saluki-icon.png) |

[Geometry](RP/models/entity/moon_saluki.geo.json) · [Animation](RP/animations/moon_saluki.animation.json) · [Emissive texture](RP/textures/entity/moon_saluki.png) · [Behavior](BP/entities/moon_saluki.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
