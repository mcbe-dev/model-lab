# Herb Goat

A goat who brings fresh herbs down from the terraces in two baskets. It carries one bunch of scallions in its mouth and does not share it.

![Herb Goat 3d](previews/herb_goat-3d.png)

[Standalone add-on](herb_goat.mcaddon) · [Blockbench project](herb_goat.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:herb_goat ~ ~ ~`. This creature rig has 38 bones and 121 cubes. The entity has 20 health. It plays `butt` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.2 s

![herb_goat full animation reel](previews/herb_goat-all.gif)

idle → walk ×4 → butt → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/herb_goat-idle.gif) · 4.4 s · loop | [Walk](previews/herb_goat-walk.gif) · 0.65 s · loop |
|:---:|:---:|
| ![herb_goat idle](previews/herb_goat-idle.gif) | ![herb_goat walk](previews/herb_goat-walk.gif) |

| [Butt](previews/herb_goat-butt.gif) · 3.2 s · hold | [Hit](previews/herb_goat-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![herb_goat butt](previews/herb_goat-butt.gif) | ![herb_goat hit](previews/herb_goat-hit.gif) |

[Death](previews/herb_goat-death.gif) · 2.6 s · hold

![herb_goat death](previews/herb_goat-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Herb Goat front](previews/herb_goat-front.png) | ![Herb Goat back](previews/herb_goat-back.png) | ![Herb Goat left](previews/herb_goat-left.png) |
| Right | Top | Bottom |
| ![Herb Goat right](previews/herb_goat-right.png) | ![Herb Goat top](previews/herb_goat-top.png) | ![Herb Goat bottom](previews/herb_goat-bottom.png) |

## Artwork

| Editor texture | [32 px icon](herb_goat.png) |
| --- | --- |
| ![Herb Goat texture](previews/herb_goat-texture.png) | ![Herb Goat icon](previews/herb_goat-icon.png) |

[Geometry](RP/models/entity/herb_goat.geo.json) · [Animation](RP/animations/herb_goat.animation.json) · [Emissive texture](RP/textures/entity/herb_goat.png) · [Behavior](BP/entities/herb_goat.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
