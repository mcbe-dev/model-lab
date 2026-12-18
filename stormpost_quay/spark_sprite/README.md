# Spark Sprite

The spark that runs the sorting machine after dark. It leaves scorch marks on overdue mail.

![Spark Sprite 3d](previews/spark_sprite-3d.png)

[Standalone add-on](spark_sprite.mcaddon) · [Blockbench project](spark_sprite.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:spark_sprite ~ ~ ~`. This creature rig has 9 bones and 25 cubes. The entity has 14 health. It plays `flare` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:spark_sprite,c=1] modelling:zap
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 11.45 s

![spark_sprite full animation reel](previews/spark_sprite-all.gif)

idle → drift ×2 → flare → zap → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/spark_sprite-idle.gif) · 2.4 s · loop | [Drift](previews/spark_sprite-drift.gif) · 1.2 s · loop |
|:---:|:---:|
| ![spark_sprite idle](previews/spark_sprite-idle.gif) | ![spark_sprite drift](previews/spark_sprite-drift.gif) |

| [Flare](previews/spark_sprite-flare.gif) · 2 s · once | [Zap](previews/spark_sprite-zap.gif) · 1.4 s · once |
|:---:|:---:|
| ![spark_sprite flare](previews/spark_sprite-flare.gif) | ![spark_sprite zap](previews/spark_sprite-zap.gif) |

| [Hit](previews/spark_sprite-hit.gif) · 0.4 s · once | [Death](previews/spark_sprite-death.gif) · 1.8 s · hold |
|:---:|:---:|
| ![spark_sprite hit](previews/spark_sprite-hit.gif) | ![spark_sprite death](previews/spark_sprite-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Spark Sprite front](previews/spark_sprite-front.png) | ![Spark Sprite back](previews/spark_sprite-back.png) | ![Spark Sprite left](previews/spark_sprite-left.png) |
| Right | Top | Bottom |
| ![Spark Sprite right](previews/spark_sprite-right.png) | ![Spark Sprite top](previews/spark_sprite-top.png) | ![Spark Sprite bottom](previews/spark_sprite-bottom.png) |

## Artwork

| Editor texture | [32 px icon](spark_sprite.png) |
| --- | --- |
| ![Spark Sprite texture](previews/spark_sprite-texture.png) | ![Spark Sprite icon](previews/spark_sprite-icon.png) |

[Geometry](RP/models/entity/spark_sprite.geo.json) · [Animation](RP/animations/spark_sprite.animation.json) · [Emissive texture](RP/textures/entity/spark_sprite.png) · [Behavior](BP/entities/spark_sprite.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
