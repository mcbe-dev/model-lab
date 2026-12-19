# Cog Hedgehog

A hedgehog with brass cog teeth for spines. When startled it curls into a gear and rolls away.

![Cog Hedgehog 3d](previews/cog_hedgehog-3d.png)

[Standalone add-on](cog_hedgehog.mcaddon) · [Blockbench project](cog_hedgehog.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:cog_hedgehog ~ ~ ~`. This rig has 7 bones and 32 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.6 s

![cog_hedgehog full animation reel](previews/cog_hedgehog-all.gif)

idle → walk ×5 → curl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/cog_hedgehog-idle.gif) · 3.2 s · loop | [Walk](previews/cog_hedgehog-walk.gif) · 0.5 s · loop |
|:---:|:---:|
| ![cog_hedgehog idle](previews/cog_hedgehog-idle.gif) | ![cog_hedgehog walk](previews/cog_hedgehog-walk.gif) |

| [Curl](previews/cog_hedgehog-curl.gif) · 2.6 s · hold | [Hit](previews/cog_hedgehog-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![cog_hedgehog curl](previews/cog_hedgehog-curl.gif) | ![cog_hedgehog hit](previews/cog_hedgehog-hit.gif) |

[Death](previews/cog_hedgehog-death.gif) · 2 s · hold

![cog_hedgehog death](previews/cog_hedgehog-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Cog Hedgehog front](previews/cog_hedgehog-front.png) | ![Cog Hedgehog back](previews/cog_hedgehog-back.png) | ![Cog Hedgehog left](previews/cog_hedgehog-left.png) |
| Right | Top | Bottom |
| ![Cog Hedgehog right](previews/cog_hedgehog-right.png) | ![Cog Hedgehog top](previews/cog_hedgehog-top.png) | ![Cog Hedgehog bottom](previews/cog_hedgehog-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](cog_hedgehog.png) |
| --- | --- |
| ![Cog Hedgehog texture](previews/cog_hedgehog-texture.png) | ![Cog Hedgehog icon](previews/cog_hedgehog-icon.png) |

[Geometry](RP/models/entity/cog_hedgehog.geo.json) · [Animation](RP/animations/cog_hedgehog.animation.json) · [Emissive texture](RP/textures/entity/cog_hedgehog.png) · [Behavior](BP/entities/cog_hedgehog.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
