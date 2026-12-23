# Lotus Roadster

An open-wheel racer built as one long lotus. Its nose is a blossom around a moonlit pearl, and the petals are shutters: they fold when it brakes and open when it runs. The lily pad on its tail holds it to the road.

![Lotus Roadster 3d](previews/lotus_roadster-3d.png)

[Standalone add-on](lotus_roadster.mcaddon) · [Blockbench project](lotus_roadster.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:lotus_roadster ~ ~ ~`. This kart rig has 40 bones and 150 cubes. The entity has 40 health. It plays `showoff` every twelve seconds at rest.

## Driving

Use the kart to take its seat. Steering, leaning, drifting and drift sparks are layers that play over every driving state, and the wheels turn with the distance the kart rolls. The `boost` event slides the exhaust unit out of the tail. `nitro` opens the nitro pods inside it as a second stage. [Driving the karts](../README.md#driving-the-karts) lists every layer.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:lotus_roadster,c=1] modelling:boost
/event entity @e[type=modelling:lotus_roadster,c=1] modelling:nitro
/event entity @e[type=modelling:lotus_roadster,c=1] modelling:spin
/event entity @e[type=modelling:lotus_roadster,c=1] modelling:launch
/event entity @e[type=modelling:lotus_roadster,c=1] modelling:slip
/event entity @e[type=modelling:lotus_roadster,c=1] modelling:bump
/event entity @e[type=modelling:lotus_roadster,c=1] modelling:respawn
/event entity @e[type=modelling:lotus_roadster,c=1] modelling:rev
/event entity @e[type=modelling:lotus_roadster,c=1] modelling:finish
/event entity @e[type=modelling:lotus_roadster,c=1] modelling:item
```

<!-- clips:start -->

## Animation gallery · 24 clips

### All animations · 54.25 s

![lotus_roadster full animation reel](previews/lotus_roadster-all.gif)

idle → drive ×3 → reverse ×3 → airborne ×3 → land → wheels → steer → lean → drift left ×3 → drift right ×3 → sparks → boost → nitro → spin → launch → slip → bump → respawn → rev → finish → item → showoff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lotus_roadster-idle.gif) · 2 s · loop | [Drive](previews/lotus_roadster-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![lotus_roadster idle](previews/lotus_roadster-idle.gif) | ![lotus_roadster drive](previews/lotus_roadster-drive.gif) |

| [Reverse](previews/lotus_roadster-reverse.gif) · 1 s · loop | [Airborne](previews/lotus_roadster-airborne.gif) · 1 s · loop |
|:---:|:---:|
| ![lotus_roadster reverse](previews/lotus_roadster-reverse.gif) | ![lotus_roadster airborne](previews/lotus_roadster-airborne.gif) |

| [Land](previews/lotus_roadster-land.gif) · 0.6 s · hold | [Wheels](previews/lotus_roadster-wheels.gif) · 1 s · hold |
|:---:|:---:|
| ![lotus_roadster land](previews/lotus_roadster-land.gif) | ![lotus_roadster wheels](previews/lotus_roadster-wheels.gif) |

| [Steer](previews/lotus_roadster-steer.gif) · 2 s · hold | [Lean](previews/lotus_roadster-lean.gif) · 2 s · hold |
|:---:|:---:|
| ![lotus_roadster steer](previews/lotus_roadster-steer.gif) | ![lotus_roadster lean](previews/lotus_roadster-lean.gif) |

| [Drift left](previews/lotus_roadster-drift_left.gif) · 1 s · loop | [Drift right](previews/lotus_roadster-drift_right.gif) · 1 s · loop |
|:---:|:---:|
| ![lotus_roadster drift_left](previews/lotus_roadster-drift_left.gif) | ![lotus_roadster drift_right](previews/lotus_roadster-drift_right.gif) |

| [Sparks](previews/lotus_roadster-sparks.gif) · 3 s · hold | [Boost](previews/lotus_roadster-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![lotus_roadster sparks](previews/lotus_roadster-sparks.gif) | ![lotus_roadster boost](previews/lotus_roadster-boost.gif) |

| [Nitro](previews/lotus_roadster-nitro.gif) · 3.2 s · hold | [Spin](previews/lotus_roadster-spin.gif) · 1.8 s · hold |
|:---:|:---:|
| ![lotus_roadster nitro](previews/lotus_roadster-nitro.gif) | ![lotus_roadster spin](previews/lotus_roadster-spin.gif) |

| [Launch](previews/lotus_roadster-launch.gif) · 1.8 s · hold | [Slip](previews/lotus_roadster-slip.gif) · 1.4 s · hold |
|:---:|:---:|
| ![lotus_roadster launch](previews/lotus_roadster-launch.gif) | ![lotus_roadster slip](previews/lotus_roadster-slip.gif) |

| [Bump](previews/lotus_roadster-bump.gif) · 0.9 s · hold | [Respawn](previews/lotus_roadster-respawn.gif) · 1.8 s · hold |
|:---:|:---:|
| ![lotus_roadster bump](previews/lotus_roadster-bump.gif) | ![lotus_roadster respawn](previews/lotus_roadster-respawn.gif) |

| [Rev](previews/lotus_roadster-rev.gif) · 2 s · hold | [Finish](previews/lotus_roadster-finish.gif) · 3 s · hold |
|:---:|:---:|
| ![lotus_roadster rev](previews/lotus_roadster-rev.gif) | ![lotus_roadster finish](previews/lotus_roadster-finish.gif) |

| [Item](previews/lotus_roadster-item.gif) · 1.4 s · hold | [Showoff](previews/lotus_roadster-showoff.gif) · 3 s · hold |
|:---:|:---:|
| ![lotus_roadster item](previews/lotus_roadster-item.gif) | ![lotus_roadster showoff](previews/lotus_roadster-showoff.gif) |

| [Hit](previews/lotus_roadster-hit.gif) · 0.4 s · hold | [Death](previews/lotus_roadster-death.gif) · 2.6 s · hold |
|:---:|:---:|
| ![lotus_roadster hit](previews/lotus_roadster-hit.gif) | ![lotus_roadster death](previews/lotus_roadster-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lotus Roadster front](previews/lotus_roadster-front.png) | ![Lotus Roadster back](previews/lotus_roadster-back.png) | ![Lotus Roadster left](previews/lotus_roadster-left.png) |
| Right | Top | Bottom |
| ![Lotus Roadster right](previews/lotus_roadster-right.png) | ![Lotus Roadster top](previews/lotus_roadster-top.png) | ![Lotus Roadster bottom](previews/lotus_roadster-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lotus_roadster.png) |
| --- | --- |
| ![Lotus Roadster texture](previews/lotus_roadster-texture.png) | ![Lotus Roadster icon](previews/lotus_roadster-icon.png) |

[Geometry](RP/models/entity/lotus_roadster.geo.json) · [Animation](RP/animations/lotus_roadster.animation.json) · [Emissive texture](RP/textures/entity/lotus_roadster.png) · [Behavior](BP/entities/lotus_roadster.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
