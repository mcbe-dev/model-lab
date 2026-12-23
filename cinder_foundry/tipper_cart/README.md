# Tipper Cart

A coal tub that ran off its rails and kept going. It rolls to the furnace on its own, tips its load into the hearth and rolls back for more.

![Tipper Cart 3d](previews/tipper_cart-3d.png)

[Standalone add-on](tipper_cart.mcaddon) · [Blockbench project](tipper_cart.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:tipper_cart ~ ~ ~`. This creature rig has 30 bones and 75 cubes. The entity has 34 health. It plays `tip` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 14.3 s

![tipper_cart full animation reel](previews/tipper_cart-all.gif)

idle → roll ×2 → tip → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/tipper_cart-idle.gif) · 4 s · loop | [Roll](previews/tipper_cart-roll.gif) · 1.6 s · loop |
|:---:|:---:|
| ![tipper_cart idle](previews/tipper_cart-idle.gif) | ![tipper_cart roll](previews/tipper_cart-roll.gif) |

| [Tip](previews/tipper_cart-tip.gif) · 3.2 s · hold | [Hit](previews/tipper_cart-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![tipper_cart tip](previews/tipper_cart-tip.gif) | ![tipper_cart hit](previews/tipper_cart-hit.gif) |

[Death](previews/tipper_cart-death.gif) · 2.6 s · hold

![tipper_cart death](previews/tipper_cart-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Tipper Cart front](previews/tipper_cart-front.png) | ![Tipper Cart back](previews/tipper_cart-back.png) | ![Tipper Cart left](previews/tipper_cart-left.png) |
| Right | Top | Bottom |
| ![Tipper Cart right](previews/tipper_cart-right.png) | ![Tipper Cart top](previews/tipper_cart-top.png) | ![Tipper Cart bottom](previews/tipper_cart-bottom.png) |

## Artwork

| Editor texture | [32 px icon](tipper_cart.png) |
| --- | --- |
| ![Tipper Cart texture](previews/tipper_cart-texture.png) | ![Tipper Cart icon](previews/tipper_cart-icon.png) |

[Geometry](RP/models/entity/tipper_cart.geo.json) · [Animation](RP/animations/tipper_cart.animation.json) · [Emissive texture](RP/textures/entity/tipper_cart.png) · [Behavior](BP/entities/tipper_cart.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
