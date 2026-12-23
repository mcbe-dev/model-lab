# Archive Scribe

A stooped scribe reads the recovered minute through half-moon spectacles and enters it in the ledger with a long quill. The left hand carries the ledger and the right hand holds the quill, so the nib meets the page in every stroke. A leaf turns halfway through the inscribe gesture.

![Archive Scribe 3d](previews/archive_scribe-3d.png)

[Standalone add-on](archive_scribe.mcaddon) · [Blockbench project](archive_scribe.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:archive_scribe ~ ~ ~`. This rig has 29 bones and 61 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 15.2 s

![archive_scribe full animation reel](previews/archive_scribe-all.gif)

idle → walk ×2 → inscribe → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/archive_scribe-idle.gif) · 4.8 s · loop | [Walk](previews/archive_scribe-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![archive_scribe idle](previews/archive_scribe-idle.gif) | ![archive_scribe walk](previews/archive_scribe-walk.gif) |

| [Inscribe](previews/archive_scribe-inscribe.gif) · 3.4 s · hold | [Hit](previews/archive_scribe-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![archive_scribe inscribe](previews/archive_scribe-inscribe.gif) | ![archive_scribe hit](previews/archive_scribe-hit.gif) |

[Death](previews/archive_scribe-death.gif) · 2.4 s · hold

![archive_scribe death](previews/archive_scribe-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Archive Scribe front](previews/archive_scribe-front.png) | ![Archive Scribe back](previews/archive_scribe-back.png) | ![Archive Scribe left](previews/archive_scribe-left.png) |
| Right | Top | Bottom |
| ![Archive Scribe right](previews/archive_scribe-right.png) | ![Archive Scribe top](previews/archive_scribe-top.png) | ![Archive Scribe bottom](previews/archive_scribe-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](archive_scribe.png) |
| --- | --- |
| ![Archive Scribe texture](previews/archive_scribe-texture.png) | ![Archive Scribe icon](previews/archive_scribe-icon.png) |

[Geometry](RP/models/entity/archive_scribe.geo.json) · [Animation](RP/animations/archive_scribe.animation.json) · [Emissive texture](RP/textures/entity/archive_scribe.png) · [Behavior](BP/entities/archive_scribe.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
