# Roaster Cart

A tea roaster on four wheels. It turns fresh leaves in its bamboo drum over a charcoal fire and leaves a smell of toasted oolong wherever it rolls.

![Roaster Cart 3d](previews/roaster_cart-3d.png)

[Standalone add-on](roaster_cart.mcaddon) · [Blockbench project](roaster_cart.bbmodel) · [Bamboo Teahouse](../)

Enable both packs and run `/summon modelling:roaster_cart ~ ~ ~`. This creature rig has 9 bones and 33 cubes. The entity has 34 health. It plays `roast` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.1 s

![roaster_cart full animation reel](previews/roaster_cart-all.gif)

idle → roll ×3 → roast → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/roaster_cart-idle.gif) · 2.4 s · loop | [Roll](previews/roaster_cart-roll.gif) · 0.8 s · loop |
|:---:|:---:|
| ![roaster_cart idle](previews/roaster_cart-idle.gif) | ![roaster_cart roll](previews/roaster_cart-roll.gif) |

| [Roast](previews/roaster_cart-roast.gif) · 3 s · hold | [Hit](previews/roaster_cart-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![roaster_cart roast](previews/roaster_cart-roast.gif) | ![roaster_cart hit](previews/roaster_cart-hit.gif) |

[Death](previews/roaster_cart-death.gif) · 2 s · hold

![roaster_cart death](previews/roaster_cart-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Roaster Cart front](previews/roaster_cart-front.png) | ![Roaster Cart back](previews/roaster_cart-back.png) | ![Roaster Cart left](previews/roaster_cart-left.png) |
| Right | Top | Bottom |
| ![Roaster Cart right](previews/roaster_cart-right.png) | ![Roaster Cart top](previews/roaster_cart-top.png) | ![Roaster Cart bottom](previews/roaster_cart-bottom.png) |

## Artwork

| Editor texture | [32 px icon](roaster_cart.png) |
| --- | --- |
| ![Roaster Cart texture](previews/roaster_cart-texture.png) | ![Roaster Cart icon](previews/roaster_cart-icon.png) |

[Geometry](RP/models/entity/roaster_cart.geo.json) · [Animation](RP/animations/roaster_cart.animation.json) · [Emissive texture](RP/textures/entity/roaster_cart.png) · [Behavior](BP/entities/roaster_cart.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
