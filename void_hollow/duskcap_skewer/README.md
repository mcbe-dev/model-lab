# Duskcap Skewer

Three Duskcaps of different sizes, roasted on a thin ivory pick with a wrapped grip until the gills stop glowing.

![Duskcap Skewer three-quarter view](previews/duskcap_skewer-3d.png)

**8 wide × 17 high × 7 deep** · 11 cubes · 64×64 texture · [Blockbench project](duskcap_skewer.bbmodel) · [Individual add-on](duskcap_skewer.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

## Use

Food. Restores 6 hunger points (3 shanks).

The item uses vanilla components only: `minecraft:icon`, `minecraft:display_name`, `minecraft:max_stack_size` (16), `minecraft:food` (nutrition 6, saturation modifier 0.6), `minecraft:use_animation` (eat) and `minecraft:use_modifiers` (1.6 seconds). It is listed in the Equipment tab of the creative inventory. It has no recipe, loot table or script, so get it with a command.

## Hand poses

An attachable replaces the flat sprite in both hands with the modeled prop. The `grip_root` bone sits at the wrapped pick below the first cap and binds to the item slot. In third person the prop leans 52° forward from the fist, like a held tool. First person uses its own fixed pose. Both previews apply only the grip rotation, before the player arm transform, and center the prop.

| First person | Third person |
|:---:|:---:|
| ![Duskcap Skewer first-person grip](previews/duskcap_skewer-hold-first.png) | ![Duskcap Skewer third-person grip](previews/duskcap_skewer-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Duskcap Skewer front](previews/duskcap_skewer-front.png) | ![Duskcap Skewer back](previews/duskcap_skewer-back.png) | ![Duskcap Skewer left](previews/duskcap_skewer-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Duskcap Skewer right](previews/duskcap_skewer-right.png) | ![Duskcap Skewer top](previews/duskcap_skewer-top.png) | ![Duskcap Skewer bottom](previews/duskcap_skewer-bottom.png) |

## Texture and icon

| Model texture · 64×64 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Duskcap Skewer used area of the model texture](previews/duskcap_skewer-texture.png) | ![Duskcap Skewer enlarged inventory icon](previews/duskcap_skewer-icon.png) |

The model texture is painted with the same basalt, violet crystal and ivory styles as the blocks and creatures. The preview enlarges the used corner of the sheet. The 16×16 inventory icon is drawn at native resolution from the same palette with a one-texel outline in a dark tone of its main material and enlarged 16 times.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/give @s modelling:duskcap_skewer
```

The held model uses one fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game appearance and behavior remain unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/duskcap_skewer.json) → `minecraft:icon` → `modelling_duskcap_skewer` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/duskcap_skewer.png) |
| Held prop | [Attachable](RP/attachables/duskcap_skewer.json) → [Geometry](RP/models/entity/duskcap_skewer.geo.json) + [Hand poses](RP/animations/duskcap_skewer.animation.json) + [64×64 texture](RP/textures/entity/duskcap_skewer.png) |

Source generation is shared across [Void Hollow](../). Preserve manual edits before running the generator.
