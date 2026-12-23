# Dirigible Whale

The flagship of the sky mail. It carries a parcel gondola beneath its keel and reads storm fronts through two brass goggles.

![Dirigible Whale 3d](previews/dirigible_whale-3d.png)

[Standalone add-on](dirigible_whale.mcaddon) · [Blockbench project](dirigible_whale.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:dirigible_whale ~ ~ ~`. This boss rig has 18 bones and 222 cubes. The entity has 400 health. It plays `bellow` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:dirigible_whale,c=1] modelling:ram
/event entity @e[type=modelling:dirigible_whale,c=1] modelling:slap
```

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 19.8 s

![dirigible_whale full animation reel](previews/dirigible_whale-all.gif)

idle → fly → bellow → ram → slap → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/dirigible_whale-idle.gif) · 4 s · loop | [Fly](previews/dirigible_whale-fly.gif) · 2.6 s · loop |
|:---:|:---:|
| ![dirigible_whale idle](previews/dirigible_whale-idle.gif) | ![dirigible_whale fly](previews/dirigible_whale-fly.gif) |

| [Bellow](previews/dirigible_whale-bellow.gif) · 3.2 s · hold | [Ram](previews/dirigible_whale-ram.gif) · 2.4 s · hold |
|:---:|:---:|
| ![dirigible_whale bellow](previews/dirigible_whale-bellow.gif) | ![dirigible_whale ram](previews/dirigible_whale-ram.gif) |

| [Slap](previews/dirigible_whale-slap.gif) · 2.4 s · hold | [Hit](previews/dirigible_whale-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![dirigible_whale slap](previews/dirigible_whale-slap.gif) | ![dirigible_whale hit](previews/dirigible_whale-hit.gif) |

[Death](previews/dirigible_whale-death.gif) · 3.6 s · hold

![dirigible_whale death](previews/dirigible_whale-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Dirigible Whale front](previews/dirigible_whale-front.png) | ![Dirigible Whale back](previews/dirigible_whale-back.png) | ![Dirigible Whale left](previews/dirigible_whale-left.png) |
| Right | Top | Bottom |
| ![Dirigible Whale right](previews/dirigible_whale-right.png) | ![Dirigible Whale top](previews/dirigible_whale-top.png) | ![Dirigible Whale bottom](previews/dirigible_whale-bottom.png) |

## Artwork

| Editor texture | [32 px icon](dirigible_whale.png) |
| --- | --- |
| ![Dirigible Whale texture](previews/dirigible_whale-texture.png) | ![Dirigible Whale icon](previews/dirigible_whale-icon.png) |

[Geometry](RP/models/entity/dirigible_whale.geo.json) · [Animation](RP/animations/dirigible_whale.animation.json) · [Emissive texture](RP/textures/entity/dirigible_whale.png) · [Behavior](BP/entities/dirigible_whale.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
