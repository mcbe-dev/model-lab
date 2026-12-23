# Lotus Oracle

A spirit wakes inside the oldest lotus. It folds four painted petals around anyone who tells the pool a secret.

![Lotus Oracle 3d](previews/lotus_oracle-3d.png)

[Standalone add-on](lotus_oracle.mcaddon) · [Blockbench project](lotus_oracle.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:lotus_oracle ~ ~ ~`. This creature rig has 57 bones and 167 cubes. The entity has 60 health. It plays `bless` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:lotus_oracle,c=1] modelling:banish
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 15.75 s

![lotus_oracle full animation reel](previews/lotus_oracle-all.gif)

idle → glide → bless → banish → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lotus_oracle-idle.gif) · 4 s · loop | [Glide](previews/lotus_oracle-glide.gif) · 2 s · loop |
|:---:|:---:|
| ![lotus_oracle idle](previews/lotus_oracle-idle.gif) | ![lotus_oracle glide](previews/lotus_oracle-glide.gif) |

| [Bless](previews/lotus_oracle-bless.gif) · 3.4 s · hold | [Banish](previews/lotus_oracle-banish.gif) · 2 s · hold |
|:---:|:---:|
| ![lotus_oracle bless](previews/lotus_oracle-bless.gif) | ![lotus_oracle banish](previews/lotus_oracle-banish.gif) |

| [Hit](previews/lotus_oracle-hit.gif) · 0.4 s · hold | [Death](previews/lotus_oracle-death.gif) · 2.9 s · hold |
|:---:|:---:|
| ![lotus_oracle hit](previews/lotus_oracle-hit.gif) | ![lotus_oracle death](previews/lotus_oracle-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lotus Oracle front](previews/lotus_oracle-front.png) | ![Lotus Oracle back](previews/lotus_oracle-back.png) | ![Lotus Oracle left](previews/lotus_oracle-left.png) |
| Right | Top | Bottom |
| ![Lotus Oracle right](previews/lotus_oracle-right.png) | ![Lotus Oracle top](previews/lotus_oracle-top.png) | ![Lotus Oracle bottom](previews/lotus_oracle-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lotus_oracle.png) |
| --- | --- |
| ![Lotus Oracle texture](previews/lotus_oracle-texture.png) | ![Lotus Oracle icon](previews/lotus_oracle-icon.png) |

[Geometry](RP/models/entity/lotus_oracle.geo.json) · [Animation](RP/animations/lotus_oracle.animation.json) · [Emissive texture](RP/textures/entity/lotus_oracle.png) · [Behavior](BP/entities/lotus_oracle.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
