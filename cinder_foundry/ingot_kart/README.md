# Ingot Kart

The first kart the foundry built for the yard races. A furnace sits behind the seat and a hot grille glows in the nose, and the whole thing weighs less than one of the titan's ingots.

![Ingot Kart 3d](previews/ingot_kart-3d.png)

[Standalone add-on](ingot_kart.mcaddon) · [Blockbench project](ingot_kart.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:ingot_kart ~ ~ ~`. This vehicle rig has 39 bones and 137 cubes. The entity has 40 health. It plays `showoff` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:ingot_kart,c=1] modelling:start
/event entity @e[type=modelling:ingot_kart,c=1] modelling:boost
/event entity @e[type=modelling:ingot_kart,c=1] modelling:nitro
/event entity @e[type=modelling:ingot_kart,c=1] modelling:item
/event entity @e[type=modelling:ingot_kart,c=1] modelling:spin
/event entity @e[type=modelling:ingot_kart,c=1] modelling:slip
/event entity @e[type=modelling:ingot_kart,c=1] modelling:bump
/event entity @e[type=modelling:ingot_kart,c=1] modelling:launch
/event entity @e[type=modelling:ingot_kart,c=1] modelling:respawn
/event entity @e[type=modelling:ingot_kart,c=1] modelling:finish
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
/event entity @e[type=modelling:ingot_kart,c=1] modelling:drift_left
/event entity @e[type=modelling:ingot_kart,c=1] modelling:drift_right
/event entity @e[type=modelling:ingot_kart,c=1] modelling:drift_end
```

The layer previews show each layer over `drive` as its weight rises and falls. The live seat height, steering sign and drive speeds are untested in game.

<!-- clips:start -->

## Animation gallery · 27 clips

### All animations · 58.4 s

![ingot_kart full animation reel](previews/ingot_kart-all.gif)

idle → drive ×3 → reverse ×3 → wheels ×3 → engine → steer left → steer right → drift left → drift right → drift charge → accelerate → brake → airborne → land → start → boost → nitro → item → showoff → spin → slip → bump → launch → respawn → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ingot_kart-idle.gif) · 2 s · loop | [Drive](previews/ingot_kart-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![ingot_kart idle](previews/ingot_kart-idle.gif) | ![ingot_kart drive](previews/ingot_kart-drive.gif) |

| [Reverse](previews/ingot_kart-reverse.gif) · 1 s · loop | [Wheels](previews/ingot_kart-wheels.gif) · 1 s · loop |
|:---:|:---:|
| ![ingot_kart reverse](previews/ingot_kart-reverse.gif) | ![ingot_kart wheels](previews/ingot_kart-wheels.gif) |

| [Engine](previews/ingot_kart-engine.gif) · 2 s · loop | [Steer left](previews/ingot_kart-steer_left.gif) · 2 s · loop |
|:---:|:---:|
| ![ingot_kart engine](previews/ingot_kart-engine.gif) | ![ingot_kart steer_left](previews/ingot_kart-steer_left.gif) |

| [Steer right](previews/ingot_kart-steer_right.gif) · 2 s · loop | [Drift left](previews/ingot_kart-drift_left.gif) · 3 s · loop |
|:---:|:---:|
| ![ingot_kart steer_right](previews/ingot_kart-steer_right.gif) | ![ingot_kart drift_left](previews/ingot_kart-drift_left.gif) |

| [Drift right](previews/ingot_kart-drift_right.gif) · 3 s · loop | [Drift charge](previews/ingot_kart-drift_charge.gif) · 3 s · hold |
|:---:|:---:|
| ![ingot_kart drift_right](previews/ingot_kart-drift_right.gif) | ![ingot_kart drift_charge](previews/ingot_kart-drift_charge.gif) |

| [Accelerate](previews/ingot_kart-accelerate.gif) · 2 s · loop | [Brake](previews/ingot_kart-brake.gif) · 2 s · loop |
|:---:|:---:|
| ![ingot_kart accelerate](previews/ingot_kart-accelerate.gif) | ![ingot_kart brake](previews/ingot_kart-brake.gif) |

| [Airborne](previews/ingot_kart-airborne.gif) · 1 s · hold | [Land](previews/ingot_kart-land.gif) · 0.6 s · hold |
|:---:|:---:|
| ![ingot_kart airborne](previews/ingot_kart-airborne.gif) | ![ingot_kart land](previews/ingot_kart-land.gif) |

| [Start](previews/ingot_kart-start.gif) · 3 s · hold | [Boost](previews/ingot_kart-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![ingot_kart start](previews/ingot_kart-start.gif) | ![ingot_kart boost](previews/ingot_kart-boost.gif) |

| [Nitro](previews/ingot_kart-nitro.gif) · 3 s · hold | [Item](previews/ingot_kart-item.gif) · 0.8 s · hold |
|:---:|:---:|
| ![ingot_kart nitro](previews/ingot_kart-nitro.gif) | ![ingot_kart item](previews/ingot_kart-item.gif) |

| [Showoff](previews/ingot_kart-showoff.gif) · 2.4 s · hold | [Spin](previews/ingot_kart-spin.gif) · 1.4 s · hold |
|:---:|:---:|
| ![ingot_kart showoff](previews/ingot_kart-showoff.gif) | ![ingot_kart spin](previews/ingot_kart-spin.gif) |

| [Slip](previews/ingot_kart-slip.gif) · 1.2 s · hold | [Bump](previews/ingot_kart-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![ingot_kart slip](previews/ingot_kart-slip.gif) | ![ingot_kart bump](previews/ingot_kart-bump.gif) |

| [Launch](previews/ingot_kart-launch.gif) · 1.8 s · hold | [Respawn](previews/ingot_kart-respawn.gif) · 1.6 s · hold |
|:---:|:---:|
| ![ingot_kart launch](previews/ingot_kart-launch.gif) | ![ingot_kart respawn](previews/ingot_kart-respawn.gif) |

| [Finish](previews/ingot_kart-finish.gif) · 2.4 s · hold | [Hit](previews/ingot_kart-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ingot_kart finish](previews/ingot_kart-finish.gif) | ![ingot_kart hit](previews/ingot_kart-hit.gif) |

[Death](previews/ingot_kart-death.gif) · 2.2 s · hold

![ingot_kart death](previews/ingot_kart-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ingot Kart front](previews/ingot_kart-front.png) | ![Ingot Kart back](previews/ingot_kart-back.png) | ![Ingot Kart left](previews/ingot_kart-left.png) |
| Right | Top | Bottom |
| ![Ingot Kart right](previews/ingot_kart-right.png) | ![Ingot Kart top](previews/ingot_kart-top.png) | ![Ingot Kart bottom](previews/ingot_kart-bottom.png) |

## Artwork

| Editor texture | [32 px icon](ingot_kart.png) |
| --- | --- |
| ![Ingot Kart texture](previews/ingot_kart-texture.png) | ![Ingot Kart icon](previews/ingot_kart-icon.png) |

[Geometry](RP/models/entity/ingot_kart.geo.json) · [Animation](RP/animations/ingot_kart.animation.json) · [Emissive texture](RP/textures/entity/ingot_kart.png) · [Behavior](BP/entities/ingot_kart.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
