# Solstice Hart

This stag carries the two branches of the solar calendar. Its antlers dip to trace the shortest day.

![Solstice Hart 3d](previews/solstice_hart-3d.png)

[Standalone add-on](solstice_hart.mcaddon) · [Blockbench project](solstice_hart.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:solstice_hart ~ ~ ~`. This rig has 20 bones and 49 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.75 s

![solstice_hart full animation reel](previews/solstice_hart-all.gif)

idle → walk ×3 → bow → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/solstice_hart-idle.gif) · 4.8 s · loop | [Walk](previews/solstice_hart-walk.gif) · 0.85 s · loop |
|:---:|:---:|
| ![solstice_hart idle](previews/solstice_hart-idle.gif) | ![solstice_hart walk](previews/solstice_hart-walk.gif) |

| [Bow](previews/solstice_hart-bow.gif) · 2.6 s · hold | [Hit](previews/solstice_hart-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![solstice_hart bow](previews/solstice_hart-bow.gif) | ![solstice_hart hit](previews/solstice_hart-hit.gif) |

[Death](previews/solstice_hart-death.gif) · 2.4 s · hold

![solstice_hart death](previews/solstice_hart-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Solstice Hart front](previews/solstice_hart-front.png) | ![Solstice Hart back](previews/solstice_hart-back.png) | ![Solstice Hart left](previews/solstice_hart-left.png) |
| Right | Top | Bottom |
| ![Solstice Hart right](previews/solstice_hart-right.png) | ![Solstice Hart top](previews/solstice_hart-top.png) | ![Solstice Hart bottom](previews/solstice_hart-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](solstice_hart.png) |
| --- | --- |
| ![Solstice Hart texture](previews/solstice_hart-texture.png) | ![Solstice Hart icon](previews/solstice_hart-icon.png) |

[Geometry](RP/models/entity/solstice_hart.geo.json) · [Animation](RP/animations/solstice_hart.animation.json) · [Emissive texture](RP/textures/entity/solstice_hart.png) · [Behavior](BP/entities/solstice_hart.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
