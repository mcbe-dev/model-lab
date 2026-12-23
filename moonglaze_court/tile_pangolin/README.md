# Tile Pangolin

A pangolin that grew its scales from fallen roof tiles. When a lantern goes out it rolls into a glazed ball and waits for the light to return.

![Tile Pangolin 3d](previews/tile_pangolin-3d.png)

[Standalone add-on](tile_pangolin.mcaddon) · [Blockbench project](tile_pangolin.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/summon modelling:tile_pangolin ~ ~ ~`. This creature rig has 29 bones and 85 cubes. The entity has 24 health. It plays `curl` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.7 s

![tile_pangolin full animation reel](previews/tile_pangolin-all.gif)

idle → walk ×2 → curl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tile_pangolin-idle.gif) · 4 s · loop | [Walk](previews/tile_pangolin-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![tile_pangolin idle](previews/tile_pangolin-idle.gif) | ![tile_pangolin walk](previews/tile_pangolin-walk.gif) |

| [Curl](previews/tile_pangolin-curl.gif) · 3.6 s · hold | [Hit](previews/tile_pangolin-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![tile_pangolin curl](previews/tile_pangolin-curl.gif) | ![tile_pangolin hit](previews/tile_pangolin-hit.gif) |

[Death](previews/tile_pangolin-death.gif) · 2.4 s · hold

![tile_pangolin death](previews/tile_pangolin-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tile Pangolin front](previews/tile_pangolin-front.png) | ![Tile Pangolin back](previews/tile_pangolin-back.png) | ![Tile Pangolin left](previews/tile_pangolin-left.png) |
| Right | Top | Bottom |
| ![Tile Pangolin right](previews/tile_pangolin-right.png) | ![Tile Pangolin top](previews/tile_pangolin-top.png) | ![Tile Pangolin bottom](previews/tile_pangolin-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tile_pangolin.png) |
| --- | --- |
| ![Tile Pangolin texture](previews/tile_pangolin-texture.png) | ![Tile Pangolin icon](previews/tile_pangolin-icon.png) |

[Geometry](RP/models/entity/tile_pangolin.geo.json) · [Animation](RP/animations/tile_pangolin.animation.json) · [Emissive texture](RP/textures/entity/tile_pangolin.png) · [Behavior](BP/entities/tile_pangolin.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
