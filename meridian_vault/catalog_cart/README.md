# Catalog Cart

A card catalog on four sprung wheels with a jointed reading lamp for a head. It reads each returned card, files it and rolls to whoever needs the next one.

![Catalog Cart 3d](previews/catalog_cart-3d.png)

[Standalone add-on](catalog_cart.mcaddon) · [Blockbench project](catalog_cart.bbmodel) · [Meridian Vault](../)

Enable both packs and run `/summon modelling:catalog_cart ~ ~ ~`. This rig has 26 bones and 172 cubes.

Parts that turn without end keep one running angle in game: **wheels** (rolls with the ground speed). Every state only sets their speed, which eases to the new value, so no part jumps or winds back when the state changes. The editor clips hold the same turns as keyframes. The death clip winds each part down to a fixed rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 13.1 s

![catalog_cart full animation reel](previews/catalog_cart-all.gif)

idle → walk ×3 → file → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/catalog_cart-idle.gif) · 4 s · loop | [Walk](previews/catalog_cart-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![catalog_cart idle](previews/catalog_cart-idle.gif) | ![catalog_cart walk](previews/catalog_cart-walk.gif) |

| [File](previews/catalog_cart-file.gif) · 2.8 s · hold | [Hit](previews/catalog_cart-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![catalog_cart file](previews/catalog_cart-file.gif) | ![catalog_cart hit](previews/catalog_cart-hit.gif) |

[Death](previews/catalog_cart-death.gif) · 2 s · hold

![catalog_cart death](previews/catalog_cart-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Catalog Cart front](previews/catalog_cart-front.png) | ![Catalog Cart back](previews/catalog_cart-back.png) | ![Catalog Cart left](previews/catalog_cart-left.png) |
| Right | Top | Bottom |
| ![Catalog Cart right](previews/catalog_cart-right.png) | ![Catalog Cart top](previews/catalog_cart-top.png) | ![Catalog Cart bottom](previews/catalog_cart-bottom.png) |

## Artwork

| Editor texture | [32 px portrait](catalog_cart.png) |
| --- | --- |
| ![Catalog Cart texture](previews/catalog_cart-texture.png) | ![Catalog Cart icon](previews/catalog_cart-icon.png) |

[Geometry](RP/models/entity/catalog_cart.geo.json) · [Animation](RP/animations/catalog_cart.animation.json) · [Emissive texture](RP/textures/entity/catalog_cart.png) · [Behavior](BP/entities/catalog_cart.json)

The portrait is a separate gallery asset. The game uses a two-color spawn egg. Offline pack and preview checks are covered by the [collection tests](../check.mjs). Live Bedrock testing is pending.
