# Crucible Coupe

A heavy kart built around a cracked crucible. The pot still holds a puddle of melt under the hood, so it runs warm on the coldest night and leaves a glow on the track.

![Crucible Coupe 3d](previews/crucible_coupe-3d.png)

[Standalone add-on](crucible_coupe.mcaddon) · [Blockbench project](crucible_coupe.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:crucible_coupe ~ ~ ~`. This vehicle rig has 44 bones and 143 cubes. The entity has 46 health. It plays `showoff` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:start
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:boost
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:nitro
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:item
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:spin
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:slip
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:bump
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:launch
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:respawn
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:finish
```

## Driving

Use the kart to take its seat, then steer with the movement keys. It is a machine: every motion comes from the wheels, the springs, the steering linkage or a part that slides out of the body.

## Clip order

| Group | Clips | How they connect |
| --- | --- | --- |
| Base states | `idle`, `drive`, `reverse` | The main controller crossfades them over 0.25 s. Wheel spin lives in its own layer, so it never stops or winds back when the state changes. |
| Layers | `wheels`, `engine`, `steer_left`, `steer_right`, `drift_left`, `drift_right`, `drift_charge`, `accelerate`, `brake` | `wheels` follows the signed ground speed and wraps after every full turn. Steering and the drift charge fade in and out with smoothed weights. Drift blends over 0.3 s from its own controller. |
| Air | `airborne`, `land` | The springs extend in the air. `land` starts from that pose, compresses and settles back to `idle`. |
| Actions | `start`, `boost`, `nitro`, `item`, `showoff`, `spin`, `slip`, `bump`, `launch`, `respawn`, `finish` | Every action starts and ends in the base pose. Nitro begins with the same deploy as boost and adds its second stage. Spin and finish end on whole turns. Steering and drift stay on during start, boost, nitro and item. |
| Reactions | `hit`, `death` | Hit recoils and settles by 0.4 s. Death drops the engine on its springs and holds while the glow cools. |

```text
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:drift_left
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:drift_right
/event entity @e[type=modelling:crucible_coupe,c=1] modelling:drift_end
```

The layer previews show each layer over `drive` as its weight rises and falls. The live seat height, steering sign and drive speeds are untested in game.

<!-- clips:start -->

## Animation gallery · 27 clips

### All animations · 58.4 s

![crucible_coupe full animation reel](previews/crucible_coupe-all.gif)

idle → drive ×3 → reverse ×3 → wheels ×3 → engine → steer left → steer right → drift left → drift right → drift charge → accelerate → brake → airborne → land → start → boost → nitro → item → showoff → spin → slip → bump → launch → respawn → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/crucible_coupe-idle.gif) · 2 s · loop | [Drive](previews/crucible_coupe-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![crucible_coupe idle](previews/crucible_coupe-idle.gif) | ![crucible_coupe drive](previews/crucible_coupe-drive.gif) |

| [Reverse](previews/crucible_coupe-reverse.gif) · 1 s · loop | [Wheels](previews/crucible_coupe-wheels.gif) · 1 s · loop |
|:---:|:---:|
| ![crucible_coupe reverse](previews/crucible_coupe-reverse.gif) | ![crucible_coupe wheels](previews/crucible_coupe-wheels.gif) |

| [Engine](previews/crucible_coupe-engine.gif) · 2 s · loop | [Steer left](previews/crucible_coupe-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![crucible_coupe engine](previews/crucible_coupe-engine.gif) | ![crucible_coupe steer_left](previews/crucible_coupe-steer_left.gif) |

| [Steer right](previews/crucible_coupe-steer_right.gif) · 2 s · loop | [Drift left](previews/crucible_coupe-drift_left.gif) · 3 s · loop |
|:---:|:---:|
| ![crucible_coupe steer_right](previews/crucible_coupe-steer_right.gif) | ![crucible_coupe drift_left](previews/crucible_coupe-drift_left.gif) |

| [Drift right](previews/crucible_coupe-drift_right.gif) · 3 s · loop | [Drift charge](previews/crucible_coupe-drift_charge.gif) · 3 s · hold |
|:---:|:---:|
| ![crucible_coupe drift_right](previews/crucible_coupe-drift_right.gif) | ![crucible_coupe drift_charge](previews/crucible_coupe-drift_charge.gif) |

| [Accelerate](previews/crucible_coupe-accelerate.gif) · 2 s · loop | [Brake](previews/crucible_coupe-brake.gif) · 2 s · loop |
|:---:|:---:|
| ![crucible_coupe accelerate](previews/crucible_coupe-accelerate.gif) | ![crucible_coupe brake](previews/crucible_coupe-brake.gif) |

| [Airborne](previews/crucible_coupe-airborne.gif) · 1 s · hold | [Land](previews/crucible_coupe-land.gif) · 0.6 s · hold |
|:---:|:---:|
| ![crucible_coupe airborne](previews/crucible_coupe-airborne.gif) | ![crucible_coupe land](previews/crucible_coupe-land.gif) |

| [Start](previews/crucible_coupe-start.gif) · 3 s · hold | [Boost](previews/crucible_coupe-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![crucible_coupe start](previews/crucible_coupe-start.gif) | ![crucible_coupe boost](previews/crucible_coupe-boost.gif) |

| [Nitro](previews/crucible_coupe-nitro.gif) · 3 s · hold | [Item](previews/crucible_coupe-item.gif) · 0.8 s · hold |
|:---:|:---:|
| ![crucible_coupe nitro](previews/crucible_coupe-nitro.gif) | ![crucible_coupe item](previews/crucible_coupe-item.gif) |

| [Showoff](previews/crucible_coupe-showoff.gif) · 2.4 s · hold | [Spin](previews/crucible_coupe-spin.gif) · 1.4 s · hold |
|:---:|:---:|
| ![crucible_coupe showoff](previews/crucible_coupe-showoff.gif) | ![crucible_coupe spin](previews/crucible_coupe-spin.gif) |

| [Slip](previews/crucible_coupe-slip.gif) · 1.2 s · hold | [Bump](previews/crucible_coupe-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![crucible_coupe slip](previews/crucible_coupe-slip.gif) | ![crucible_coupe bump](previews/crucible_coupe-bump.gif) |

| [Launch](previews/crucible_coupe-launch.gif) · 1.8 s · hold | [Respawn](previews/crucible_coupe-respawn.gif) · 1.6 s · hold |
|:---:|:---:|
| ![crucible_coupe launch](previews/crucible_coupe-launch.gif) | ![crucible_coupe respawn](previews/crucible_coupe-respawn.gif) |

| [Finish](previews/crucible_coupe-finish.gif) · 2.4 s · hold | [Hit](previews/crucible_coupe-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![crucible_coupe finish](previews/crucible_coupe-finish.gif) | ![crucible_coupe hit](previews/crucible_coupe-hit.gif) |

[Death](previews/crucible_coupe-death.gif) · 2.2 s · hold

![crucible_coupe death](previews/crucible_coupe-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Crucible Coupe front](previews/crucible_coupe-front.png) | ![Crucible Coupe back](previews/crucible_coupe-back.png) | ![Crucible Coupe left](previews/crucible_coupe-left.png) |
| Right | Top | Bottom |
| ![Crucible Coupe right](previews/crucible_coupe-right.png) | ![Crucible Coupe top](previews/crucible_coupe-top.png) | ![Crucible Coupe bottom](previews/crucible_coupe-bottom.png) |

## Artwork

| Editor texture | [32 px icon](crucible_coupe.png) |
| --- | --- |
| ![Crucible Coupe texture](previews/crucible_coupe-texture.png) | ![Crucible Coupe icon](previews/crucible_coupe-icon.png) |

[Geometry](RP/models/entity/crucible_coupe.geo.json) · [Animation](RP/animations/crucible_coupe.animation.json) · [Emissive texture](RP/textures/entity/crucible_coupe.png) · [Behavior](BP/entities/crucible_coupe.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
