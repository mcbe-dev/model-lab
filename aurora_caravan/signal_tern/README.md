# Signal Tern

An arctic tern flies from one end of the world to the other and carries the caravan’s messages on the way. It never stops to ask for directions.

![Signal Tern 3d](previews/signal_tern-3d.png)

Download the [standalone add-on](signal_tern.mcaddon), open the [Blockbench project](signal_tern.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:signal_tern ~ ~ ~`. This creature rig has 11 bones and 23 cubes. The entity has 10 health. It plays `dive` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.7 s

![signal_tern full animation reel](previews/signal_tern-all.gif)

idle ×2 → fly ×3 → dive → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/signal_tern-idle.gif) · 1.6 s · loop | [Fly](previews/signal_tern-fly.gif) · 0.8 s · loop |
|:---:|:---:|
| ![signal_tern idle](previews/signal_tern-idle.gif) | ![signal_tern fly](previews/signal_tern-fly.gif) |

| [Dive](previews/signal_tern-dive.gif) · 2.8 s · hold | [Hit](previews/signal_tern-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![signal_tern dive](previews/signal_tern-dive.gif) | ![signal_tern hit](previews/signal_tern-hit.gif) |

[Death](previews/signal_tern-death.gif) · 2 s · hold

![signal_tern death](previews/signal_tern-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Signal Tern front](previews/signal_tern-front.png) | ![Signal Tern back](previews/signal_tern-back.png) | ![Signal Tern left](previews/signal_tern-left.png) |
| Right | Top | Bottom |
| ![Signal Tern right](previews/signal_tern-right.png) | ![Signal Tern top](previews/signal_tern-top.png) | ![Signal Tern bottom](previews/signal_tern-bottom.png) |

## Artwork

| Editor texture | [32 px icon](signal_tern.png) |
| --- | --- |
| ![Signal Tern texture](previews/signal_tern-texture.png) | ![Signal Tern icon](previews/signal_tern-icon.png) |

Source files: [Geometry](RP/models/entity/signal_tern.geo.json), [Animation](RP/animations/signal_tern.animation.json), [Emissive texture](RP/textures/entity/signal_tern.png), [Behavior](BP/entities/signal_tern.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
