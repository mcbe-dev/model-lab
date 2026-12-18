# Dumpling Trio

Three dumplings escaped the same basket and never agreed on a leader. They settle arguments by standing on each other.

![Dumpling Trio 3d](previews/dumpling_trio-3d.png)

[Standalone add-on](dumpling_trio.mcaddon) · [Blockbench project](dumpling_trio.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:dumpling_trio ~ ~ ~`. This creature rig has 22 bones and 54 cubes. The entity has 18 health. It plays `tower` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.6 s

![dumpling_trio full animation reel](previews/dumpling_trio-all.gif)

idle → hop ×3 → tower → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/dumpling_trio-idle.gif) · 2.4 s · loop | [Hop](previews/dumpling_trio-hop.gif) · 0.9 s · loop |
|:---:|:---:|
| ![dumpling_trio idle](previews/dumpling_trio-idle.gif) | ![dumpling_trio hop](previews/dumpling_trio-hop.gif) |

| [Tower](previews/dumpling_trio-tower.gif) · 4.4 s · hold | [Hit](previews/dumpling_trio-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![dumpling_trio tower](previews/dumpling_trio-tower.gif) | ![dumpling_trio hit](previews/dumpling_trio-hit.gif) |

[Death](previews/dumpling_trio-death.gif) · 1.8 s · hold

![dumpling_trio death](previews/dumpling_trio-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Dumpling Trio front](previews/dumpling_trio-front.png) | ![Dumpling Trio back](previews/dumpling_trio-back.png) | ![Dumpling Trio left](previews/dumpling_trio-left.png) |
| Right | Top | Bottom |
| ![Dumpling Trio right](previews/dumpling_trio-right.png) | ![Dumpling Trio top](previews/dumpling_trio-top.png) | ![Dumpling Trio bottom](previews/dumpling_trio-bottom.png) |

## Artwork

| Editor texture | [32 px icon](dumpling_trio.png) |
| --- | --- |
| ![Dumpling Trio texture](previews/dumpling_trio-texture.png) | ![Dumpling Trio icon](previews/dumpling_trio-icon.png) |

[Geometry](RP/models/entity/dumpling_trio.geo.json) · [Animation](RP/animations/dumpling_trio.animation.json) · [Emissive texture](RP/textures/entity/dumpling_trio.png) · [Behavior](BP/entities/dumpling_trio.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
