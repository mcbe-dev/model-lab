# Nib Squid

A floating squid with a gold pen nib for a mantle. It writes the night log in the air with two of its arms.

![Nib Squid 3d](previews/nib_squid-3d.png)

[Standalone add-on](nib_squid.mcaddon) · [Blockbench project](nib_squid.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:nib_squid ~ ~ ~`. This rig has 57 bones and 82 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.9 s

![nib_squid full animation reel](previews/nib_squid-all.gif)

idle → walk ×2 → scribe → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/nib_squid-idle.gif) · 4.8 s · loop | [Walk](previews/nib_squid-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![nib_squid idle](previews/nib_squid-idle.gif) | ![nib_squid walk](previews/nib_squid-walk.gif) |

| [Scribe](previews/nib_squid-scribe.gif) · 3.2 s · hold | [Hit](previews/nib_squid-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![nib_squid scribe](previews/nib_squid-scribe.gif) | ![nib_squid hit](previews/nib_squid-hit.gif) |

[Death](previews/nib_squid-death.gif) · 2.4 s · hold

![nib_squid death](previews/nib_squid-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Nib Squid front](previews/nib_squid-front.png) | ![Nib Squid back](previews/nib_squid-back.png) | ![Nib Squid left](previews/nib_squid-left.png) |
| Right | Top | Bottom |
| ![Nib Squid right](previews/nib_squid-right.png) | ![Nib Squid top](previews/nib_squid-top.png) | ![Nib Squid bottom](previews/nib_squid-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](nib_squid.png) |
| --- | --- |
| ![Nib Squid texture](previews/nib_squid-texture.png) | ![Nib Squid icon](previews/nib_squid-icon.png) |

[Geometry](RP/models/entity/nib_squid.geo.json) · [Animation](RP/animations/nib_squid.animation.json) · [Emissive texture](RP/textures/entity/nib_squid.png) · [Behavior](BP/entities/nib_squid.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
