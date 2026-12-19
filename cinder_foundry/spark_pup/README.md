# Spark Pup

The hound's pup still trips over its ears. It chases the sparks that bounce off the anvil and pounces on the ones that land.

![Spark Pup 3d](previews/spark_pup-3d.png)

[Standalone add-on](spark_pup.mcaddon) · [Blockbench project](spark_pup.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:spark_pup ~ ~ ~`. This juvenile rig has 9 bones and 20 cubes. The entity has 10 health. It plays `pounce` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10 s

![spark_pup full animation reel](previews/spark_pup-all.gif)

idle → walk ×5 → pounce → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/spark_pup-idle.gif) · 2.4 s · loop | [Walk](previews/spark_pup-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![spark_pup idle](previews/spark_pup-idle.gif) | ![spark_pup walk](previews/spark_pup-walk.gif) |

| [Pounce](previews/spark_pup-pounce.gif) · 2.2 s · hold | [Hit](previews/spark_pup-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![spark_pup pounce](previews/spark_pup-pounce.gif) | ![spark_pup hit](previews/spark_pup-hit.gif) |

[Death](previews/spark_pup-death.gif) · 1.6 s · hold

![spark_pup death](previews/spark_pup-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Spark Pup front](previews/spark_pup-front.png) | ![Spark Pup back](previews/spark_pup-back.png) | ![Spark Pup left](previews/spark_pup-left.png) |
| Right | Top | Bottom |
| ![Spark Pup right](previews/spark_pup-right.png) | ![Spark Pup top](previews/spark_pup-top.png) | ![Spark Pup bottom](previews/spark_pup-bottom.png) |

## Artwork

| Editor texture | [32 px icon](spark_pup.png) |
| --- | --- |
| ![Spark Pup texture](previews/spark_pup-texture.png) | ![Spark Pup icon](previews/spark_pup-icon.png) |

[Geometry](RP/models/entity/spark_pup.geo.json) · [Animation](RP/animations/spark_pup.animation.json) · [Emissive texture](RP/textures/entity/spark_pup.png) · [Behavior](BP/entities/spark_pup.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
