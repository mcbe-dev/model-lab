# Lantern Bat

A fruit bat that sleeps inside the paper lanterns and carries their glow out on its belly. Lantern keepers follow it to find the lamps that have gone dark.

![Lantern Bat 3d](previews/lantern_bat-3d.png)

[Standalone add-on](lantern_bat.mcaddon) · [Blockbench project](lantern_bat.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:lantern_bat ~ ~ ~`. This creature rig has 17 bones and 51 cubes. The entity has 8 health. It plays `loop` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![lantern_bat full animation reel](previews/lantern_bat-all.gif)

idle → fly ×3 → loop → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lantern_bat-idle.gif) · 2.4 s · loop | [Fly](previews/lantern_bat-fly.gif) · 1 s · loop |
|:---:|:---:|
| ![lantern_bat idle](previews/lantern_bat-idle.gif) | ![lantern_bat fly](previews/lantern_bat-fly.gif) |

| [Loop](previews/lantern_bat-loop.gif) · 2 s · hold | [Hit](previews/lantern_bat-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lantern_bat loop](previews/lantern_bat-loop.gif) | ![lantern_bat hit](previews/lantern_bat-hit.gif) |

[Death](previews/lantern_bat-death.gif) · 2 s · hold

![lantern_bat death](previews/lantern_bat-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lantern Bat front](previews/lantern_bat-front.png) | ![Lantern Bat back](previews/lantern_bat-back.png) | ![Lantern Bat left](previews/lantern_bat-left.png) |
| Right | Top | Bottom |
| ![Lantern Bat right](previews/lantern_bat-right.png) | ![Lantern Bat top](previews/lantern_bat-top.png) | ![Lantern Bat bottom](previews/lantern_bat-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lantern_bat.png) |
| --- | --- |
| ![Lantern Bat texture](previews/lantern_bat-texture.png) | ![Lantern Bat icon](previews/lantern_bat-icon.png) |

[Geometry](RP/models/entity/lantern_bat.geo.json) · [Animation](RP/animations/lantern_bat.animation.json) · [Emissive texture](RP/textures/entity/lantern_bat.png) · [Behavior](BP/entities/lantern_bat.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
