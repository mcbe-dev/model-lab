# Sprue Salamander

It sleeps in the sprue channels after a pour and wakes when the metal sets. The bands on its back glow brighter the longer it basks.

![Sprue Salamander 3d](previews/sprue_salamander-3d.png)

[Standalone add-on](sprue_salamander.mcaddon) · [Blockbench project](sprue_salamander.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:sprue_salamander ~ ~ ~`. This creature rig has 10 bones and 32 cubes. The entity has 16 health. It plays `bask` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.2 s

![sprue_salamander full animation reel](previews/sprue_salamander-all.gif)

idle → crawl ×3 → bask → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sprue_salamander-idle.gif) · 3.4 s · loop | [Crawl](previews/sprue_salamander-crawl.gif) · 0.9 s · loop |
|:---:|:---:|
| ![sprue_salamander idle](previews/sprue_salamander-idle.gif) | ![sprue_salamander crawl](previews/sprue_salamander-crawl.gif) |

| [Bask](previews/sprue_salamander-bask.gif) · 2.8 s · hold | [Hit](previews/sprue_salamander-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![sprue_salamander bask](previews/sprue_salamander-bask.gif) | ![sprue_salamander hit](previews/sprue_salamander-hit.gif) |

[Death](previews/sprue_salamander-death.gif) · 2 s · hold

![sprue_salamander death](previews/sprue_salamander-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Sprue Salamander front](previews/sprue_salamander-front.png) | ![Sprue Salamander back](previews/sprue_salamander-back.png) | ![Sprue Salamander left](previews/sprue_salamander-left.png) |
| Right | Top | Bottom |
| ![Sprue Salamander right](previews/sprue_salamander-right.png) | ![Sprue Salamander top](previews/sprue_salamander-top.png) | ![Sprue Salamander bottom](previews/sprue_salamander-bottom.png) |

## Artwork

| Editor texture | [32 px icon](sprue_salamander.png) |
| --- | --- |
| ![Sprue Salamander texture](previews/sprue_salamander-texture.png) | ![Sprue Salamander icon](previews/sprue_salamander-icon.png) |

[Geometry](RP/models/entity/sprue_salamander.geo.json) · [Animation](RP/animations/sprue_salamander.animation.json) · [Emissive texture](RP/textures/entity/sprue_salamander.png) · [Behavior](BP/entities/sprue_salamander.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
