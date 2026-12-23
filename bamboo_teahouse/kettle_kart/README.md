# Kettle Kart

A tetsubin kettle bolted to a racing frame. The bamboo handle arches over the seat as a roll bar, the charcoal window lights the road and the lid knob rattles on the bonnet over every bump.

![Kettle Kart 3d](previews/kettle_kart-3d.png)

[Standalone add-on](kettle_kart.mcaddon) · [Blockbench project](kettle_kart.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:kettle_kart ~ ~ ~`, then right-click it to ride. This kart rig has 20 bones and 123 cubes. The entity has 30 health. See [Racing karts](../README.md#racing-karts) for how its base clips, steering and drift layers and actions play together. Each preview of a layer or an action plays it over the base clip, and a layer eases in and out the way its in-game weight does.

## Commanded clips

These actions run from entity events and play over the current base clip and layers.

```text
/event entity @e[type=modelling:kettle_kart,c=1] modelling:rev
/event entity @e[type=modelling:kettle_kart,c=1] modelling:boost
/event entity @e[type=modelling:kettle_kart,c=1] modelling:nitro
/event entity @e[type=modelling:kettle_kart,c=1] modelling:ramp_jump
/event entity @e[type=modelling:kettle_kart,c=1] modelling:spin
/event entity @e[type=modelling:kettle_kart,c=1] modelling:slip
/event entity @e[type=modelling:kettle_kart,c=1] modelling:launch
/event entity @e[type=modelling:kettle_kart,c=1] modelling:bump
/event entity @e[type=modelling:kettle_kart,c=1] modelling:respawn
/event entity @e[type=modelling:kettle_kart,c=1] modelling:item
/event entity @e[type=modelling:kettle_kart,c=1] modelling:show_off
/event entity @e[type=modelling:kettle_kart,c=1] modelling:finish
```

<!-- clips:start -->

## Animation gallery · 23 clips

### All animations · 50.9 s

![kettle_kart full animation reel](previews/kettle_kart-all.gif)

idle → drive ×2 → reverse → steer left → steer right → drift left → drift right → spark 1 → spark 2 → rev → boost → nitro → ramp jump → spin → slip → launch → bump → respawn → item → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/kettle_kart-idle.gif) · 2 s · loop | [Drive](previews/kettle_kart-drive.gif) · 1.75 s · loop |
|:---:|:---:|
| ![kettle_kart idle](previews/kettle_kart-idle.gif) | ![kettle_kart drive](previews/kettle_kart-drive.gif) |

| [Reverse](previews/kettle_kart-reverse.gif) · 3.5 s · loop | [Steer left](previews/kettle_kart-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![kettle_kart reverse](previews/kettle_kart-reverse.gif) | ![kettle_kart steer_left](previews/kettle_kart-steer_left.gif) |

| [Steer right](previews/kettle_kart-steer_right.gif) · 2 s · loop | [Drift left](previews/kettle_kart-drift_left.gif) · 2 s · loop |
|:---:|:---:|
| ![kettle_kart steer_right](previews/kettle_kart-steer_right.gif) | ![kettle_kart drift_left](previews/kettle_kart-drift_left.gif) |

| [Drift right](previews/kettle_kart-drift_right.gif) · 2 s · loop | [Spark 1](previews/kettle_kart-spark_1.gif) · 2 s · loop |
|:---:|:---:|
| ![kettle_kart drift_right](previews/kettle_kart-drift_right.gif) | ![kettle_kart spark_1](previews/kettle_kart-spark_1.gif) |

| [Spark 2](previews/kettle_kart-spark_2.gif) · 2 s · loop | [Rev](previews/kettle_kart-rev.gif) · 2.4 s · hold |
|:---:|:---:|
| ![kettle_kart spark_2](previews/kettle_kart-spark_2.gif) | ![kettle_kart rev](previews/kettle_kart-rev.gif) |

| [Boost](previews/kettle_kart-boost.gif) · 1.6 s · hold | [Nitro](previews/kettle_kart-nitro.gif) · 3.2 s · hold |
|:---:|:---:|
| ![kettle_kart boost](previews/kettle_kart-boost.gif) | ![kettle_kart nitro](previews/kettle_kart-nitro.gif) |

| [Ramp jump](previews/kettle_kart-ramp_jump.gif) · 1.4 s · hold | [Spin](previews/kettle_kart-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![kettle_kart ramp_jump](previews/kettle_kart-ramp_jump.gif) | ![kettle_kart spin](previews/kettle_kart-spin.gif) |

| [Slip](previews/kettle_kart-slip.gif) · 1.4 s · hold | [Launch](previews/kettle_kart-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![kettle_kart slip](previews/kettle_kart-slip.gif) | ![kettle_kart launch](previews/kettle_kart-launch.gif) |

| [Bump](previews/kettle_kart-bump.gif) · 1.2 s · hold | [Respawn](previews/kettle_kart-respawn.gif) · 1.8 s · hold |
|:---:|:---:|
| ![kettle_kart bump](previews/kettle_kart-bump.gif) | ![kettle_kart respawn](previews/kettle_kart-respawn.gif) |

| [Item](previews/kettle_kart-item.gif) · 1.6 s · hold | [Show off](previews/kettle_kart-show_off.gif) · 3 s · hold |
|:---:|:---:|
| ![kettle_kart item](previews/kettle_kart-item.gif) | ![kettle_kart show_off](previews/kettle_kart-show_off.gif) |

| [Finish](previews/kettle_kart-finish.gif) · 2.4 s · hold | [Hit](previews/kettle_kart-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![kettle_kart finish](previews/kettle_kart-finish.gif) | ![kettle_kart hit](previews/kettle_kart-hit.gif) |

[Death](previews/kettle_kart-death.gif) · 2.4 s · hold

![kettle_kart death](previews/kettle_kart-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Kettle Kart front](previews/kettle_kart-front.png) | ![Kettle Kart back](previews/kettle_kart-back.png) | ![Kettle Kart left](previews/kettle_kart-left.png) |
| Right | Top | Bottom |
| ![Kettle Kart right](previews/kettle_kart-right.png) | ![Kettle Kart top](previews/kettle_kart-top.png) | ![Kettle Kart bottom](previews/kettle_kart-bottom.png) |

## Artwork

| Editor texture | [32 px icon](kettle_kart.png) |
| --- | --- |
| ![Kettle Kart texture](previews/kettle_kart-texture.png) | ![Kettle Kart icon](previews/kettle_kart-icon.png) |

[Geometry](RP/models/entity/kettle_kart.geo.json) · [Animation](RP/animations/kettle_kart.animation.json) · [Emissive texture](RP/textures/entity/kettle_kart.png) · [Behavior](BP/entities/kettle_kart.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
