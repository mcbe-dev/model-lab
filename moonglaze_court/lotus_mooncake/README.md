# Lotus Mooncake

A golden pastry stamped with the court lotus and filled with sweet lotus seed paste.

![Lotus Mooncake three-quarter view](previews/lotus_mooncake-3d.png)

**12 wide × 5 high × 12 deep** · 13 cubes · [Standalone add-on](lotus_mooncake.mcaddon) · [Blockbench project](lotus_mooncake.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/give @s modelling:lotus_mooncake`. Food. Eating one restores 6 hunger and good saturation. It stacks to 64.

## Hand poses

The attachable binds a single `grip_root` bone to the hand slot and turns it with one fixed `hold` pose per camera perspective. The grip point sits at the model origin. Both previews center the item to show its local turn before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![Lotus Mooncake first-person grip](previews/lotus_mooncake-hold-first.png) | ![Lotus Mooncake third-person grip](previews/lotus_mooncake-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Lotus Mooncake front](previews/lotus_mooncake-front.png) | ![Lotus Mooncake back](previews/lotus_mooncake-back.png) | ![Lotus Mooncake left](previews/lotus_mooncake-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Lotus Mooncake right](previews/lotus_mooncake-right.png) | ![Lotus Mooncake top](previews/lotus_mooncake-top.png) | ![Lotus Mooncake bottom](previews/lotus_mooncake-bottom.png) |

## Texture and icon

| Model texture | Inventory icon · 16×16 |
|:---:|:---:|
| ![Lotus Mooncake enlarged texture](previews/lotus_mooncake-texture.png) | ![Lotus Mooncake enlarged icon](previews/lotus_mooncake-icon.png) |

The model is painted with the collection styles in a single Box UV texture. The icon is drawn by hand in the same palette with a 1 px outline and shown enlarged 16 times with no smoothing. Consuming it uses the vanilla `minecraft:food`, `minecraft:use_animation` and `minecraft:use_modifiers` components.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/lotus_mooncake.json) → `minecraft:icon` → `modelling_lotus_mooncake` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/lotus_mooncake.png) |
| Held model | [Attachable](RP/attachables/lotus_mooncake.json) → [Geometry](RP/models/entity/lotus_mooncake.geo.json) + [Hand poses](RP/animations/lotus_mooncake.animation.json) + [Texture](RP/textures/entity/lotus_mooncake.png) |

The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders. Live Bedrock testing is pending.
