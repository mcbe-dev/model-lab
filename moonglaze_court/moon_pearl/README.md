# Moon Pearl

The pearl at the heart of a moon lotus. It keeps a little moonlight after the flower closes.

![Moon Pearl three-quarter view](previews/moon_pearl-3d.png)

**8 wide × 12 high × 8 deep** · 8 cubes · [Standalone add-on](moon_pearl.mcaddon) · [Blockbench project](moon_pearl.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/give @s modelling:moon_pearl`. A rare crafting material with an enchanted shimmer. It stacks to 16.

## Hand poses

The attachable binds a single `grip_root` bone to the hand slot and turns it with one fixed `hold` pose per camera perspective. The grip point sits at the model origin. Both previews center the item to show its local turn before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![Moon Pearl first-person grip](previews/moon_pearl-hold-first.png) | ![Moon Pearl third-person grip](previews/moon_pearl-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Moon Pearl front](previews/moon_pearl-front.png) | ![Moon Pearl back](previews/moon_pearl-back.png) | ![Moon Pearl left](previews/moon_pearl-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Moon Pearl right](previews/moon_pearl-right.png) | ![Moon Pearl top](previews/moon_pearl-top.png) | ![Moon Pearl bottom](previews/moon_pearl-bottom.png) |

## Texture and icon

| Model texture | Inventory icon · 16×16 |
|:---:|:---:|
| ![Moon Pearl enlarged texture](previews/moon_pearl-texture.png) | ![Moon Pearl enlarged icon](previews/moon_pearl-icon.png) |

The model is painted with the collection styles in a single Box UV texture. The icon is drawn by hand in the same palette with a 1 px outline and shown enlarged 16 times with no smoothing. The item uses vanilla item components only.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/moon_pearl.json) → `minecraft:icon` → `modelling_moon_pearl` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/moon_pearl.png) |
| Held model | [Attachable](RP/attachables/moon_pearl.json) → [Geometry](RP/models/entity/moon_pearl.geo.json) + [Hand poses](RP/animations/moon_pearl.animation.json) + [Texture](RP/textures/entity/moon_pearl.png) |

The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders. Live Bedrock testing is pending.
