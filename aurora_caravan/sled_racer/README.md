# Sled Racer

The caravan's fastest kart wears a ski tip for a nose and a striped wing on its tail. Its stove engine sits right behind the seat, and a booster waits behind the louvred hatch for the last straight.

![Sled Racer 3d](previews/sled_racer-3d.png)

Download the [standalone add-on](sled_racer.mcaddon), open the [Blockbench project](sled_racer.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:sled_racer ~ ~ ~`. Right-click the kart to take its open seat and drive it with the movement keys. This vehicle rig has 47 bones and 94 cubes. The kart has 30 health. Without a rider it plays `show_off` every twelve seconds. Steering, drift, sparks and suspension pitch are weighted layers over the drive clips. See [Racing the karts](../#racing-the-karts) for the drift events.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:sled_racer,c=1] modelling:start
/event entity @e[type=modelling:sled_racer,c=1] modelling:boost
/event entity @e[type=modelling:sled_racer,c=1] modelling:nitro
/event entity @e[type=modelling:sled_racer,c=1] modelling:item
/event entity @e[type=modelling:sled_racer,c=1] modelling:spin
/event entity @e[type=modelling:sled_racer,c=1] modelling:launch
/event entity @e[type=modelling:sled_racer,c=1] modelling:slip
/event entity @e[type=modelling:sled_racer,c=1] modelling:bump
/event entity @e[type=modelling:sled_racer,c=1] modelling:ramp_jump
/event entity @e[type=modelling:sled_racer,c=1] modelling:respawn
/event entity @e[type=modelling:sled_racer,c=1] modelling:show_off
/event entity @e[type=modelling:sled_racer,c=1] modelling:finish
```

<!-- clips:start -->

## Animation gallery · 26 clips

### All animations · 55.35 s

![sled_racer full animation reel](previews/sled_racer-all.gif)

idle → drive ×3 → reverse ×3 → steer left → steer right → drift left → drift right → spark 1 → spark 2 → spark 3 → surge → brake → start → boost → nitro → item → spin → launch → slip → bump → ramp jump → respawn → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sled_racer-idle.gif) · 2 s · loop | [Drive](previews/sled_racer-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![sled_racer idle](previews/sled_racer-idle.gif) | ![sled_racer drive](previews/sled_racer-drive.gif) |

| [Reverse](previews/sled_racer-reverse.gif) · 1 s · loop | [Steer left](previews/sled_racer-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![sled_racer reverse](previews/sled_racer-reverse.gif) | ![sled_racer steer_left](previews/sled_racer-steer_left.gif) |

| [Steer right](previews/sled_racer-steer_right.gif) · 2 s · loop | [Drift left](previews/sled_racer-drift_left.gif) · 2 s · loop |
|:---:|:---:|
| ![sled_racer steer_right](previews/sled_racer-steer_right.gif) | ![sled_racer drift_left](previews/sled_racer-drift_left.gif) |

| [Drift right](previews/sled_racer-drift_right.gif) · 2 s · loop | [Spark 1](previews/sled_racer-spark_1.gif) · 2 s · loop |
|:---:|:---:|
| ![sled_racer drift_right](previews/sled_racer-drift_right.gif) | ![sled_racer spark_1](previews/sled_racer-spark_1.gif) |

| [Spark 2](previews/sled_racer-spark_2.gif) · 2 s · loop | [Spark 3](previews/sled_racer-spark_3.gif) · 2 s · loop |
|:---:|:---:|
| ![sled_racer spark_2](previews/sled_racer-spark_2.gif) | ![sled_racer spark_3](previews/sled_racer-spark_3.gif) |

| [Surge](previews/sled_racer-surge.gif) · 2 s · loop | [Brake](previews/sled_racer-brake.gif) · 2 s · loop |
|:---:|:---:|
| ![sled_racer surge](previews/sled_racer-surge.gif) | ![sled_racer brake](previews/sled_racer-brake.gif) |

| [Start](previews/sled_racer-start.gif) · 3 s · hold | [Boost](previews/sled_racer-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![sled_racer start](previews/sled_racer-start.gif) | ![sled_racer boost](previews/sled_racer-boost.gif) |

| [Nitro](previews/sled_racer-nitro.gif) · 3 s · hold | [Item](previews/sled_racer-item.gif) · 1.2 s · hold |
|:---:|:---:|
| ![sled_racer nitro](previews/sled_racer-nitro.gif) | ![sled_racer item](previews/sled_racer-item.gif) |

| [Spin](previews/sled_racer-spin.gif) · 1.4 s · hold | [Launch](previews/sled_racer-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![sled_racer spin](previews/sled_racer-spin.gif) | ![sled_racer launch](previews/sled_racer-launch.gif) |

| [Slip](previews/sled_racer-slip.gif) · 1.2 s · hold | [Bump](previews/sled_racer-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![sled_racer slip](previews/sled_racer-slip.gif) | ![sled_racer bump](previews/sled_racer-bump.gif) |

| [Ramp jump](previews/sled_racer-ramp_jump.gif) · 1.4 s · hold | [Respawn](previews/sled_racer-respawn.gif) · 2 s · hold |
|:---:|:---:|
| ![sled_racer ramp_jump](previews/sled_racer-ramp_jump.gif) | ![sled_racer respawn](previews/sled_racer-respawn.gif) |

| [Show off](previews/sled_racer-show_off.gif) · 2.6 s · hold | [Finish](previews/sled_racer-finish.gif) · 2.4 s · hold |
|:---:|:---:|
| ![sled_racer show_off](previews/sled_racer-show_off.gif) | ![sled_racer finish](previews/sled_racer-finish.gif) |

| [Hit](previews/sled_racer-hit.gif) · 0.5 s · hold | [Death](previews/sled_racer-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![sled_racer hit](previews/sled_racer-hit.gif) | ![sled_racer death](previews/sled_racer-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Sled Racer front](previews/sled_racer-front.png) | ![Sled Racer back](previews/sled_racer-back.png) | ![Sled Racer left](previews/sled_racer-left.png) |
| Right | Top | Bottom |
| ![Sled Racer right](previews/sled_racer-right.png) | ![Sled Racer top](previews/sled_racer-top.png) | ![Sled Racer bottom](previews/sled_racer-bottom.png) |

## Artwork

| Editor texture | [32 px icon](sled_racer.png) |
| --- | --- |
| ![Sled Racer texture](previews/sled_racer-texture.png) | ![Sled Racer icon](previews/sled_racer-icon.png) |

Source files: [Geometry](RP/models/entity/sled_racer.geo.json), [Animation](RP/animations/sled_racer.animation.json), [Emissive texture](RP/textures/entity/sled_racer.png), [Behavior](BP/entities/sled_racer.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
