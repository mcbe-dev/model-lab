# Owlet Feather

A soft basalt-grey flight feather with a violet tip, shed by a Moon Owlet on its high column.

![Owlet Feather three-quarter view](previews/owlet_feather-3d.png)

**8 wide × 16 high × 2 deep** · 13 cubes · 64×64 texture · [Blockbench project](owlet_feather.bbmodel) · [Individual add-on](owlet_feather.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

## Use

A crafting material for fletching and garden charms.

The item uses vanilla components only: `minecraft:icon`, `minecraft:display_name`, `minecraft:max_stack_size` (64). It is listed in the Items tab of the creative inventory. It has no recipe, loot table or script, so get it with a command.

## Hand poses

An attachable replaces the flat sprite in both hands with the modeled prop. The `grip_root` bone sits at the bare quill and binds to the item slot. In third person the prop leans 52° forward from the fist, like a held tool. First person uses its own fixed pose. Both previews apply only the grip rotation, before the player arm transform, and center the prop.

| First person | Third person |
|:---:|:---:|
| ![Owlet Feather first-person grip](previews/owlet_feather-hold-first.png) | ![Owlet Feather third-person grip](previews/owlet_feather-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Owlet Feather front](previews/owlet_feather-front.png) | ![Owlet Feather back](previews/owlet_feather-back.png) | ![Owlet Feather left](previews/owlet_feather-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Owlet Feather right](previews/owlet_feather-right.png) | ![Owlet Feather top](previews/owlet_feather-top.png) | ![Owlet Feather bottom](previews/owlet_feather-bottom.png) |

## Texture and icon

| Model texture · 64×64 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Owlet Feather used area of the model texture](previews/owlet_feather-texture.png) | ![Owlet Feather enlarged inventory icon](previews/owlet_feather-icon.png) |

The model texture is painted with the same basalt, violet crystal and ivory styles as the blocks and creatures. The preview enlarges the used corner of the sheet. The 16×16 inventory icon is drawn at native resolution from the same palette with a one-texel outline in a dark tone of its main material and enlarged 16 times.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/give @s modelling:owlet_feather
```

The held model uses one fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game appearance and behavior remain unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/owlet_feather.json) → `minecraft:icon` → `modelling_owlet_feather` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/owlet_feather.png) |
| Held prop | [Attachable](RP/attachables/owlet_feather.json) → [Geometry](RP/models/entity/owlet_feather.geo.json) + [Hand poses](RP/animations/owlet_feather.animation.json) + [64×64 texture](RP/textures/entity/owlet_feather.png) |

Source generation is shared across [Void Hollow](../). Preserve manual edits before running the generator.
