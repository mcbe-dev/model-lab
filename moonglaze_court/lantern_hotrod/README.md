# Lantern Hotrod

A long-hooded hot rod with two lanterns for headlamps and a pagoda roof for a wing. Its exposed kiln engine breathes through cobalt louvres, and the big rear wheels throw sparks on every corner.

![Lantern Hotrod 3d](previews/lantern_hotrod-3d.png)

[Standalone add-on](lantern_hotrod.mcaddon) · [Blockbench project](lantern_hotrod.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:lantern_hotrod ~ ~ ~`. This kart rig has 31 bones and 107 cubes. The entity has 45 health. It plays `showoff` every twelve seconds at rest.

## Driving

Use the kart to take its seat. Steering, leaning, drifting and drift sparks are layers that play over every driving state, and the wheels turn with the distance the kart rolls. The `boost` event slides the exhaust unit out of the tail. `nitro` opens the nitro pods inside it as a second stage. [Driving the karts](../README.md#driving-the-karts) lists every layer.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:lantern_hotrod,c=1] modelling:boost
/event entity @e[type=modelling:lantern_hotrod,c=1] modelling:nitro
/event entity @e[type=modelling:lantern_hotrod,c=1] modelling:spin
/event entity @e[type=modelling:lantern_hotrod,c=1] modelling:launch
/event entity @e[type=modelling:lantern_hotrod,c=1] modelling:slip
/event entity @e[type=modelling:lantern_hotrod,c=1] modelling:bump
/event entity @e[type=modelling:lantern_hotrod,c=1] modelling:respawn
/event entity @e[type=modelling:lantern_hotrod,c=1] modelling:rev
/event entity @e[type=modelling:lantern_hotrod,c=1] modelling:finish
/event entity @e[type=modelling:lantern_hotrod,c=1] modelling:item
```

<!-- clips:start -->

## Animation gallery · 24 clips

### All animations · 52.65 s

![lantern_hotrod full animation reel](previews/lantern_hotrod-all.gif)

idle → drive ×3 → reverse ×3 → airborne ×3 → land → wheels → steer → lean → drift left ×3 → drift right ×3 → sparks → boost → nitro → spin → launch → slip → bump → respawn → rev → finish → item → showoff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lantern_hotrod-idle.gif) · 2 s · loop | [Drive](previews/lantern_hotrod-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![lantern_hotrod idle](previews/lantern_hotrod-idle.gif) | ![lantern_hotrod drive](previews/lantern_hotrod-drive.gif) |

| [Reverse](previews/lantern_hotrod-reverse.gif) · 1 s · loop | [Airborne](previews/lantern_hotrod-airborne.gif) · 1 s · loop |
|:---:|:---:|
| ![lantern_hotrod reverse](previews/lantern_hotrod-reverse.gif) | ![lantern_hotrod airborne](previews/lantern_hotrod-airborne.gif) |

| [Land](previews/lantern_hotrod-land.gif) · 0.6 s · hold | [Wheels](previews/lantern_hotrod-wheels.gif) · 1 s · hold |
|:---:|:---:|
| ![lantern_hotrod land](previews/lantern_hotrod-land.gif) | ![lantern_hotrod wheels](previews/lantern_hotrod-wheels.gif) |

| [Steer](previews/lantern_hotrod-steer.gif) · 2 s · hold | [Lean](previews/lantern_hotrod-lean.gif) · 2 s · hold |
|:---:|:---:|
| ![lantern_hotrod steer](previews/lantern_hotrod-steer.gif) | ![lantern_hotrod lean](previews/lantern_hotrod-lean.gif) |

| [Drift left](previews/lantern_hotrod-drift_left.gif) · 1 s · loop | [Drift right](previews/lantern_hotrod-drift_right.gif) · 1 s · loop |
|:---:|:---:|
| ![lantern_hotrod drift_left](previews/lantern_hotrod-drift_left.gif) | ![lantern_hotrod drift_right](previews/lantern_hotrod-drift_right.gif) |

| [Sparks](previews/lantern_hotrod-sparks.gif) · 3 s · hold | [Boost](previews/lantern_hotrod-boost.gif) · 1.6 s · hold |
|:---:|:---:|
| ![lantern_hotrod sparks](previews/lantern_hotrod-sparks.gif) | ![lantern_hotrod boost](previews/lantern_hotrod-boost.gif) |

| [Nitro](previews/lantern_hotrod-nitro.gif) · 3.2 s · hold | [Spin](previews/lantern_hotrod-spin.gif) · 1.6 s · hold |
|:---:|:---:|
| ![lantern_hotrod nitro](previews/lantern_hotrod-nitro.gif) | ![lantern_hotrod spin](previews/lantern_hotrod-spin.gif) |

| [Launch](previews/lantern_hotrod-launch.gif) · 1.8 s · hold | [Slip](previews/lantern_hotrod-slip.gif) · 1.4 s · hold |
|:---:|:---:|
| ![lantern_hotrod launch](previews/lantern_hotrod-launch.gif) | ![lantern_hotrod slip](previews/lantern_hotrod-slip.gif) |

| [Bump](previews/lantern_hotrod-bump.gif) · 0.9 s · hold | [Respawn](previews/lantern_hotrod-respawn.gif) · 1.8 s · hold |
|:---:|:---:|
| ![lantern_hotrod bump](previews/lantern_hotrod-bump.gif) | ![lantern_hotrod respawn](previews/lantern_hotrod-respawn.gif) |

| [Rev](previews/lantern_hotrod-rev.gif) · 2 s · hold | [Finish](previews/lantern_hotrod-finish.gif) · 2.4 s · hold |
|:---:|:---:|
| ![lantern_hotrod rev](previews/lantern_hotrod-rev.gif) | ![lantern_hotrod finish](previews/lantern_hotrod-finish.gif) |

| [Item](previews/lantern_hotrod-item.gif) · 1.2 s · hold | [Showoff](previews/lantern_hotrod-showoff.gif) · 2.6 s · hold |
|:---:|:---:|
| ![lantern_hotrod item](previews/lantern_hotrod-item.gif) | ![lantern_hotrod showoff](previews/lantern_hotrod-showoff.gif) |

| [Hit](previews/lantern_hotrod-hit.gif) · 0.4 s · hold | [Death](previews/lantern_hotrod-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![lantern_hotrod hit](previews/lantern_hotrod-hit.gif) | ![lantern_hotrod death](previews/lantern_hotrod-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lantern Hotrod front](previews/lantern_hotrod-front.png) | ![Lantern Hotrod back](previews/lantern_hotrod-back.png) | ![Lantern Hotrod left](previews/lantern_hotrod-left.png) |
| Right | Top | Bottom |
| ![Lantern Hotrod right](previews/lantern_hotrod-right.png) | ![Lantern Hotrod top](previews/lantern_hotrod-top.png) | ![Lantern Hotrod bottom](previews/lantern_hotrod-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lantern_hotrod.png) |
| --- | --- |
| ![Lantern Hotrod texture](previews/lantern_hotrod-texture.png) | ![Lantern Hotrod icon](previews/lantern_hotrod-icon.png) |

[Geometry](RP/models/entity/lantern_hotrod.geo.json) · [Animation](RP/animations/lantern_hotrod.animation.json) · [Emissive texture](RP/textures/entity/lantern_hotrod.png) · [Behavior](BP/entities/lantern_hotrod.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
