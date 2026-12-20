# Anvil Dragster

A long kart with an anvil horn for a nose and drive wheels as tall as a coal bin. Its three stacks bark in turn and the striped wing keeps the rear tires on the plates.

![Anvil Dragster 3d](previews/anvil_dragster-3d.png)

[Standalone add-on](anvil_dragster.mcaddon) · [Blockbench project](anvil_dragster.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:anvil_dragster ~ ~ ~`. This vehicle rig has 39 bones and 90 cubes. The entity has 50 health. It plays `showoff` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:start
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:boost
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:nitro
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:item
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:spin
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:slip
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:bump
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:launch
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:respawn
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:finish
```

## Driving

Use the kart to take its seat, then steer with the movement keys. It is a machine: every motion comes from the wheels, the springs, the steering linkage or a part that slides out of the body.

## Clip order

| Group | Clips | How they connect |
| --- | --- | --- |
| Base states | `idle`, `drive`, `reverse` | The main controller crossfades them over 0.25 s. Wheel spin lives in its own layer, so it never stops or winds back when the state changes. |
| Layers | `wheels`, `steer_left`, `steer_right`, `drift_left`, `drift_right`, `drift_charge`, `accelerate`, `brake` | `wheels` follows the signed ground speed and wraps after every full turn. Steering and the drift charge fade in and out with smoothed weights. Drift blends over 0.3 s from its own controller. |
| Air | `airborne`, `land` | The springs extend in the air. `land` starts from that pose, compresses and settles back to `idle`. |
| Actions | `start`, `boost`, `nitro`, `item`, `showoff`, `spin`, `slip`, `bump`, `launch`, `respawn`, `finish` | Every action starts and ends in the base pose. Nitro begins with the same deploy as boost and adds its second stage. Spin and finish end on whole turns. Steering and drift stay on during start, boost, nitro and item. |
| Reactions | `hit`, `death` | Hit recoils and settles by 0.4 s. Death drops the engine on its springs and holds while the glow cools. |

```text
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:drift_left
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:drift_right
/event entity @e[type=modelling:anvil_dragster,c=1] modelling:drift_end
```

The layer previews show each layer over `drive` as its weight rises and falls. The live seat height, steering sign and drive speeds are untested in game.

<!-- clips:start -->

## Animation gallery · 26 clips

### All animations · 56.25 s

![anvil_dragster full animation reel](previews/anvil_dragster-all.gif)

idle → drive ×3 → reverse ×3 → wheels ×3 → steer left → steer right → drift left → drift right → drift charge → accelerate → brake → airborne → land → start → boost → nitro → item → showoff → spin → slip → bump → launch → respawn → finish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/anvil_dragster-idle.gif) · 2 s · loop | [Drive](previews/anvil_dragster-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![anvil_dragster idle](previews/anvil_dragster-idle.gif) | ![anvil_dragster drive](previews/anvil_dragster-drive.gif) |

| [Reverse](previews/anvil_dragster-reverse.gif) · 1 s · loop | [Wheels](previews/anvil_dragster-wheels.gif) · 1 s · loop |
|:---:|:---:|
| ![anvil_dragster reverse](previews/anvil_dragster-reverse.gif) | ![anvil_dragster wheels](previews/anvil_dragster-wheels.gif) |

| [Steer left](previews/anvil_dragster-steer_left.gif) · 2 s · loop | [Steer right](previews/anvil_dragster-steer_right.gif) · 2 s · loop |
|:---:|:---:|
| ![anvil_dragster steer_left](previews/anvil_dragster-steer_left.gif) | ![anvil_dragster steer_right](previews/anvil_dragster-steer_right.gif) |

| [Drift left](previews/anvil_dragster-drift_left.gif) · 3 s · loop | [Drift right](previews/anvil_dragster-drift_right.gif) · 3 s · loop |
|:---:|:---:|
| ![anvil_dragster drift_left](previews/anvil_dragster-drift_left.gif) | ![anvil_dragster drift_right](previews/anvil_dragster-drift_right.gif) |

| [Drift charge](previews/anvil_dragster-drift_charge.gif) · 3 s · hold | [Accelerate](previews/anvil_dragster-accelerate.gif) · 2 s · loop |
|:---:|:---:|
| ![anvil_dragster drift_charge](previews/anvil_dragster-drift_charge.gif) | ![anvil_dragster accelerate](previews/anvil_dragster-accelerate.gif) |

| [Brake](previews/anvil_dragster-brake.gif) · 2 s · loop | [Airborne](previews/anvil_dragster-airborne.gif) · 1 s · hold |
|:---:|:---:|
| ![anvil_dragster brake](previews/anvil_dragster-brake.gif) | ![anvil_dragster airborne](previews/anvil_dragster-airborne.gif) |

| [Land](previews/anvil_dragster-land.gif) · 0.6 s · hold | [Start](previews/anvil_dragster-start.gif) · 3 s · hold |
|:---:|:---:|
| ![anvil_dragster land](previews/anvil_dragster-land.gif) | ![anvil_dragster start](previews/anvil_dragster-start.gif) |

| [Boost](previews/anvil_dragster-boost.gif) · 1.6 s · hold | [Nitro](previews/anvil_dragster-nitro.gif) · 3 s · hold |
|:---:|:---:|
| ![anvil_dragster boost](previews/anvil_dragster-boost.gif) | ![anvil_dragster nitro](previews/anvil_dragster-nitro.gif) |

| [Item](previews/anvil_dragster-item.gif) · 0.8 s · hold | [Showoff](previews/anvil_dragster-showoff.gif) · 2.4 s · hold |
|:---:|:---:|
| ![anvil_dragster item](previews/anvil_dragster-item.gif) | ![anvil_dragster showoff](previews/anvil_dragster-showoff.gif) |

| [Spin](previews/anvil_dragster-spin.gif) · 1.4 s · hold | [Slip](previews/anvil_dragster-slip.gif) · 1.2 s · hold |
|:---:|:---:|
| ![anvil_dragster spin](previews/anvil_dragster-spin.gif) | ![anvil_dragster slip](previews/anvil_dragster-slip.gif) |

| [Bump](previews/anvil_dragster-bump.gif) · 0.8 s · hold | [Launch](previews/anvil_dragster-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![anvil_dragster bump](previews/anvil_dragster-bump.gif) | ![anvil_dragster launch](previews/anvil_dragster-launch.gif) |

| [Respawn](previews/anvil_dragster-respawn.gif) · 1.6 s · hold | [Finish](previews/anvil_dragster-finish.gif) · 2.4 s · hold |
|:---:|:---:|
| ![anvil_dragster respawn](previews/anvil_dragster-respawn.gif) | ![anvil_dragster finish](previews/anvil_dragster-finish.gif) |

| [Hit](previews/anvil_dragster-hit.gif) · 0.4 s · hold | [Death](previews/anvil_dragster-death.gif) · 2.2 s · hold |
|:---:|:---:|
| ![anvil_dragster hit](previews/anvil_dragster-hit.gif) | ![anvil_dragster death](previews/anvil_dragster-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Anvil Dragster front](previews/anvil_dragster-front.png) | ![Anvil Dragster back](previews/anvil_dragster-back.png) | ![Anvil Dragster left](previews/anvil_dragster-left.png) |
| Right | Top | Bottom |
| ![Anvil Dragster right](previews/anvil_dragster-right.png) | ![Anvil Dragster top](previews/anvil_dragster-top.png) | ![Anvil Dragster bottom](previews/anvil_dragster-bottom.png) |

## Artwork

| Editor texture | [32 px icon](anvil_dragster.png) |
| --- | --- |
| ![Anvil Dragster texture](previews/anvil_dragster-texture.png) | ![Anvil Dragster icon](previews/anvil_dragster-icon.png) |

[Geometry](RP/models/entity/anvil_dragster.geo.json) · [Animation](RP/animations/anvil_dragster.animation.json) · [Emissive texture](RP/textures/entity/anvil_dragster.png) · [Behavior](BP/entities/anvil_dragster.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
