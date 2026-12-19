# Cloud Samoyed

A samoyed flies weather reconnaissance in a leather cap. Pilots trust its reports because it only smiles at good ones.

![Cloud Samoyed 3d](previews/cloud_samoyed-3d.png)

[Standalone add-on](cloud_samoyed.mcaddon) · [Blockbench project](cloud_samoyed.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:cloud_samoyed ~ ~ ~`. This creature rig has 10 bones and 52 cubes. The entity has 22 health. It plays `shake` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 10.7 s

![cloud_samoyed full animation reel](previews/cloud_samoyed-all.gif)

idle → run ×4 → shake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/cloud_samoyed-idle.gif) · 2.8 s · loop | [Run](previews/cloud_samoyed-run.gif) · 0.6 s · loop |
|:---:|:---:|
| ![cloud_samoyed idle](previews/cloud_samoyed-idle.gif) | ![cloud_samoyed run](previews/cloud_samoyed-run.gif) |

| [Shake](previews/cloud_samoyed-shake.gif) · 2.4 s · hold | [Hit](previews/cloud_samoyed-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![cloud_samoyed shake](previews/cloud_samoyed-shake.gif) | ![cloud_samoyed hit](previews/cloud_samoyed-hit.gif) |

[Death](previews/cloud_samoyed-death.gif) · 1.8 s · hold

![cloud_samoyed death](previews/cloud_samoyed-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Cloud Samoyed front](previews/cloud_samoyed-front.png) | ![Cloud Samoyed back](previews/cloud_samoyed-back.png) | ![Cloud Samoyed left](previews/cloud_samoyed-left.png) |
| Right | Top | Bottom |
| ![Cloud Samoyed right](previews/cloud_samoyed-right.png) | ![Cloud Samoyed top](previews/cloud_samoyed-top.png) | ![Cloud Samoyed bottom](previews/cloud_samoyed-bottom.png) |

## Artwork

| Editor texture | [32 px icon](cloud_samoyed.png) |
| --- | --- |
| ![Cloud Samoyed texture](previews/cloud_samoyed-texture.png) | ![Cloud Samoyed icon](previews/cloud_samoyed-icon.png) |

[Geometry](RP/models/entity/cloud_samoyed.geo.json) · [Animation](RP/animations/cloud_samoyed.animation.json) · [Emissive texture](RP/textures/entity/cloud_samoyed.png) · [Behavior](BP/entities/cloud_samoyed.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
