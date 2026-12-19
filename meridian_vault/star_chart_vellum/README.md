# Star Chart Vellum

A sheet of vellum pricked with the positions of the summer stars. Scribes copy it into new ledgers. The model is a hanging vellum chart between two rollers with brass finials, tied with a red ribbon and wax seal.

![Three-quarter view of Star Chart Vellum](previews/star_chart_vellum-3d.png)

**14 wide × 13 high × 3 deep** · 11 cubes · [Blockbench source](star_chart_vellum.bbmodel) · [Standalone add-on](star_chart_vellum.mcaddon) · [Meridian Vault](../)

Crafting material, stacks to 64. The item sits in the items tab of the creative inventory.

## Hand poses

The attachable binds the model to the hand and uses one fixed `hold` pose per perspective. It is held by the top roller, so the chart hangs below the hand. Both previews center the model to show its rotation about the grip before the player arm transform. The orange ring marks the grip point, where the fist closes.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/star_chart_vellum-hold-first.png) | ![Third-person grip](previews/star_chart_vellum-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/star_chart_vellum-front.png) | ![Back](previews/star_chart_vellum-back.png) | ![Left](previews/star_chart_vellum-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/star_chart_vellum-right.png) | ![Top](previews/star_chart_vellum-top.png) | ![Bottom](previews/star_chart_vellum-bottom.png) |

## Texture and icon

| Model texture · 64×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/star_chart_vellum-texture.png) | ![Enlarged icon](previews/star_chart_vellum-icon.png) |

## Try it in a world

Enable both packs and commands in a test world, then give yourself the item.

```mcfunction
/give @s modelling:star_chart_vellum
```

The held model uses a fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game behavior remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/star_chart_vellum.json) → `minecraft:icon` → `modelling_star_chart_vellum` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/star_chart_vellum.png) |
| Held model | [Attachable](RP/attachables/star_chart_vellum.json) → [Geometry](RP/models/entity/star_chart_vellum.geo.json) + [Hand poses](RP/animations/star_chart_vellum.animation.json) + [64×16 texture](RP/textures/entity/star_chart_vellum.png) |

The [collection tests](../check.mjs) check the pack references, the grip binding, UVs and previews. Live Bedrock testing is pending.
