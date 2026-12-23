# Astrolabe Cat

A pale vault cat that hangs a brass astrolabe from the tip of its tail. It bats the ring to set the stars turning.

![Astrolabe Cat 3d](previews/astrolabe_cat-3d.png)

[Standalone add-on](astrolabe_cat.mcaddon) · [Blockbench project](astrolabe_cat.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:astrolabe_cat ~ ~ ~`. This rig has 36 bones and 58 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14 s

![astrolabe_cat full animation reel](previews/astrolabe_cat-all.gif)

idle → walk ×4 → bat → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/astrolabe_cat-idle.gif) · 4.5 s · loop | [Walk](previews/astrolabe_cat-walk.gif) · 0.65 s · loop |
|:---:|:---:|
| ![astrolabe_cat idle](previews/astrolabe_cat-idle.gif) | ![astrolabe_cat walk](previews/astrolabe_cat-walk.gif) |

| [Bat](previews/astrolabe_cat-bat.gif) · 3.2 s · hold | [Hit](previews/astrolabe_cat-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![astrolabe_cat bat](previews/astrolabe_cat-bat.gif) | ![astrolabe_cat hit](previews/astrolabe_cat-hit.gif) |

[Death](previews/astrolabe_cat-death.gif) · 2.4 s · hold

![astrolabe_cat death](previews/astrolabe_cat-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Astrolabe Cat front](previews/astrolabe_cat-front.png) | ![Astrolabe Cat back](previews/astrolabe_cat-back.png) | ![Astrolabe Cat left](previews/astrolabe_cat-left.png) |
| Right | Top | Bottom |
| ![Astrolabe Cat right](previews/astrolabe_cat-right.png) | ![Astrolabe Cat top](previews/astrolabe_cat-top.png) | ![Astrolabe Cat bottom](previews/astrolabe_cat-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](astrolabe_cat.png) |
| --- | --- |
| ![Astrolabe Cat texture](previews/astrolabe_cat-texture.png) | ![Astrolabe Cat icon](previews/astrolabe_cat-icon.png) |

[Geometry](RP/models/entity/astrolabe_cat.geo.json) · [Animation](RP/animations/astrolabe_cat.animation.json) · [Emissive texture](RP/textures/entity/astrolabe_cat.png) · [Behavior](BP/entities/astrolabe_cat.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
