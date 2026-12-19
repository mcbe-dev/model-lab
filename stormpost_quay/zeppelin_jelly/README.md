# Zeppelin Jelly

A jellyfish filled itself with warm air and joined the night post. Its basket is waterproof, which it mentions often.

![Zeppelin Jelly 3d](previews/zeppelin_jelly-3d.png)

[Standalone add-on](zeppelin_jelly.mcaddon) · [Blockbench project](zeppelin_jelly.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:zeppelin_jelly ~ ~ ~`. This creature rig has 14 bones and 39 cubes. The entity has 14 health. It plays `pulse` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.3 s

![zeppelin_jelly full animation reel](previews/zeppelin_jelly-all.gif)

idle → drift ×2 → pulse → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/zeppelin_jelly-idle.gif) · 3.2 s · loop | [Drift](previews/zeppelin_jelly-drift.gif) · 1.6 s · loop |
|:---:|:---:|
| ![zeppelin_jelly idle](previews/zeppelin_jelly-idle.gif) | ![zeppelin_jelly drift](previews/zeppelin_jelly-drift.gif) |

| [Pulse](previews/zeppelin_jelly-pulse.gif) · 2.4 s · hold | [Hit](previews/zeppelin_jelly-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![zeppelin_jelly pulse](previews/zeppelin_jelly-pulse.gif) | ![zeppelin_jelly hit](previews/zeppelin_jelly-hit.gif) |

[Death](previews/zeppelin_jelly-death.gif) · 2.2 s · hold

![zeppelin_jelly death](previews/zeppelin_jelly-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Zeppelin Jelly front](previews/zeppelin_jelly-front.png) | ![Zeppelin Jelly back](previews/zeppelin_jelly-back.png) | ![Zeppelin Jelly left](previews/zeppelin_jelly-left.png) |
| Right | Top | Bottom |
| ![Zeppelin Jelly right](previews/zeppelin_jelly-right.png) | ![Zeppelin Jelly top](previews/zeppelin_jelly-top.png) | ![Zeppelin Jelly bottom](previews/zeppelin_jelly-bottom.png) |

## Artwork

| Editor texture | [32 px icon](zeppelin_jelly.png) |
| --- | --- |
| ![Zeppelin Jelly texture](previews/zeppelin_jelly-texture.png) | ![Zeppelin Jelly icon](previews/zeppelin_jelly-icon.png) |

[Geometry](RP/models/entity/zeppelin_jelly.geo.json) · [Animation](RP/animations/zeppelin_jelly.animation.json) · [Emissive texture](RP/textures/entity/zeppelin_jelly.png) · [Behavior](BP/entities/zeppelin_jelly.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
