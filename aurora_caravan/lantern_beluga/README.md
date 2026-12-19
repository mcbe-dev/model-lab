# Lantern Beluga

A beluga swims through the aurora with a lantern on a rod above its forehead. It sings to the caravan below, and the lantern hums along.

![Lantern Beluga 3d](previews/lantern_beluga-3d.png)

Download the [standalone add-on](lantern_beluga.mcaddon), open the [Blockbench project](lantern_beluga.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:lantern_beluga ~ ~ ~`. This creature rig has 9 bones and 22 cubes. The entity has 28 health. It plays `sing` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.5 s

![lantern_beluga full animation reel](previews/lantern_beluga-all.gif)

idle → swim ×2 → sing → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/lantern_beluga-idle.gif) · 3.6 s · loop | [Swim](previews/lantern_beluga-swim.gif) · 1.8 s · loop |
|:---:|:---:|
| ![lantern_beluga idle](previews/lantern_beluga-idle.gif) | ![lantern_beluga swim](previews/lantern_beluga-swim.gif) |

| [Sing](previews/lantern_beluga-sing.gif) · 3.6 s · hold | [Hit](previews/lantern_beluga-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![lantern_beluga sing](previews/lantern_beluga-sing.gif) | ![lantern_beluga hit](previews/lantern_beluga-hit.gif) |

[Death](previews/lantern_beluga-death.gif) · 2.4 s · hold

![lantern_beluga death](previews/lantern_beluga-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Lantern Beluga front](previews/lantern_beluga-front.png) | ![Lantern Beluga back](previews/lantern_beluga-back.png) | ![Lantern Beluga left](previews/lantern_beluga-left.png) |
| Right | Top | Bottom |
| ![Lantern Beluga right](previews/lantern_beluga-right.png) | ![Lantern Beluga top](previews/lantern_beluga-top.png) | ![Lantern Beluga bottom](previews/lantern_beluga-bottom.png) |

## Artwork

| Editor texture | [32 px icon](lantern_beluga.png) |
| --- | --- |
| ![Lantern Beluga texture](previews/lantern_beluga-texture.png) | ![Lantern Beluga icon](previews/lantern_beluga-icon.png) |

Source files: [Geometry](RP/models/entity/lantern_beluga.geo.json), [Animation](RP/animations/lantern_beluga.animation.json), [Emissive texture](RP/textures/entity/lantern_beluga.png), [Behavior](BP/entities/lantern_beluga.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
