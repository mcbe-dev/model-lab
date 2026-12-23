# Musk Ox

A musk ox walks at the back of the caravan and breaks the wind for everyone in front. Its saddlebags hold the spare tent pegs.

![Musk Ox 3d](previews/musk_ox-3d.png)

Download the [standalone add-on](musk_ox.mcaddon), open the [Blockbench project](musk_ox.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:musk_ox ~ ~ ~`. This creature rig has 38 bones and 82 cubes. The entity has 40 health. It plays `snort` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.7 s

![musk_ox full animation reel](previews/musk_ox-all.gif)

idle → walk ×2 → snort → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/musk_ox-idle.gif) · 4.6 s · loop | [Walk](previews/musk_ox-walk.gif) · 1.4 s · loop |
|:---:|:---:|
| ![musk_ox idle](previews/musk_ox-idle.gif) | ![musk_ox walk](previews/musk_ox-walk.gif) |

| [Snort](previews/musk_ox-snort.gif) · 4.4 s · hold | [Hit](previews/musk_ox-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![musk_ox snort](previews/musk_ox-snort.gif) | ![musk_ox hit](previews/musk_ox-hit.gif) |

[Death](previews/musk_ox-death.gif) · 2.6 s · hold

![musk_ox death](previews/musk_ox-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Musk Ox front](previews/musk_ox-front.png) | ![Musk Ox back](previews/musk_ox-back.png) | ![Musk Ox left](previews/musk_ox-left.png) |
| Right | Top | Bottom |
| ![Musk Ox right](previews/musk_ox-right.png) | ![Musk Ox top](previews/musk_ox-top.png) | ![Musk Ox bottom](previews/musk_ox-bottom.png) |

## Artwork

| Editor texture | [32 px icon](musk_ox.png) |
| --- | --- |
| ![Musk Ox texture](previews/musk_ox-texture.png) | ![Musk Ox icon](previews/musk_ox-icon.png) |

Source files: [Geometry](RP/models/entity/musk_ox.geo.json), [Animation](RP/animations/musk_ox.animation.json), [Emissive texture](RP/textures/entity/musk_ox.png), [Behavior](BP/entities/musk_ox.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
