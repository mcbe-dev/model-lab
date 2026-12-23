# Lantern Buggy

The scout buggy rolls ahead over the drifts on knobbly tires and long brass springs. An aurora beacon with a turning shade rides on top of its roll cage, and a booster sleeps in the cargo crate behind the seat.

![Lantern Buggy 3d](previews/lantern_buggy-3d.png)

Download the [standalone add-on](lantern_buggy.mcaddon), open the [Blockbench project](lantern_buggy.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:lantern_buggy ~ ~ ~`. Right-click the kart to take its open seat and drive it with the movement keys. This vehicle rig has 69 bones and 260 cubes. The kart has 36 health. Without a rider it plays `show_off` every twelve seconds. Steering, drift, sparks and suspension pitch are weighted layers over the drive clips. See [Racing the karts](../#racing-the-karts) for the drift events.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:start
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:boost
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:nitro
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:item
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:spin
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:launch
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:slip
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:bump
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:ramp_jump
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:respawn
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:show_off
/event entity @e[type=modelling:lantern_buggy,c=1] modelling:finish
```

<!-- clips:start -->

## Animation gallery · 26 clips

### All animations · 55.15 s

![lantern_buggy full animation reel](previews/lantern_buggy-all.gif)

idle → drive ×3 → reverse → steer left → steer right → drift left → drift right → spark 1 → spark 2 → spark 3 → surge → brake → start → boost → nitro → item → spin → launch → slip → bump → ramp jump → respawn → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lantern_buggy-idle.gif) · 2 s · loop | [Drive](previews/lantern_buggy-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![lantern_buggy idle](previews/lantern_buggy-idle.gif) | ![lantern_buggy drive](previews/lantern_buggy-drive.gif) |

| [Reverse](previews/lantern_buggy-reverse.gif) · 2 s · loop | [Steer left](previews/lantern_buggy-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![lantern_buggy reverse](previews/lantern_buggy-reverse.gif) | ![lantern_buggy steer_left](previews/lantern_buggy-steer_left.gif) |

| [Steer right](previews/lantern_buggy-steer_right.gif) · 2 s · loop | [Drift left](previews/lantern_buggy-drift_left.gif) · 2 s · loop |
|:---:|:---:|
| ![lantern_buggy steer_right](previews/lantern_buggy-steer_right.gif) | ![lantern_buggy drift_left](previews/lantern_buggy-drift_left.gif) |

| [Drift right](previews/lantern_buggy-drift_right.gif) · 2 s · loop | [Spark 1](previews/lantern_buggy-spark_1.gif) · 2 s · loop |
|:---:|:---:|
| ![lantern_buggy drift_right](previews/lantern_buggy-drift_right.gif) | ![lantern_buggy spark_1](previews/lantern_buggy-spark_1.gif) |

| [Spark 2](previews/lantern_buggy-spark_2.gif) · 2 s · loop | [Spark 3](previews/lantern_buggy-spark_3.gif) · 2 s · loop |
|:---:|:---:|
| ![lantern_buggy spark_2](previews/lantern_buggy-spark_2.gif) | ![lantern_buggy spark_3](previews/lantern_buggy-spark_3.gif) |

| [Surge](previews/lantern_buggy-surge.gif) · 2 s · loop | [Brake](previews/lantern_buggy-brake.gif) · 2 s · loop |
|:---:|:---:|
| ![lantern_buggy surge](previews/lantern_buggy-surge.gif) | ![lantern_buggy brake](previews/lantern_buggy-brake.gif) |

| [Start](previews/lantern_buggy-start.gif) · 3 s · hold | [Boost](previews/lantern_buggy-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![lantern_buggy start](previews/lantern_buggy-start.gif) | ![lantern_buggy boost](previews/lantern_buggy-boost.gif) |

| [Nitro](previews/lantern_buggy-nitro.gif) · 3 s · hold | [Item](previews/lantern_buggy-item.gif) · 1.4 s · hold |
|:---:|:---:|
| ![lantern_buggy nitro](previews/lantern_buggy-nitro.gif) | ![lantern_buggy item](previews/lantern_buggy-item.gif) |

| [Spin](previews/lantern_buggy-spin.gif) · 1.4 s · hold | [Launch](previews/lantern_buggy-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![lantern_buggy spin](previews/lantern_buggy-spin.gif) | ![lantern_buggy launch](previews/lantern_buggy-launch.gif) |

| [Slip](previews/lantern_buggy-slip.gif) · 1.2 s · hold | [Bump](previews/lantern_buggy-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![lantern_buggy slip](previews/lantern_buggy-slip.gif) | ![lantern_buggy bump](previews/lantern_buggy-bump.gif) |

| [Ramp jump](previews/lantern_buggy-ramp_jump.gif) · 1.4 s · hold | [Respawn](previews/lantern_buggy-respawn.gif) · 2 s · hold |
|:---:|:---:|
| ![lantern_buggy ramp_jump](previews/lantern_buggy-ramp_jump.gif) | ![lantern_buggy respawn](previews/lantern_buggy-respawn.gif) |

| [Show off](previews/lantern_buggy-show_off.gif) · 2.6 s · hold | [Finish](previews/lantern_buggy-finish.gif) · 3 s · hold |
|:---:|:---:|
| ![lantern_buggy show_off](previews/lantern_buggy-show_off.gif) | ![lantern_buggy finish](previews/lantern_buggy-finish.gif) |

| [Hit](previews/lantern_buggy-hit.gif) · 0.5 s · hold | [Death](previews/lantern_buggy-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![lantern_buggy hit](previews/lantern_buggy-hit.gif) | ![lantern_buggy death](previews/lantern_buggy-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lantern Buggy front](previews/lantern_buggy-front.png) | ![Lantern Buggy back](previews/lantern_buggy-back.png) | ![Lantern Buggy left](previews/lantern_buggy-left.png) |
| Right | Top | Bottom |
| ![Lantern Buggy right](previews/lantern_buggy-right.png) | ![Lantern Buggy top](previews/lantern_buggy-top.png) | ![Lantern Buggy bottom](previews/lantern_buggy-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lantern_buggy.png) |
| --- | --- |
| ![Lantern Buggy texture](previews/lantern_buggy-texture.png) | ![Lantern Buggy icon](previews/lantern_buggy-icon.png) |

Source files: [Geometry](RP/models/entity/lantern_buggy.geo.json), [Animation](RP/animations/lantern_buggy.animation.json), [Emissive texture](RP/textures/entity/lantern_buggy.png), [Behavior](BP/entities/lantern_buggy.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
