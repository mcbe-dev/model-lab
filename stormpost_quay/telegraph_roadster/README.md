# Telegraph Roadster

A long brass roadster that carries the race results by telegraph. Its antenna whips in the wind, and its narrow nose makes it the fastest machine on a straight.

![Telegraph Roadster 3d](previews/telegraph_roadster-3d.png)

[Standalone add-on](telegraph_roadster.mcaddon) · [Blockbench project](telegraph_roadster.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:telegraph_roadster ~ ~ ~`, then ride it with the interact button. This race kart rig has 27 bones and 166 cubes, and the vehicle has 34 health. It plays `idle`, `drive`, `reverse`, `air` and `land` from its own movement. The `wheels`, `throttle`, `steer`, `drift_left`, `drift_right` clips are layers: the wheels turn by distance, steering and throttle follow the turn rate and the change of speed, and each drift blends in by its drift stage.

## Commanded clips

These clips run from entity events. The drift events `drift_left`, `drift_right`, `drift_charge` and `drift_end` set the drift layer and its stage.

```text
/event entity @e[type=modelling:telegraph_roadster,c=1] modelling:start
/event entity @e[type=modelling:telegraph_roadster,c=1] modelling:boost
/event entity @e[type=modelling:telegraph_roadster,c=1] modelling:nitro
/event entity @e[type=modelling:telegraph_roadster,c=1] modelling:item
/event entity @e[type=modelling:telegraph_roadster,c=1] modelling:bump
/event entity @e[type=modelling:telegraph_roadster,c=1] modelling:spin
/event entity @e[type=modelling:telegraph_roadster,c=1] modelling:launch
/event entity @e[type=modelling:telegraph_roadster,c=1] modelling:respawn
/event entity @e[type=modelling:telegraph_roadster,c=1] modelling:finish
/event entity @e[type=modelling:telegraph_roadster,c=1] modelling:showoff
```

<!-- clips:start -->

## Animation gallery · 22 clips

### All animations · 50.65 s

![telegraph_roadster full animation reel](previews/telegraph_roadster-all.gif)

idle → start → wheels → drive ×3 → throttle → steer → drift left → drift right → boost → nitro → item → air ×4 → land → bump → spin → launch → respawn → reverse ×2 → finish → showoff → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/telegraph_roadster-idle.gif) · 2 s · loop | [Start](previews/telegraph_roadster-start.gif) · 2.4 s · hold |
|:---:|:---:|
| ![telegraph_roadster idle](previews/telegraph_roadster-idle.gif) | ![telegraph_roadster start](previews/telegraph_roadster-start.gif) |

| [Wheels](previews/telegraph_roadster-wheels.gif) · 2 s · loop | [Drive](previews/telegraph_roadster-drive.gif) · 1 s · loop |
|:---:|:---:|
| ![telegraph_roadster wheels](previews/telegraph_roadster-wheels.gif) | ![telegraph_roadster drive](previews/telegraph_roadster-drive.gif) |

| [Throttle](previews/telegraph_roadster-throttle.gif) · 4 s · loop | [Steer](previews/telegraph_roadster-steer.gif) · 4 s · loop |
|:---:|:---:|
| ![telegraph_roadster throttle](previews/telegraph_roadster-throttle.gif) | ![telegraph_roadster steer](previews/telegraph_roadster-steer.gif) |

| [Drift left](previews/telegraph_roadster-drift_left.gif) · 3 s · loop | [Drift right](previews/telegraph_roadster-drift_right.gif) · 3 s · loop |
|:---:|:---:|
| ![telegraph_roadster drift_left](previews/telegraph_roadster-drift_left.gif) | ![telegraph_roadster drift_right](previews/telegraph_roadster-drift_right.gif) |

| [Boost](previews/telegraph_roadster-boost.gif) · 1.6 s · hold | [Nitro](previews/telegraph_roadster-nitro.gif) · 2.6 s · hold |
|:---:|:---:|
| ![telegraph_roadster boost](previews/telegraph_roadster-boost.gif) | ![telegraph_roadster nitro](previews/telegraph_roadster-nitro.gif) |

| [Item](previews/telegraph_roadster-item.gif) · 1 s · hold | [Air](previews/telegraph_roadster-air.gif) · 0.6 s · loop |
|:---:|:---:|
| ![telegraph_roadster item](previews/telegraph_roadster-item.gif) | ![telegraph_roadster air](previews/telegraph_roadster-air.gif) |

| [Land](previews/telegraph_roadster-land.gif) · 0.6 s · hold | [Bump](previews/telegraph_roadster-bump.gif) · 0.8 s · hold |
|:---:|:---:|
| ![telegraph_roadster land](previews/telegraph_roadster-land.gif) | ![telegraph_roadster bump](previews/telegraph_roadster-bump.gif) |

| [Spin](previews/telegraph_roadster-spin.gif) · 1.6 s · hold | [Launch](previews/telegraph_roadster-launch.gif) · 1.8 s · hold |
|:---:|:---:|
| ![telegraph_roadster spin](previews/telegraph_roadster-spin.gif) | ![telegraph_roadster launch](previews/telegraph_roadster-launch.gif) |

| [Respawn](previews/telegraph_roadster-respawn.gif) · 1.6 s · hold | [Reverse](previews/telegraph_roadster-reverse.gif) · 1.2 s · loop |
|:---:|:---:|
| ![telegraph_roadster respawn](previews/telegraph_roadster-respawn.gif) | ![telegraph_roadster reverse](previews/telegraph_roadster-reverse.gif) |

| [Finish](previews/telegraph_roadster-finish.gif) · 2.4 s · hold | [Showoff](previews/telegraph_roadster-showoff.gif) · 2.4 s · hold |
|:---:|:---:|
| ![telegraph_roadster finish](previews/telegraph_roadster-finish.gif) | ![telegraph_roadster showoff](previews/telegraph_roadster-showoff.gif) |

| [Hit](previews/telegraph_roadster-hit.gif) · 0.4 s · hold | [Death](previews/telegraph_roadster-death.gif) · 2.2 s · hold |
|:---:|:---:|
| ![telegraph_roadster hit](previews/telegraph_roadster-hit.gif) | ![telegraph_roadster death](previews/telegraph_roadster-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Telegraph Roadster front](previews/telegraph_roadster-front.png) | ![Telegraph Roadster back](previews/telegraph_roadster-back.png) | ![Telegraph Roadster left](previews/telegraph_roadster-left.png) |
| Right | Top | Bottom |
| ![Telegraph Roadster right](previews/telegraph_roadster-right.png) | ![Telegraph Roadster top](previews/telegraph_roadster-top.png) | ![Telegraph Roadster bottom](previews/telegraph_roadster-bottom.png) |

## Artwork

| Editor texture | [32 px icon](telegraph_roadster.png) |
| --- | --- |
| ![Telegraph Roadster texture](previews/telegraph_roadster-texture.png) | ![Telegraph Roadster icon](previews/telegraph_roadster-icon.png) |

[Geometry](RP/models/entity/telegraph_roadster.geo.json) · [Animation](RP/animations/telegraph_roadster.animation.json) · [Emissive texture](RP/textures/entity/telegraph_roadster.png) · [Behavior](BP/entities/telegraph_roadster.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
