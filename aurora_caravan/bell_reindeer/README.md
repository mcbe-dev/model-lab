# Bell Reindeer

A reindeer wears the caravan bells and walks the last mile in front. Its antlers carry the ribbons from every camp it has reached.

![Bell Reindeer 3d](previews/bell_reindeer-3d.png)

Download the [standalone add-on](bell_reindeer.mcaddon), open the [Blockbench project](bell_reindeer.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:bell_reindeer ~ ~ ~`. This creature rig has 9 bones and 44 cubes. The entity has 30 health. It plays `jingle` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.1 s

![bell_reindeer full animation reel](previews/bell_reindeer-all.gif)

idle → walk ×2 → jingle → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/bell_reindeer-idle.gif) · 3.6 s · loop | [Walk](previews/bell_reindeer-walk.gif) · 1.1 s · loop |
|:---:|:---:|
| ![bell_reindeer idle](previews/bell_reindeer-idle.gif) | ![bell_reindeer walk](previews/bell_reindeer-walk.gif) |

| [Jingle](previews/bell_reindeer-jingle.gif) · 2.6 s · hold | [Hit](previews/bell_reindeer-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![bell_reindeer jingle](previews/bell_reindeer-jingle.gif) | ![bell_reindeer hit](previews/bell_reindeer-hit.gif) |

[Death](previews/bell_reindeer-death.gif) · 2.4 s · hold

![bell_reindeer death](previews/bell_reindeer-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Bell Reindeer front](previews/bell_reindeer-front.png) | ![Bell Reindeer back](previews/bell_reindeer-back.png) | ![Bell Reindeer left](previews/bell_reindeer-left.png) |
| Right | Top | Bottom |
| ![Bell Reindeer right](previews/bell_reindeer-right.png) | ![Bell Reindeer top](previews/bell_reindeer-top.png) | ![Bell Reindeer bottom](previews/bell_reindeer-bottom.png) |

## Artwork

| Editor texture | [32 px icon](bell_reindeer.png) |
| --- | --- |
| ![Bell Reindeer texture](previews/bell_reindeer-texture.png) | ![Bell Reindeer icon](previews/bell_reindeer-icon.png) |

Source files: [Geometry](RP/models/entity/bell_reindeer.geo.json), [Animation](RP/animations/bell_reindeer.animation.json), [Emissive texture](RP/textures/entity/bell_reindeer.png), [Behavior](BP/entities/bell_reindeer.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
