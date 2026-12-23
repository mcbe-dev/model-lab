# Steamer Racer

A low racer built around a stack of bamboo steamers. The buns in the top basket arrive at the finish line hot, and the woven lid lifts a little every time the driver opens the throttle.

![Steamer Racer 3d](previews/steamer_racer-3d.png)

[Standalone add-on](steamer_racer.mcaddon) · [Blockbench project](steamer_racer.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:steamer_racer ~ ~ ~`, then right-click it to ride. This kart rig has 22 bones and 117 cubes. The entity has 30 health. See [Racing karts](../README.md#racing-karts) for how its base clips, steering and drift layers and actions play together. Each preview of a layer or an action plays it over the base clip, and a layer eases in and out the way its in-game weight does.

## Commanded clips

These actions run from entity events and play over the current base clip and layers.

```text
/event entity @e[type=modelling:steamer_racer,c=1] modelling:rev
/event entity @e[type=modelling:steamer_racer,c=1] modelling:boost
/event entity @e[type=modelling:steamer_racer,c=1] modelling:nitro
/event entity @e[type=modelling:steamer_racer,c=1] modelling:ramp_jump
/event entity @e[type=modelling:steamer_racer,c=1] modelling:spin
/event entity @e[type=modelling:steamer_racer,c=1] modelling:slip
/event entity @e[type=modelling:steamer_racer,c=1] modelling:launch
/event entity @e[type=modelling:steamer_racer,c=1] modelling:bump
/event entity @e[type=modelling:steamer_racer,c=1] modelling:respawn
/event entity @e[type=modelling:steamer_racer,c=1] modelling:item
/event entity @e[type=modelling:steamer_racer,c=1] modelling:show_off
/event entity @e[type=modelling:steamer_racer,c=1] modelling:finish
```

<!-- clips:start -->

## Animation gallery · 23 clips

### All animations · 48.7 s

![steamer_racer full animation reel](previews/steamer_racer-all.gif)

idle → drive ×2 → reverse → steer left → steer right → drift left → drift right → spark 1 → spark 2 → rev → boost → nitro → ramp jump → spin → slip → launch → bump → respawn → item → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/steamer_racer-idle.gif) · 2 s · loop | [Drive](previews/steamer_racer-drive.gif) · 1.2 s · loop |
|:---:|:---:|
| ![steamer_racer idle](previews/steamer_racer-idle.gif) | ![steamer_racer drive](previews/steamer_racer-drive.gif) |

| [Reverse](previews/steamer_racer-reverse.gif) · 2.4 s · loop | [Steer left](previews/steamer_racer-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![steamer_racer reverse](previews/steamer_racer-reverse.gif) | ![steamer_racer steer_left](previews/steamer_racer-steer_left.gif) |

| [Steer right](previews/steamer_racer-steer_right.gif) · 2 s · loop | [Drift left](previews/steamer_racer-drift_left.gif) · 2 s · loop |
|:---:|:---:|
| ![steamer_racer steer_right](previews/steamer_racer-steer_right.gif) | ![steamer_racer drift_left](previews/steamer_racer-drift_left.gif) |

| [Drift right](previews/steamer_racer-drift_right.gif) · 2 s · loop | [Spark 1](previews/steamer_racer-spark_1.gif) · 2 s · loop |
|:---:|:---:|
| ![steamer_racer drift_right](previews/steamer_racer-drift_right.gif) | ![steamer_racer spark_1](previews/steamer_racer-spark_1.gif) |

| [Spark 2](previews/steamer_racer-spark_2.gif) · 2 s · loop | [Rev](previews/steamer_racer-rev.gif) · 2.4 s · hold |
|:---:|:---:|
| ![steamer_racer spark_2](previews/steamer_racer-spark_2.gif) | ![steamer_racer rev](previews/steamer_racer-rev.gif) |

| [Boost](previews/steamer_racer-boost.gif) · 1.6 s · hold | [Nitro](previews/steamer_racer-nitro.gif) · 3.2 s · hold |
|:---:|:---:|
| ![steamer_racer boost](previews/steamer_racer-boost.gif) | ![steamer_racer nitro](previews/steamer_racer-nitro.gif) |

| [Ramp jump](previews/steamer_racer-ramp_jump.gif) · 1.4 s · hold | [Spin](previews/steamer_racer-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![steamer_racer ramp_jump](previews/steamer_racer-ramp_jump.gif) | ![steamer_racer spin](previews/steamer_racer-spin.gif) |

| [Slip](previews/steamer_racer-slip.gif) · 1.4 s · hold | [Launch](previews/steamer_racer-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![steamer_racer slip](previews/steamer_racer-slip.gif) | ![steamer_racer launch](previews/steamer_racer-launch.gif) |

| [Bump](previews/steamer_racer-bump.gif) · 1.2 s · hold | [Respawn](previews/steamer_racer-respawn.gif) · 1.8 s · hold |
|:---:|:---:|
| ![steamer_racer bump](previews/steamer_racer-bump.gif) | ![steamer_racer respawn](previews/steamer_racer-respawn.gif) |

| [Item](previews/steamer_racer-item.gif) · 1.6 s · hold | [Show off](previews/steamer_racer-show_off.gif) · 3 s · hold |
|:---:|:---:|
| ![steamer_racer item](previews/steamer_racer-item.gif) | ![steamer_racer show_off](previews/steamer_racer-show_off.gif) |

| [Finish](previews/steamer_racer-finish.gif) · 2.4 s · hold | [Hit](previews/steamer_racer-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![steamer_racer finish](previews/steamer_racer-finish.gif) | ![steamer_racer hit](previews/steamer_racer-hit.gif) |

[Death](previews/steamer_racer-death.gif) · 2.4 s · hold

![steamer_racer death](previews/steamer_racer-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Steamer Racer front](previews/steamer_racer-front.png) | ![Steamer Racer back](previews/steamer_racer-back.png) | ![Steamer Racer left](previews/steamer_racer-left.png) |
| Right | Top | Bottom |
| ![Steamer Racer right](previews/steamer_racer-right.png) | ![Steamer Racer top](previews/steamer_racer-top.png) | ![Steamer Racer bottom](previews/steamer_racer-bottom.png) |

## Artwork

| Editor texture | [32 px icon](steamer_racer.png) |
| --- | --- |
| ![Steamer Racer texture](previews/steamer_racer-texture.png) | ![Steamer Racer icon](previews/steamer_racer-icon.png) |

[Geometry](RP/models/entity/steamer_racer.geo.json) · [Animation](RP/animations/steamer_racer.animation.json) · [Emissive texture](RP/textures/entity/steamer_racer.png) · [Behavior](BP/entities/steamer_racer.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
