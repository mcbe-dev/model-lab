# Ledger Lifter

A flying crane with two shrouded rotors and a crate of ledgers on its winch. It sets the crate down, drops the front and turns out the one volume you asked for.

![Ledger Lifter 3d](previews/ledger_lifter-3d.png)

[Standalone add-on](ledger_lifter.mcaddon) · [Blockbench project](ledger_lifter.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:ledger_lifter ~ ~ ~`. This rig has 20 bones and 158 cubes.

Parts that turn without end keep one running angle in game: **rotor_right** (360, 540, 720°/s), **rotor_left** (360, 540, 720°/s). Every state only sets their speed, which eases to the new value, so no part jumps or winds back when the state changes. The editor clips hold the same turns as keyframes. The death clip winds each part down to a fixed rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.7 s

![ledger_lifter full animation reel](previews/ledger_lifter-all.gif)

idle → walk ×3 → winch → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/ledger_lifter-idle.gif) · 4 s · loop | [Walk](previews/ledger_lifter-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![ledger_lifter idle](previews/ledger_lifter-idle.gif) | ![ledger_lifter walk](previews/ledger_lifter-walk.gif) |

| [Winch](previews/ledger_lifter-winch.gif) · 3 s · hold | [Hit](previews/ledger_lifter-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![ledger_lifter winch](previews/ledger_lifter-winch.gif) | ![ledger_lifter hit](previews/ledger_lifter-hit.gif) |

[Death](previews/ledger_lifter-death.gif) · 2.4 s · hold

![ledger_lifter death](previews/ledger_lifter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Ledger Lifter front](previews/ledger_lifter-front.png) | ![Ledger Lifter back](previews/ledger_lifter-back.png) | ![Ledger Lifter left](previews/ledger_lifter-left.png) |
| Right | Top | Bottom |
| ![Ledger Lifter right](previews/ledger_lifter-right.png) | ![Ledger Lifter top](previews/ledger_lifter-top.png) | ![Ledger Lifter bottom](previews/ledger_lifter-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](ledger_lifter.png) |
| --- | --- |
| ![Ledger Lifter texture](previews/ledger_lifter-texture.png) | ![Ledger Lifter icon](previews/ledger_lifter-icon.png) |

[Geometry](RP/models/entity/ledger_lifter.geo.json) · [Animation](RP/animations/ledger_lifter.animation.json) · [Emissive texture](RP/textures/entity/ledger_lifter.png) · [Behavior](BP/entities/ledger_lifter.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
