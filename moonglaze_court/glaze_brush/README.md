# Glaze Brush

The brush the court painters use to lay cobalt glaze on fresh porcelain. Its tip is still blue.

![Glaze Brush three-quarter view](previews/glaze_brush-3d.png)

**4 wide × 16 high × 4 deep** · 8 cubes · [Standalone add-on](glaze_brush.mcaddon) · [Blockbench project](glaze_brush.bbmodel) · [Moonglaze Court](../)

Enable both packs and run `/give @s modelling:glaze_brush`. A held tool. It is carried like a sword and does not stack.

## Hand poses

The attachable binds a single `grip_root` bone to the hand slot and turns it with one fixed `hold` pose per camera perspective. The grip point sits at the model origin. Both previews center the item to show its local turn before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![Glaze Brush first-person grip](previews/glaze_brush-hold-first.png) | ![Glaze Brush third-person grip](previews/glaze_brush-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Glaze Brush front](previews/glaze_brush-front.png) | ![Glaze Brush back](previews/glaze_brush-back.png) | ![Glaze Brush left](previews/glaze_brush-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Glaze Brush right](previews/glaze_brush-right.png) | ![Glaze Brush top](previews/glaze_brush-top.png) | ![Glaze Brush bottom](previews/glaze_brush-bottom.png) |

## Texture and icon

| Model texture | Inventory icon · 16×16 |
|:---:|:---:|
| ![Glaze Brush enlarged texture](previews/glaze_brush-texture.png) | ![Glaze Brush enlarged icon](previews/glaze_brush-icon.png) |

The model is painted with the collection styles in a single Box UV texture. The icon is drawn by hand in the same palette with a 1 px outline and shown enlarged 16 times with no smoothing. The item uses vanilla item components only.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/glaze_brush.json) → `minecraft:icon` → `modelling_glaze_brush` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/glaze_brush.png) |
| Held model | [Attachable](RP/attachables/glaze_brush.json) → [Geometry](RP/models/entity/glaze_brush.geo.json) + [Hand poses](RP/animations/glaze_brush.animation.json) + [Texture](RP/textures/entity/glaze_brush.png) |

The [collection tests](../check.mjs) cover the exports, the binding and the previews. The previews are offline renders. Live Bedrock testing is pending.
