# Ledger Mole

A velvet mole in tiny gold spectacles. It digs out lost ledgers and carries the latest one on its back.

![Ledger Mole 3d](previews/ledger_mole-3d.png)

[Standalone add-on](ledger_mole.mcaddon) · [Blockbench project](ledger_mole.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:ledger_mole ~ ~ ~`. This rig has 27 bones and 50 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.1 s

![ledger_mole full animation reel](previews/ledger_mole-all.gif)

idle → walk ×3 → dig → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ledger_mole-idle.gif) · 4.4 s · loop | [Walk](previews/ledger_mole-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![ledger_mole idle](previews/ledger_mole-idle.gif) | ![ledger_mole walk](previews/ledger_mole-walk.gif) |

| [Dig](previews/ledger_mole-dig.gif) · 3.2 s · hold | [Hit](previews/ledger_mole-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ledger_mole dig](previews/ledger_mole-dig.gif) | ![ledger_mole hit](previews/ledger_mole-hit.gif) |

[Death](previews/ledger_mole-death.gif) · 2.2 s · hold

![ledger_mole death](previews/ledger_mole-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ledger Mole front](previews/ledger_mole-front.png) | ![Ledger Mole back](previews/ledger_mole-back.png) | ![Ledger Mole left](previews/ledger_mole-left.png) |
| Right | Top | Bottom |
| ![Ledger Mole right](previews/ledger_mole-right.png) | ![Ledger Mole top](previews/ledger_mole-top.png) | ![Ledger Mole bottom](previews/ledger_mole-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](ledger_mole.png) |
| --- | --- |
| ![Ledger Mole texture](previews/ledger_mole-texture.png) | ![Ledger Mole icon](previews/ledger_mole-icon.png) |

[Geometry](RP/models/entity/ledger_mole.geo.json) · [Animation](RP/animations/ledger_mole.animation.json) · [Emissive texture](RP/textures/entity/ledger_mole.png) · [Behavior](BP/entities/ledger_mole.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
