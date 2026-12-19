# Metronome Fox

The fox keeps time for the bell ringers. Its tail swings like a metronome arm with a brass weight.

![Metronome Fox 3d](previews/metronome_fox-3d.png)

[Standalone add-on](metronome_fox.mcaddon) · [Blockbench project](metronome_fox.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:metronome_fox ~ ~ ~`. This rig has 9 bones and 24 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![metronome_fox full animation reel](previews/metronome_fox-all.gif)

idle → walk ×3 → tick → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/metronome_fox-idle.gif) · 3.2 s · loop | [Walk](previews/metronome_fox-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![metronome_fox idle](previews/metronome_fox-idle.gif) | ![metronome_fox walk](previews/metronome_fox-walk.gif) |

| [Tick](previews/metronome_fox-tick.gif) · 2.4 s · hold | [Hit](previews/metronome_fox-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![metronome_fox tick](previews/metronome_fox-tick.gif) | ![metronome_fox hit](previews/metronome_fox-hit.gif) |

[Death](previews/metronome_fox-death.gif) · 2.2 s · hold

![metronome_fox death](previews/metronome_fox-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Metronome Fox front](previews/metronome_fox-front.png) | ![Metronome Fox back](previews/metronome_fox-back.png) | ![Metronome Fox left](previews/metronome_fox-left.png) |
| Right | Top | Bottom |
| ![Metronome Fox right](previews/metronome_fox-right.png) | ![Metronome Fox top](previews/metronome_fox-top.png) | ![Metronome Fox bottom](previews/metronome_fox-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](metronome_fox.png) |
| --- | --- |
| ![Metronome Fox texture](previews/metronome_fox-texture.png) | ![Metronome Fox icon](previews/metronome_fox-icon.png) |

[Geometry](RP/models/entity/metronome_fox.geo.json) · [Animation](RP/animations/metronome_fox.animation.json) · [Emissive texture](RP/textures/entity/metronome_fox.png) · [Behavior](BP/entities/metronome_fox.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
