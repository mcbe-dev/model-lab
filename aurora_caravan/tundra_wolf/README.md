# Tundra Wolf

A grey wolf walks a little apart from the caravan and keeps the night watch. It accepted the scarf but still refuses the booties.

![Tundra Wolf 3d](previews/tundra_wolf-3d.png)

Download the [standalone add-on](tundra_wolf.mcaddon), open the [Blockbench project](tundra_wolf.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:tundra_wolf ~ ~ ~`. This creature rig has 29 bones and 44 cubes. The entity has 30 health. It plays `howl` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.15 s

![tundra_wolf full animation reel](previews/tundra_wolf-all.gif)

idle → walk ×3 → howl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tundra_wolf-idle.gif) · 3.6 s · loop | [Walk](previews/tundra_wolf-walk.gif) · 0.95 s · loop |
|:---:|:---:|
| ![tundra_wolf idle](previews/tundra_wolf-idle.gif) | ![tundra_wolf walk](previews/tundra_wolf-walk.gif) |

| [Howl](previews/tundra_wolf-howl.gif) · 4.2 s · hold | [Hit](previews/tundra_wolf-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![tundra_wolf howl](previews/tundra_wolf-howl.gif) | ![tundra_wolf hit](previews/tundra_wolf-hit.gif) |

[Death](previews/tundra_wolf-death.gif) · 2.2 s · hold

![tundra_wolf death](previews/tundra_wolf-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tundra Wolf front](previews/tundra_wolf-front.png) | ![Tundra Wolf back](previews/tundra_wolf-back.png) | ![Tundra Wolf left](previews/tundra_wolf-left.png) |
| Right | Top | Bottom |
| ![Tundra Wolf right](previews/tundra_wolf-right.png) | ![Tundra Wolf top](previews/tundra_wolf-top.png) | ![Tundra Wolf bottom](previews/tundra_wolf-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tundra_wolf.png) |
| --- | --- |
| ![Tundra Wolf texture](previews/tundra_wolf-texture.png) | ![Tundra Wolf icon](previews/tundra_wolf-icon.png) |

Source files: [Geometry](RP/models/entity/tundra_wolf.geo.json), [Animation](RP/animations/tundra_wolf.animation.json), [Emissive texture](RP/textures/entity/tundra_wolf.png), [Behavior](BP/entities/tundra_wolf.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
