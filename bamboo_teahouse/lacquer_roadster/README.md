# Lacquer Roadster

A long red-lacquer roadster with jade racing stripes and a bamboo spoiler. It was built for the festival race down the mountain road and still smells faintly of the incense on its dash.

![Lacquer Roadster 3d](previews/lacquer_roadster-3d.png)

[Standalone add-on](lacquer_roadster.mcaddon) · [Blockbench project](lacquer_roadster.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:lacquer_roadster ~ ~ ~`, then right-click it to ride. This kart rig has 23 bones and 125 cubes. The entity has 34 health. See [Racing karts](../README.md#racing-karts) for how its base clips, steering and drift layers and actions play together. Each preview of a layer or an action plays it over the base clip, and a layer eases in and out the way its in-game weight does.

## Commanded clips

These actions run from entity events and play over the current base clip and layers.

```text
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:rev
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:boost
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:nitro
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:ramp_jump
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:spin
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:slip
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:launch
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:bump
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:respawn
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:item
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:show_off
/event entity @e[type=modelling:lacquer_roadster,c=1] modelling:finish
```

<!-- clips:start -->

## Animation gallery · 23 clips

### All animations · 48.7 s

![lacquer_roadster full animation reel](previews/lacquer_roadster-all.gif)

idle → drive ×4 → reverse ×2 → steer left → steer right → drift left → drift right → spark 1 → spark 2 → rev → boost → nitro → ramp jump → spin → slip → launch → bump → respawn → item → show off → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lacquer_roadster-idle.gif) · 2 s · loop | [Drive](previews/lacquer_roadster-drive.gif) · 0.6 s · loop |
|:---:|:---:|
| ![lacquer_roadster idle](previews/lacquer_roadster-idle.gif) | ![lacquer_roadster drive](previews/lacquer_roadster-drive.gif) |

| [Reverse](previews/lacquer_roadster-reverse.gif) · 1.2 s · loop | [Steer left](previews/lacquer_roadster-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![lacquer_roadster reverse](previews/lacquer_roadster-reverse.gif) | ![lacquer_roadster steer_left](previews/lacquer_roadster-steer_left.gif) |

| [Steer right](previews/lacquer_roadster-steer_right.gif) · 2 s · loop | [Drift left](previews/lacquer_roadster-drift_left.gif) · 2 s · loop |
|:---:|:---:|
| ![lacquer_roadster steer_right](previews/lacquer_roadster-steer_right.gif) | ![lacquer_roadster drift_left](previews/lacquer_roadster-drift_left.gif) |

| [Drift right](previews/lacquer_roadster-drift_right.gif) · 2 s · loop | [Spark 1](previews/lacquer_roadster-spark_1.gif) · 2 s · loop |
|:---:|:---:|
| ![lacquer_roadster drift_right](previews/lacquer_roadster-drift_right.gif) | ![lacquer_roadster spark_1](previews/lacquer_roadster-spark_1.gif) |

| [Spark 2](previews/lacquer_roadster-spark_2.gif) · 2 s · loop | [Rev](previews/lacquer_roadster-rev.gif) · 2.4 s · hold |
|:---:|:---:|
| ![lacquer_roadster spark_2](previews/lacquer_roadster-spark_2.gif) | ![lacquer_roadster rev](previews/lacquer_roadster-rev.gif) |

| [Boost](previews/lacquer_roadster-boost.gif) · 1.6 s · hold | [Nitro](previews/lacquer_roadster-nitro.gif) · 3.2 s · hold |
|:---:|:---:|
| ![lacquer_roadster boost](previews/lacquer_roadster-boost.gif) | ![lacquer_roadster nitro](previews/lacquer_roadster-nitro.gif) |

| [Ramp jump](previews/lacquer_roadster-ramp_jump.gif) · 1.4 s · hold | [Spin](previews/lacquer_roadster-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![lacquer_roadster ramp_jump](previews/lacquer_roadster-ramp_jump.gif) | ![lacquer_roadster spin](previews/lacquer_roadster-spin.gif) |

| [Slip](previews/lacquer_roadster-slip.gif) · 1.4 s · hold | [Launch](previews/lacquer_roadster-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![lacquer_roadster slip](previews/lacquer_roadster-slip.gif) | ![lacquer_roadster launch](previews/lacquer_roadster-launch.gif) |

| [Bump](previews/lacquer_roadster-bump.gif) · 1.2 s · hold | [Respawn](previews/lacquer_roadster-respawn.gif) · 1.8 s · hold |
|:---:|:---:|
| ![lacquer_roadster bump](previews/lacquer_roadster-bump.gif) | ![lacquer_roadster respawn](previews/lacquer_roadster-respawn.gif) |

| [Item](previews/lacquer_roadster-item.gif) · 1.6 s · hold | [Show off](previews/lacquer_roadster-show_off.gif) · 3 s · hold |
|:---:|:---:|
| ![lacquer_roadster item](previews/lacquer_roadster-item.gif) | ![lacquer_roadster show_off](previews/lacquer_roadster-show_off.gif) |

| [Finish](previews/lacquer_roadster-finish.gif) · 2.4 s · hold | [Hit](previews/lacquer_roadster-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![lacquer_roadster finish](previews/lacquer_roadster-finish.gif) | ![lacquer_roadster hit](previews/lacquer_roadster-hit.gif) |

[Death](previews/lacquer_roadster-death.gif) · 2.4 s · hold

![lacquer_roadster death](previews/lacquer_roadster-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lacquer Roadster front](previews/lacquer_roadster-front.png) | ![Lacquer Roadster back](previews/lacquer_roadster-back.png) | ![Lacquer Roadster left](previews/lacquer_roadster-left.png) |
| Right | Top | Bottom |
| ![Lacquer Roadster right](previews/lacquer_roadster-right.png) | ![Lacquer Roadster top](previews/lacquer_roadster-top.png) | ![Lacquer Roadster bottom](previews/lacquer_roadster-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lacquer_roadster.png) |
| --- | --- |
| ![Lacquer Roadster texture](previews/lacquer_roadster-texture.png) | ![Lacquer Roadster icon](previews/lacquer_roadster-icon.png) |

[Geometry](RP/models/entity/lacquer_roadster.geo.json) · [Animation](RP/animations/lacquer_roadster.animation.json) · [Emissive texture](RP/textures/entity/lacquer_roadster.png) · [Behavior](BP/entities/lacquer_roadster.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
