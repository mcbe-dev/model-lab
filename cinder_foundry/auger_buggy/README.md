# Auger Buggy

A boiler on four wheels with a drill on its nose. It bores ore out of the quarry wall and hauls the rubble home in its own exhaust.

![Auger Buggy 3d](previews/auger_buggy-3d.png)

[Standalone add-on](auger_buggy.mcaddon) · [Blockbench project](auger_buggy.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:auger_buggy ~ ~ ~`. This creature rig has 12 bones and 36 cubes. The entity has 34 health. It plays `bore` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.1 s

![auger_buggy full animation reel](previews/auger_buggy-all.gif)

idle → roll ×3 → bore → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/auger_buggy-idle.gif) · 2.4 s · loop | [Roll](previews/auger_buggy-roll.gif) · 0.8 s · loop |
|:---:|:---:|
| ![auger_buggy idle](previews/auger_buggy-idle.gif) | ![auger_buggy roll](previews/auger_buggy-roll.gif) |

| [Bore](previews/auger_buggy-bore.gif) · 3 s · hold | [Hit](previews/auger_buggy-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![auger_buggy bore](previews/auger_buggy-bore.gif) | ![auger_buggy hit](previews/auger_buggy-hit.gif) |

[Death](previews/auger_buggy-death.gif) · 2 s · hold

![auger_buggy death](previews/auger_buggy-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Auger Buggy front](previews/auger_buggy-front.png) | ![Auger Buggy back](previews/auger_buggy-back.png) | ![Auger Buggy left](previews/auger_buggy-left.png) |
| Right | Top | Bottom |
| ![Auger Buggy right](previews/auger_buggy-right.png) | ![Auger Buggy top](previews/auger_buggy-top.png) | ![Auger Buggy bottom](previews/auger_buggy-bottom.png) |

## Artwork

| Editor texture | [32 px icon](auger_buggy.png) |
| --- | --- |
| ![Auger Buggy texture](previews/auger_buggy-texture.png) | ![Auger Buggy icon](previews/auger_buggy-icon.png) |

[Geometry](RP/models/entity/auger_buggy.geo.json) · [Animation](RP/animations/auger_buggy.animation.json) · [Emissive texture](RP/textures/entity/auger_buggy.png) · [Behavior](BP/entities/auger_buggy.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
