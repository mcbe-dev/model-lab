# Aurora Moto

A narrow snow motorbike for the courier run. Its stove tank carries an aurora porthole for a headlight, and the striped tail cowl folds open for a booster when the trail runs straight.

![Aurora Moto 3d](previews/aurora_moto-3d.png)

Download the [standalone add-on](aurora_moto.mcaddon), open the [Blockbench project](aurora_moto.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:aurora_moto ~ ~ ~`. Right-click the kart to take its open seat and drive it with the movement keys. This vehicle rig has 45 bones and 87 cubes. The kart has 26 health. Without a rider it plays `show_off` every twelve seconds. Steering, drift, sparks and suspension pitch are weighted layers over the drive clips. See [Racing the karts](../#racing-the-karts) for the drift events.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:aurora_moto,c=1] modelling:start
/event entity @e[type=modelling:aurora_moto,c=1] modelling:boost
/event entity @e[type=modelling:aurora_moto,c=1] modelling:nitro
/event entity @e[type=modelling:aurora_moto,c=1] modelling:item
/event entity @e[type=modelling:aurora_moto,c=1] modelling:spin
/event entity @e[type=modelling:aurora_moto,c=1] modelling:launch
/event entity @e[type=modelling:aurora_moto,c=1] modelling:slip
/event entity @e[type=modelling:aurora_moto,c=1] modelling:bump
/event entity @e[type=modelling:aurora_moto,c=1] modelling:ramp_jump
/event entity @e[type=modelling:aurora_moto,c=1] modelling:respawn
/event entity @e[type=modelling:aurora_moto,c=1] modelling:show_off
/event entity @e[type=modelling:aurora_moto,c=1] modelling:finish
```

<!-- clips:start -->

## Animation gallery · 26 clips

### All animations · 55.35 s

![aurora_moto full animation reel](previews/aurora_moto-all.gif)

idle → drive ×3 → reverse ×3 → steer left → steer right → drift left → drift right → spark 1 → spark 2 → spark 3 → surge → brake → start → boost → nitro → item → spin → launch → slip → bump → ramp jump → respawn → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/aurora_moto-idle.gif) · 2 s · loop | [Drive](previews/aurora_moto-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![aurora_moto idle](previews/aurora_moto-idle.gif) | ![aurora_moto drive](previews/aurora_moto-drive.gif) |

| [Reverse](previews/aurora_moto-reverse.gif) · 1 s · loop | [Steer left](previews/aurora_moto-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![aurora_moto reverse](previews/aurora_moto-reverse.gif) | ![aurora_moto steer_left](previews/aurora_moto-steer_left.gif) |

| [Steer right](previews/aurora_moto-steer_right.gif) · 2 s · loop | [Drift left](previews/aurora_moto-drift_left.gif) · 2 s · loop |
|:---:|:---:|
| ![aurora_moto steer_right](previews/aurora_moto-steer_right.gif) | ![aurora_moto drift_left](previews/aurora_moto-drift_left.gif) |

| [Drift right](previews/aurora_moto-drift_right.gif) · 2 s · loop | [Spark 1](previews/aurora_moto-spark_1.gif) · 2 s · loop |
|:---:|:---:|
| ![aurora_moto drift_right](previews/aurora_moto-drift_right.gif) | ![aurora_moto spark_1](previews/aurora_moto-spark_1.gif) |

| [Spark 2](previews/aurora_moto-spark_2.gif) · 2 s · loop | [Spark 3](previews/aurora_moto-spark_3.gif) · 2 s · loop |
|:---:|:---:|
| ![aurora_moto spark_2](previews/aurora_moto-spark_2.gif) | ![aurora_moto spark_3](previews/aurora_moto-spark_3.gif) |

| [Surge](previews/aurora_moto-surge.gif) · 2 s · loop | [Brake](previews/aurora_moto-brake.gif) · 2 s · loop |
|:---:|:---:|
| ![aurora_moto surge](previews/aurora_moto-surge.gif) | ![aurora_moto brake](previews/aurora_moto-brake.gif) |

| [Start](previews/aurora_moto-start.gif) · 3 s · hold | [Boost](previews/aurora_moto-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![aurora_moto start](previews/aurora_moto-start.gif) | ![aurora_moto boost](previews/aurora_moto-boost.gif) |

| [Nitro](previews/aurora_moto-nitro.gif) · 3 s · hold | [Item](previews/aurora_moto-item.gif) · 1.2 s · hold |
|:---:|:---:|
| ![aurora_moto nitro](previews/aurora_moto-nitro.gif) | ![aurora_moto item](previews/aurora_moto-item.gif) |

| [Spin](previews/aurora_moto-spin.gif) · 1.4 s · hold | [Launch](previews/aurora_moto-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![aurora_moto spin](previews/aurora_moto-spin.gif) | ![aurora_moto launch](previews/aurora_moto-launch.gif) |

| [Slip](previews/aurora_moto-slip.gif) · 1.2 s · hold | [Bump](previews/aurora_moto-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![aurora_moto slip](previews/aurora_moto-slip.gif) | ![aurora_moto bump](previews/aurora_moto-bump.gif) |

| [Ramp jump](previews/aurora_moto-ramp_jump.gif) · 1.4 s · hold | [Respawn](previews/aurora_moto-respawn.gif) · 2 s · hold |
|:---:|:---:|
| ![aurora_moto ramp_jump](previews/aurora_moto-ramp_jump.gif) | ![aurora_moto respawn](previews/aurora_moto-respawn.gif) |

| [Show off](previews/aurora_moto-show_off.gif) · 2.6 s · hold | [Finish](previews/aurora_moto-finish.gif) · 2.4 s · hold |
|:---:|:---:|
| ![aurora_moto show_off](previews/aurora_moto-show_off.gif) | ![aurora_moto finish](previews/aurora_moto-finish.gif) |

| [Hit](previews/aurora_moto-hit.gif) · 0.5 s · hold | [Death](previews/aurora_moto-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![aurora_moto hit](previews/aurora_moto-hit.gif) | ![aurora_moto death](previews/aurora_moto-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Aurora Moto front](previews/aurora_moto-front.png) | ![Aurora Moto back](previews/aurora_moto-back.png) | ![Aurora Moto left](previews/aurora_moto-left.png) |
| Right | Top | Bottom |
| ![Aurora Moto right](previews/aurora_moto-right.png) | ![Aurora Moto top](previews/aurora_moto-top.png) | ![Aurora Moto bottom](previews/aurora_moto-bottom.png) |

## Artwork

| Editor texture | [32 px icon](aurora_moto.png) |
| --- | --- |
| ![Aurora Moto texture](previews/aurora_moto-texture.png) | ![Aurora Moto icon](previews/aurora_moto-icon.png) |

Source files: [Geometry](RP/models/entity/aurora_moto.geo.json), [Animation](RP/animations/aurora_moto.animation.json), [Emissive texture](RP/textures/entity/aurora_moto.png), [Behavior](BP/entities/aurora_moto.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
