# Vesper Arbiter

The arbiter weighs a stolen minute against a sunstone. Its suspended pans stay level as the beam tips.

![Vesper Arbiter 3d](previews/vesper_arbiter-3d.png)

[Standalone add-on](vesper_arbiter.mcaddon) · [Blockbench project](vesper_arbiter.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:vesper_arbiter ~ ~ ~`. This rig has 22 bones and 89 cubes.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.8 s

![vesper_arbiter full animation reel](previews/vesper_arbiter-all.gif)

idle → walk ×2 → weigh → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/vesper_arbiter-idle.gif) · 4.8 s · loop | [Walk](previews/vesper_arbiter-walk.gif) · 1.6 s · loop |
|:---:|:---:|
| ![vesper_arbiter idle](previews/vesper_arbiter-idle.gif) | ![vesper_arbiter walk](previews/vesper_arbiter-walk.gif) |

| [Weigh](previews/vesper_arbiter-weigh.gif) · 3 s · hold | [Hit](previews/vesper_arbiter-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![vesper_arbiter weigh](previews/vesper_arbiter-weigh.gif) | ![vesper_arbiter hit](previews/vesper_arbiter-hit.gif) |

[Death](previews/vesper_arbiter-death.gif) · 2.4 s · hold

![vesper_arbiter death](previews/vesper_arbiter-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Vesper Arbiter front](previews/vesper_arbiter-front.png) | ![Vesper Arbiter back](previews/vesper_arbiter-back.png) | ![Vesper Arbiter left](previews/vesper_arbiter-left.png) |
| Right | Top | Bottom |
| ![Vesper Arbiter right](previews/vesper_arbiter-right.png) | ![Vesper Arbiter top](previews/vesper_arbiter-top.png) | ![Vesper Arbiter bottom](previews/vesper_arbiter-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](vesper_arbiter.png) |
| --- | --- |
| ![Vesper Arbiter texture](previews/vesper_arbiter-texture.png) | ![Vesper Arbiter icon](previews/vesper_arbiter-icon.png) |

[Geometry](RP/models/entity/vesper_arbiter.geo.json) · [Animation](RP/animations/vesper_arbiter.animation.json) · [Emissive texture](RP/textures/entity/vesper_arbiter.png) · [Behavior](BP/entities/vesper_arbiter.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
