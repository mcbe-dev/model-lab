# Pestle Rabbit

A rabbit who came down from the moon for the tea and stayed to grind it. Every leaf in the house passes through its stone mortar.

![Pestle Rabbit 3d](previews/pestle_rabbit-3d.png)

[Standalone add-on](pestle_rabbit.mcaddon) · [Blockbench project](pestle_rabbit.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:pestle_rabbit ~ ~ ~`. This creature rig has 13 bones and 38 cubes. The entity has 16 health. It plays `pound` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.7 s

![pestle_rabbit full animation reel](previews/pestle_rabbit-all.gif)

idle → hop ×3 → pound → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/pestle_rabbit-idle.gif) · 3.2 s · loop | [Hop](previews/pestle_rabbit-hop.gif) · 0.8 s · loop |
|:---:|:---:|
| ![pestle_rabbit idle](previews/pestle_rabbit-idle.gif) | ![pestle_rabbit hop](previews/pestle_rabbit-hop.gif) |

| [Pound](previews/pestle_rabbit-pound.gif) · 2.8 s · hold | [Hit](previews/pestle_rabbit-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![pestle_rabbit pound](previews/pestle_rabbit-pound.gif) | ![pestle_rabbit hit](previews/pestle_rabbit-hit.gif) |

[Death](previews/pestle_rabbit-death.gif) · 2 s · hold

![pestle_rabbit death](previews/pestle_rabbit-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Pestle Rabbit front](previews/pestle_rabbit-front.png) | ![Pestle Rabbit back](previews/pestle_rabbit-back.png) | ![Pestle Rabbit left](previews/pestle_rabbit-left.png) |
| Right | Top | Bottom |
| ![Pestle Rabbit right](previews/pestle_rabbit-right.png) | ![Pestle Rabbit top](previews/pestle_rabbit-top.png) | ![Pestle Rabbit bottom](previews/pestle_rabbit-bottom.png) |

## Artwork

| Editor texture | [32 px icon](pestle_rabbit.png) |
| --- | --- |
| ![Pestle Rabbit texture](previews/pestle_rabbit-texture.png) | ![Pestle Rabbit icon](previews/pestle_rabbit-icon.png) |

[Geometry](RP/models/entity/pestle_rabbit.geo.json) · [Animation](RP/animations/pestle_rabbit.animation.json) · [Emissive texture](RP/textures/entity/pestle_rabbit.png) · [Behavior](BP/entities/pestle_rabbit.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
