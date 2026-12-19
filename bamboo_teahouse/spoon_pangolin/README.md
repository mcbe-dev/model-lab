# Spoon Pangolin

A pangolin whose scales are porcelain soup spoons. It rolls into a ball when startled, and the spoons rattle like a drawer full of cutlery.

![Spoon Pangolin 3d](previews/spoon_pangolin-3d.png)

[Standalone add-on](spoon_pangolin.mcaddon) · [Blockbench project](spoon_pangolin.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:spoon_pangolin ~ ~ ~`. This creature rig has 15 bones and 21 cubes. The entity has 18 health. It plays `curl` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.2 s

![spoon_pangolin full animation reel](previews/spoon_pangolin-all.gif)

idle → walk ×3 → curl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/spoon_pangolin-idle.gif) · 3.4 s · loop | [Walk](previews/spoon_pangolin-walk.gif) · 0.9 s · loop |
|:---:|:---:|
| ![spoon_pangolin idle](previews/spoon_pangolin-idle.gif) | ![spoon_pangolin walk](previews/spoon_pangolin-walk.gif) |

| [Curl](previews/spoon_pangolin-curl.gif) · 3.4 s · hold | [Hit](previews/spoon_pangolin-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![spoon_pangolin curl](previews/spoon_pangolin-curl.gif) | ![spoon_pangolin hit](previews/spoon_pangolin-hit.gif) |

[Death](previews/spoon_pangolin-death.gif) · 2.4 s · hold

![spoon_pangolin death](previews/spoon_pangolin-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Spoon Pangolin front](previews/spoon_pangolin-front.png) | ![Spoon Pangolin back](previews/spoon_pangolin-back.png) | ![Spoon Pangolin left](previews/spoon_pangolin-left.png) |
| Right | Top | Bottom |
| ![Spoon Pangolin right](previews/spoon_pangolin-right.png) | ![Spoon Pangolin top](previews/spoon_pangolin-top.png) | ![Spoon Pangolin bottom](previews/spoon_pangolin-bottom.png) |

## Artwork

| Editor texture | [32 px icon](spoon_pangolin.png) |
| --- | --- |
| ![Spoon Pangolin texture](previews/spoon_pangolin-texture.png) | ![Spoon Pangolin icon](previews/spoon_pangolin-icon.png) |

[Geometry](RP/models/entity/spoon_pangolin.geo.json) · [Animation](RP/animations/spoon_pangolin.animation.json) · [Emissive texture](RP/textures/entity/spoon_pangolin.png) · [Behavior](BP/entities/spoon_pangolin.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
