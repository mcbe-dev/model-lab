# Lantern Bike

A bamboo-framed motorbike with a paper lantern for a headlamp and a charcoal stove for an engine. Night-market couriers race it down the alleys with the lantern swinging and the tail booster folded away in the food box.

![Lantern Bike 3d](previews/lantern_bike-3d.png)

[Standalone add-on](lantern_bike.mcaddon) · [Blockbench project](lantern_bike.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:lantern_bike ~ ~ ~`, then right-click it to ride. This kart rig has 21 bones and 119 cubes. The entity has 24 health. See [Racing karts](../README.md#racing-karts) for how its base clips, steering and drift layers and actions play together. Each preview of a layer or an action plays it over the base clip, and a layer eases in and out the way its in-game weight does.

## Commanded clips

These actions run from entity events and play over the current base clip and layers.

```text
/event entity @e[type=modelling:lantern_bike,c=1] modelling:rev
/event entity @e[type=modelling:lantern_bike,c=1] modelling:boost
/event entity @e[type=modelling:lantern_bike,c=1] modelling:nitro
/event entity @e[type=modelling:lantern_bike,c=1] modelling:ramp_jump
/event entity @e[type=modelling:lantern_bike,c=1] modelling:spin
/event entity @e[type=modelling:lantern_bike,c=1] modelling:slip
/event entity @e[type=modelling:lantern_bike,c=1] modelling:launch
/event entity @e[type=modelling:lantern_bike,c=1] modelling:bump
/event entity @e[type=modelling:lantern_bike,c=1] modelling:respawn
/event entity @e[type=modelling:lantern_bike,c=1] modelling:item
/event entity @e[type=modelling:lantern_bike,c=1] modelling:show_off
/event entity @e[type=modelling:lantern_bike,c=1] modelling:finish
```

<!-- clips:start -->

## Animation gallery · 23 clips

### All animations · 49.1 s

![lantern_bike full animation reel](previews/lantern_bike-all.gif)

idle → drive ×4 → reverse ×2 → steer left → steer right → drift left → drift right → spark 1 → spark 2 → rev → boost → nitro → ramp jump → spin → slip → launch → bump → respawn → item → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lantern_bike-idle.gif) · 2 s · loop | [Drive](previews/lantern_bike-drive.gif) · 0.65 s · loop |
|:---:|:---:|
| ![lantern_bike idle](previews/lantern_bike-idle.gif) | ![lantern_bike drive](previews/lantern_bike-drive.gif) |

| [Reverse](previews/lantern_bike-reverse.gif) · 1.3 s · loop | [Steer left](previews/lantern_bike-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![lantern_bike reverse](previews/lantern_bike-reverse.gif) | ![lantern_bike steer_left](previews/lantern_bike-steer_left.gif) |

| [Steer right](previews/lantern_bike-steer_right.gif) · 2 s · loop | [Drift left](previews/lantern_bike-drift_left.gif) · 2 s · loop |
|:---:|:---:|
| ![lantern_bike steer_right](previews/lantern_bike-steer_right.gif) | ![lantern_bike drift_left](previews/lantern_bike-drift_left.gif) |

| [Drift right](previews/lantern_bike-drift_right.gif) · 2 s · loop | [Spark 1](previews/lantern_bike-spark_1.gif) · 2 s · loop |
|:---:|:---:|
| ![lantern_bike drift_right](previews/lantern_bike-drift_right.gif) | ![lantern_bike spark_1](previews/lantern_bike-spark_1.gif) |

| [Spark 2](previews/lantern_bike-spark_2.gif) · 2 s · loop | [Rev](previews/lantern_bike-rev.gif) · 2.4 s · hold |
|:---:|:---:|
| ![lantern_bike spark_2](previews/lantern_bike-spark_2.gif) | ![lantern_bike rev](previews/lantern_bike-rev.gif) |

| [Boost](previews/lantern_bike-boost.gif) · 1.6 s · hold | [Nitro](previews/lantern_bike-nitro.gif) · 3.2 s · hold |
|:---:|:---:|
| ![lantern_bike boost](previews/lantern_bike-boost.gif) | ![lantern_bike nitro](previews/lantern_bike-nitro.gif) |

| [Ramp jump](previews/lantern_bike-ramp_jump.gif) · 1.4 s · hold | [Spin](previews/lantern_bike-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![lantern_bike ramp_jump](previews/lantern_bike-ramp_jump.gif) | ![lantern_bike spin](previews/lantern_bike-spin.gif) |

| [Slip](previews/lantern_bike-slip.gif) · 1.4 s · hold | [Launch](previews/lantern_bike-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![lantern_bike slip](previews/lantern_bike-slip.gif) | ![lantern_bike launch](previews/lantern_bike-launch.gif) |

| [Bump](previews/lantern_bike-bump.gif) · 1.2 s · hold | [Respawn](previews/lantern_bike-respawn.gif) · 1.8 s · hold |
|:---:|:---:|
| ![lantern_bike bump](previews/lantern_bike-bump.gif) | ![lantern_bike respawn](previews/lantern_bike-respawn.gif) |

| [Item](previews/lantern_bike-item.gif) · 1.6 s · hold | [Show off](previews/lantern_bike-show_off.gif) · 3 s · hold |
|:---:|:---:|
| ![lantern_bike item](previews/lantern_bike-item.gif) | ![lantern_bike show_off](previews/lantern_bike-show_off.gif) |

| [Finish](previews/lantern_bike-finish.gif) · 2.4 s · hold | [Hit](previews/lantern_bike-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![lantern_bike finish](previews/lantern_bike-finish.gif) | ![lantern_bike hit](previews/lantern_bike-hit.gif) |

[Death](previews/lantern_bike-death.gif) · 2.4 s · hold

![lantern_bike death](previews/lantern_bike-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lantern Bike front](previews/lantern_bike-front.png) | ![Lantern Bike back](previews/lantern_bike-back.png) | ![Lantern Bike left](previews/lantern_bike-left.png) |
| Right | Top | Bottom |
| ![Lantern Bike right](previews/lantern_bike-right.png) | ![Lantern Bike top](previews/lantern_bike-top.png) | ![Lantern Bike bottom](previews/lantern_bike-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lantern_bike.png) |
| --- | --- |
| ![Lantern Bike texture](previews/lantern_bike-texture.png) | ![Lantern Bike icon](previews/lantern_bike-icon.png) |

[Geometry](RP/models/entity/lantern_bike.geo.json) · [Animation](RP/animations/lantern_bike.animation.json) · [Emissive texture](RP/textures/entity/lantern_bike.png) · [Behavior](BP/entities/lantern_bike.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
