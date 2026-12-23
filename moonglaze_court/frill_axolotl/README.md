# Frill Axolotl

An axolotl that lives under the lily pads and breathes through six glass petals. They glow brighter whenever someone drops a coin in the pool.

![Frill Axolotl 3d](previews/frill_axolotl-3d.png)

[Standalone add-on](frill_axolotl.mcaddon) · [Blockbench project](frill_axolotl.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:frill_axolotl ~ ~ ~`. This creature rig has 36 bones and 78 cubes. The entity has 12 health. It plays `smile` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.3 s

![frill_axolotl full animation reel](previews/frill_axolotl-all.gif)

idle → walk ×2 → smile → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/frill_axolotl-idle.gif) · 3.2 s · loop | [Walk](previews/frill_axolotl-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![frill_axolotl idle](previews/frill_axolotl-idle.gif) | ![frill_axolotl walk](previews/frill_axolotl-walk.gif) |

| [Smile](previews/frill_axolotl-smile.gif) · 2.4 s · hold | [Hit](previews/frill_axolotl-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![frill_axolotl smile](previews/frill_axolotl-smile.gif) | ![frill_axolotl hit](previews/frill_axolotl-hit.gif) |

[Death](previews/frill_axolotl-death.gif) · 2 s · hold

![frill_axolotl death](previews/frill_axolotl-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Frill Axolotl front](previews/frill_axolotl-front.png) | ![Frill Axolotl back](previews/frill_axolotl-back.png) | ![Frill Axolotl left](previews/frill_axolotl-left.png) |
| Right | Top | Bottom |
| ![Frill Axolotl right](previews/frill_axolotl-right.png) | ![Frill Axolotl top](previews/frill_axolotl-top.png) | ![Frill Axolotl bottom](previews/frill_axolotl-bottom.png) |

## Artwork

| Editor texture | [32 px icon](frill_axolotl.png) |
| --- | --- |
| ![Frill Axolotl texture](previews/frill_axolotl-texture.png) | ![Frill Axolotl icon](previews/frill_axolotl-icon.png) |

[Geometry](RP/models/entity/frill_axolotl.geo.json) · [Animation](RP/animations/frill_axolotl.animation.json) · [Emissive texture](RP/textures/entity/frill_axolotl.png) · [Behavior](BP/entities/frill_axolotl.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
