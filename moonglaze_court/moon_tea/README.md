# Moon Tea

Pale tea brewed with water from the pool. It glows faintly in a blue-and-white cup.

![Moon Tea three-quarter view](previews/moon_tea-3d.png)

**12 wide × 12 high × 10 deep** · 15 cubes · [Standalone add-on](moon_tea.mcaddon) · [Blockbench project](moon_tea.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/give @s modelling:moon_tea`. Drink. It restores 2 hunger and can be drunk at any time. It stacks to 16.

## Hand poses

The attachable binds a single `grip_root` bone to the hand slot and turns it with one fixed `hold` pose per camera perspective. The grip point sits at the model origin. Both previews center the item to show its local turn before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![Moon Tea first-person grip](previews/moon_tea-hold-first.png) | ![Moon Tea third-person grip](previews/moon_tea-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Moon Tea front](previews/moon_tea-front.png) | ![Moon Tea back](previews/moon_tea-back.png) | ![Moon Tea left](previews/moon_tea-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Moon Tea right](previews/moon_tea-right.png) | ![Moon Tea top](previews/moon_tea-top.png) | ![Moon Tea bottom](previews/moon_tea-bottom.png) |

## Texture and icon

| Model texture | Inventory icon · 16×16 |
|:---:|:---:|
| ![Moon Tea enlarged texture](previews/moon_tea-texture.png) | ![Moon Tea enlarged icon](previews/moon_tea-icon.png) |

The model is painted with the collection styles in a single Box UV texture. The icon is drawn by hand in the same palette with a 1 px outline and shown enlarged 16 times with no smoothing. Consuming it uses the vanilla `minecraft:food`, `minecraft:use_animation` and `minecraft:use_modifiers` components.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/moon_tea.json) → `minecraft:icon` → `modelling_moon_tea` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/moon_tea.png) |
| Held model | [Attachable](RP/attachables/moon_tea.json) → [Geometry](RP/models/entity/moon_tea.geo.json) + [Hand poses](RP/animations/moon_tea.animation.json) + [Texture](RP/textures/entity/moon_tea.png) |

The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders. Live Bedrock testing is pending.
