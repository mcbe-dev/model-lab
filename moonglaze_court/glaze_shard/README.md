# Glaze Shard

A broken piece of court porcelain. The lotus painted on it still shows on the white glaze.

![Glaze Shard three-quarter view](previews/glaze_shard-3d.png)

**10 wide × 12 high × 2 deep** · 5 cubes · [Standalone add-on](glaze_shard.mcaddon) · [Blockbench project](glaze_shard.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/give @s modelling:glaze_shard`. A crafting material and a keepsake from the night the moon fell. It stacks to 64.

## Hand poses

The attachable binds a single `grip_root` bone to the hand slot and turns it with one fixed `hold` pose per camera perspective. The grip point sits at the model origin. Both previews center the item to show its local turn before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![Glaze Shard first-person grip](previews/glaze_shard-hold-first.png) | ![Glaze Shard third-person grip](previews/glaze_shard-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Glaze Shard front](previews/glaze_shard-front.png) | ![Glaze Shard back](previews/glaze_shard-back.png) | ![Glaze Shard left](previews/glaze_shard-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Glaze Shard right](previews/glaze_shard-right.png) | ![Glaze Shard top](previews/glaze_shard-top.png) | ![Glaze Shard bottom](previews/glaze_shard-bottom.png) |

## Texture and icon

| Model texture | Inventory icon · 16×16 |
|:---:|:---:|
| ![Glaze Shard enlarged texture](previews/glaze_shard-texture.png) | ![Glaze Shard enlarged icon](previews/glaze_shard-icon.png) |

The model is painted with the collection styles in a single Box UV texture. The icon is drawn by hand in the same palette with a 1 px outline and shown enlarged 16 times with no smoothing. The item uses vanilla item components only.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/glaze_shard.json) → `minecraft:icon` → `modelling_glaze_shard` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/glaze_shard.png) |
| Held model | [Attachable](RP/attachables/glaze_shard.json) → [Geometry](RP/models/entity/glaze_shard.geo.json) + [Hand poses](RP/animations/glaze_shard.animation.json) + [Texture](RP/textures/entity/glaze_shard.png) |

The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders. Live Bedrock testing is pending.
