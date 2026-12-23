# Moon Fox

A fox that stole a drop of moonlight from the pool and hid it in the tip of its tail. The court has let it keep the light.

![Moon Fox 3d](previews/moon_fox-3d.png)

[Standalone add-on](moon_fox.mcaddon) · [Blockbench project](moon_fox.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:moon_fox ~ ~ ~`. This creature rig has 24 bones and 49 cubes. The entity has 16 health. It plays `pounce` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![moon_fox full animation reel](previews/moon_fox-all.gif)

idle → walk ×3 → pounce → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/moon_fox-idle.gif) · 3.6 s · loop | [Walk](previews/moon_fox-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![moon_fox idle](previews/moon_fox-idle.gif) | ![moon_fox walk](previews/moon_fox-walk.gif) |

| [Pounce](previews/moon_fox-pounce.gif) · 2 s · hold | [Hit](previews/moon_fox-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![moon_fox pounce](previews/moon_fox-pounce.gif) | ![moon_fox hit](previews/moon_fox-hit.gif) |

[Death](previews/moon_fox-death.gif) · 2.2 s · hold

![moon_fox death](previews/moon_fox-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Moon Fox front](previews/moon_fox-front.png) | ![Moon Fox back](previews/moon_fox-back.png) | ![Moon Fox left](previews/moon_fox-left.png) |
| Right | Top | Bottom |
| ![Moon Fox right](previews/moon_fox-right.png) | ![Moon Fox top](previews/moon_fox-top.png) | ![Moon Fox bottom](previews/moon_fox-bottom.png) |

## Artwork

| Editor texture | [32 px icon](moon_fox.png) |
| --- | --- |
| ![Moon Fox texture](previews/moon_fox-texture.png) | ![Moon Fox icon](previews/moon_fox-icon.png) |

[Geometry](RP/models/entity/moon_fox.geo.json) · [Animation](RP/animations/moon_fox.animation.json) · [Emissive texture](RP/textures/entity/moon_fox.png) · [Behavior](BP/entities/moon_fox.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
