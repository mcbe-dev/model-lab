# Dome Walker

A small observatory on four jointed brass legs. It walks to the open skylights, plants its feet and opens the dome to look for the evening star.

![Dome Walker 3d](previews/dome_walker-3d.png)

[Standalone add-on](dome_walker.mcaddon) · [Blockbench project](dome_walker.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:dome_walker ~ ~ ~`. This rig has 22 bones and 147 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 12.1 s

![dome_walker full animation reel](previews/dome_walker-all.gif)

idle → walk ×2 → sight → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/dome_walker-idle.gif) · 3 s · loop | [Walk](previews/dome_walker-walk.gif) · 1.2 s · loop |
|:---:|:---:|
| ![dome_walker idle](previews/dome_walker-idle.gif) | ![dome_walker walk](previews/dome_walker-walk.gif) |

| [Sight](previews/dome_walker-sight.gif) · 3 s · hold | [Hit](previews/dome_walker-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![dome_walker sight](previews/dome_walker-sight.gif) | ![dome_walker hit](previews/dome_walker-hit.gif) |

[Death](previews/dome_walker-death.gif) · 2.4 s · hold

![dome_walker death](previews/dome_walker-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Dome Walker front](previews/dome_walker-front.png) | ![Dome Walker back](previews/dome_walker-back.png) | ![Dome Walker left](previews/dome_walker-left.png) |
| Right | Top | Bottom |
| ![Dome Walker right](previews/dome_walker-right.png) | ![Dome Walker top](previews/dome_walker-top.png) | ![Dome Walker bottom](previews/dome_walker-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](dome_walker.png) |
| --- | --- |
| ![Dome Walker texture](previews/dome_walker-texture.png) | ![Dome Walker icon](previews/dome_walker-icon.png) |

[Geometry](RP/models/entity/dome_walker.geo.json) · [Animation](RP/animations/dome_walker.animation.json) · [Emissive texture](RP/textures/entity/dome_walker.png) · [Behavior](BP/entities/dome_walker.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
