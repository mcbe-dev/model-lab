# Slag Snail

A bead of slag crawled under a discarded boiler lid and stayed. It leaves a warm trail that the chick follows.

![Slag Snail 3d](previews/slag_snail-3d.png)

[Standalone add-on](slag_snail.mcaddon) · [Blockbench project](slag_snail.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:slag_snail ~ ~ ~`. This creature rig has 20 bones and 68 cubes. The entity has 18 health. It plays `simmer` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.7 s

![slag_snail full animation reel](previews/slag_snail-all.gif)

idle → crawl ×2 → simmer → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/slag_snail-idle.gif) · 4.8 s · loop | [Crawl](previews/slag_snail-crawl.gif) · 1.6 s · loop |
|:---:|:---:|
| ![slag_snail idle](previews/slag_snail-idle.gif) | ![slag_snail crawl](previews/slag_snail-crawl.gif) |

| [Simmer](previews/slag_snail-simmer.gif) · 3 s · hold | [Hit](previews/slag_snail-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![slag_snail simmer](previews/slag_snail-simmer.gif) | ![slag_snail hit](previews/slag_snail-hit.gif) |

[Death](previews/slag_snail-death.gif) · 2.4 s · hold

![slag_snail death](previews/slag_snail-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Slag Snail front](previews/slag_snail-front.png) | ![Slag Snail back](previews/slag_snail-back.png) | ![Slag Snail left](previews/slag_snail-left.png) |
| Right | Top | Bottom |
| ![Slag Snail right](previews/slag_snail-right.png) | ![Slag Snail top](previews/slag_snail-top.png) | ![Slag Snail bottom](previews/slag_snail-bottom.png) |

## Artwork

| Editor texture | [32 px icon](slag_snail.png) |
| --- | --- |
| ![Slag Snail texture](previews/slag_snail-texture.png) | ![Slag Snail icon](previews/slag_snail-icon.png) |

[Geometry](RP/models/entity/slag_snail.geo.json) · [Animation](RP/animations/slag_snail.animation.json) · [Emissive texture](RP/textures/entity/slag_snail.png) · [Behavior](BP/entities/slag_snail.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
