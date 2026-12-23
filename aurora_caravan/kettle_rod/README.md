# Kettle Rod

A hot rod built around the camp kettle. The boiler up front stares through a round aurora window and breathes through a chimney with a turbine cowl, brass headers sweep into its side pipes, and the speckled kettle between the tall rear wheels hides a booster behind its firebox doors.

![Kettle Rod 3d](previews/kettle_rod-3d.png)

Download the [standalone add-on](kettle_rod.mcaddon), open the [Blockbench project](kettle_rod.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:kettle_rod ~ ~ ~`. Right-click the kart to take its open seat and drive it with the movement keys. This vehicle rig has 62 bones and 254 cubes. The kart has 34 health. Without a rider it plays `show_off` every twelve seconds. Steering, drift, sparks and suspension pitch are weighted layers over the drive clips. See [Racing the karts](../#racing-the-karts) for the drift events.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:kettle_rod,c=1] modelling:start
/event entity @e[type=modelling:kettle_rod,c=1] modelling:boost
/event entity @e[type=modelling:kettle_rod,c=1] modelling:nitro
/event entity @e[type=modelling:kettle_rod,c=1] modelling:item
/event entity @e[type=modelling:kettle_rod,c=1] modelling:spin
/event entity @e[type=modelling:kettle_rod,c=1] modelling:launch
/event entity @e[type=modelling:kettle_rod,c=1] modelling:slip
/event entity @e[type=modelling:kettle_rod,c=1] modelling:bump
/event entity @e[type=modelling:kettle_rod,c=1] modelling:ramp_jump
/event entity @e[type=modelling:kettle_rod,c=1] modelling:respawn
/event entity @e[type=modelling:kettle_rod,c=1] modelling:show_off
/event entity @e[type=modelling:kettle_rod,c=1] modelling:finish
```

<!-- clips:start -->

## Animation gallery · 26 clips

### All animations · 55.15 s

![kettle_rod full animation reel](previews/kettle_rod-all.gif)

idle → drive ×3 → reverse → steer left → steer right → drift left → drift right → spark 1 → spark 2 → spark 3 → surge → brake → start → boost → nitro → item → spin → launch → slip → bump → ramp jump → respawn → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/kettle_rod-idle.gif) · 2 s · loop | [Drive](previews/kettle_rod-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![kettle_rod idle](previews/kettle_rod-idle.gif) | ![kettle_rod drive](previews/kettle_rod-drive.gif) |

| [Reverse](previews/kettle_rod-reverse.gif) · 2 s · loop | [Steer left](previews/kettle_rod-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![kettle_rod reverse](previews/kettle_rod-reverse.gif) | ![kettle_rod steer_left](previews/kettle_rod-steer_left.gif) |

| [Steer right](previews/kettle_rod-steer_right.gif) · 2 s · loop | [Drift left](previews/kettle_rod-drift_left.gif) · 2 s · loop |
|:---:|:---:|
| ![kettle_rod steer_right](previews/kettle_rod-steer_right.gif) | ![kettle_rod drift_left](previews/kettle_rod-drift_left.gif) |

| [Drift right](previews/kettle_rod-drift_right.gif) · 2 s · loop | [Spark 1](previews/kettle_rod-spark_1.gif) · 2 s · loop |
|:---:|:---:|
| ![kettle_rod drift_right](previews/kettle_rod-drift_right.gif) | ![kettle_rod spark_1](previews/kettle_rod-spark_1.gif) |

| [Spark 2](previews/kettle_rod-spark_2.gif) · 2 s · loop | [Spark 3](previews/kettle_rod-spark_3.gif) · 2 s · loop |
|:---:|:---:|
| ![kettle_rod spark_2](previews/kettle_rod-spark_2.gif) | ![kettle_rod spark_3](previews/kettle_rod-spark_3.gif) |

| [Surge](previews/kettle_rod-surge.gif) · 2 s · loop | [Brake](previews/kettle_rod-brake.gif) · 2 s · loop |
|:---:|:---:|
| ![kettle_rod surge](previews/kettle_rod-surge.gif) | ![kettle_rod brake](previews/kettle_rod-brake.gif) |

| [Start](previews/kettle_rod-start.gif) · 3 s · hold | [Boost](previews/kettle_rod-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![kettle_rod start](previews/kettle_rod-start.gif) | ![kettle_rod boost](previews/kettle_rod-boost.gif) |

| [Nitro](previews/kettle_rod-nitro.gif) · 3 s · hold | [Item](previews/kettle_rod-item.gif) · 1.4 s · hold |
|:---:|:---:|
| ![kettle_rod nitro](previews/kettle_rod-nitro.gif) | ![kettle_rod item](previews/kettle_rod-item.gif) |

| [Spin](previews/kettle_rod-spin.gif) · 1.4 s · hold | [Launch](previews/kettle_rod-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![kettle_rod spin](previews/kettle_rod-spin.gif) | ![kettle_rod launch](previews/kettle_rod-launch.gif) |

| [Slip](previews/kettle_rod-slip.gif) · 1.2 s · hold | [Bump](previews/kettle_rod-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![kettle_rod slip](previews/kettle_rod-slip.gif) | ![kettle_rod bump](previews/kettle_rod-bump.gif) |

| [Ramp jump](previews/kettle_rod-ramp_jump.gif) · 1.4 s · hold | [Respawn](previews/kettle_rod-respawn.gif) · 2 s · hold |
|:---:|:---:|
| ![kettle_rod ramp_jump](previews/kettle_rod-ramp_jump.gif) | ![kettle_rod respawn](previews/kettle_rod-respawn.gif) |

| [Show off](previews/kettle_rod-show_off.gif) · 2.6 s · hold | [Finish](previews/kettle_rod-finish.gif) · 3 s · hold |
|:---:|:---:|
| ![kettle_rod show_off](previews/kettle_rod-show_off.gif) | ![kettle_rod finish](previews/kettle_rod-finish.gif) |

| [Hit](previews/kettle_rod-hit.gif) · 0.5 s · hold | [Death](previews/kettle_rod-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![kettle_rod hit](previews/kettle_rod-hit.gif) | ![kettle_rod death](previews/kettle_rod-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Kettle Rod front](previews/kettle_rod-front.png) | ![Kettle Rod back](previews/kettle_rod-back.png) | ![Kettle Rod left](previews/kettle_rod-left.png) |
| Right | Top | Bottom |
| ![Kettle Rod right](previews/kettle_rod-right.png) | ![Kettle Rod top](previews/kettle_rod-top.png) | ![Kettle Rod bottom](previews/kettle_rod-bottom.png) |

## Artwork

| Editor texture | [32 px icon](kettle_rod.png) |
| --- | --- |
| ![Kettle Rod texture](previews/kettle_rod-texture.png) | ![Kettle Rod icon](previews/kettle_rod-icon.png) |

Source files: [Geometry](RP/models/entity/kettle_rod.geo.json), [Animation](RP/animations/kettle_rod.animation.json), [Emissive texture](RP/textures/entity/kettle_rod.png), [Behavior](BP/entities/kettle_rod.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
