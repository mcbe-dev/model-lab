# Pipe Serpent

A length of steam pipe that learned to crawl. The valve on its head hisses when it rears, and the flanges along its back stay warm for hours.

![Pipe Serpent 3d](previews/pipe_serpent-3d.png)

[Standalone add-on](pipe_serpent.mcaddon) · [Blockbench project](pipe_serpent.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:pipe_serpent ~ ~ ~`. This creature rig has 10 bones and 24 cubes. The entity has 24 health. It plays `hiss` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.9 s

![pipe_serpent full animation reel](previews/pipe_serpent-all.gif)

idle → slither ×2 → hiss → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/pipe_serpent-idle.gif) · 3.6 s · loop | [Slither](previews/pipe_serpent-slither.gif) · 1.2 s · loop |
|:---:|:---:|
| ![pipe_serpent idle](previews/pipe_serpent-idle.gif) | ![pipe_serpent slither](previews/pipe_serpent-slither.gif) |

| [Hiss](previews/pipe_serpent-hiss.gif) · 2.6 s · hold | [Hit](previews/pipe_serpent-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![pipe_serpent hiss](previews/pipe_serpent-hiss.gif) | ![pipe_serpent hit](previews/pipe_serpent-hit.gif) |

[Death](previews/pipe_serpent-death.gif) · 2 s · hold

![pipe_serpent death](previews/pipe_serpent-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Pipe Serpent front](previews/pipe_serpent-front.png) | ![Pipe Serpent back](previews/pipe_serpent-back.png) | ![Pipe Serpent left](previews/pipe_serpent-left.png) |
| Right | Top | Bottom |
| ![Pipe Serpent right](previews/pipe_serpent-right.png) | ![Pipe Serpent top](previews/pipe_serpent-top.png) | ![Pipe Serpent bottom](previews/pipe_serpent-bottom.png) |

## Artwork

| Editor texture | [32 px icon](pipe_serpent.png) |
| --- | --- |
| ![Pipe Serpent texture](previews/pipe_serpent-texture.png) | ![Pipe Serpent icon](previews/pipe_serpent-icon.png) |

[Geometry](RP/models/entity/pipe_serpent.geo.json) · [Animation](RP/animations/pipe_serpent.animation.json) · [Emissive texture](RP/textures/entity/pipe_serpent.png) · [Behavior](BP/entities/pipe_serpent.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
