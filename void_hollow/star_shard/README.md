# Star Shard

A splinter of the fallen star. It hums a single note when two shards touch.

![Star Shard three-quarter view](previews/star_shard-3d.png)

**9 wide × 13 high × 5 deep** · 9 cubes · 64×64 texture · [Blockbench project](star_shard.bbmodel) · [Individual add-on](star_shard.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

## Use

A crafting material. The Rift Skitter hides these under its shelves.

The item uses vanilla components only: `minecraft:icon`, `minecraft:display_name`, `minecraft:max_stack_size` (64). It is listed in the Items tab of the creative inventory. It has no recipe, loot table or script, so get it with a command.

## Hand poses

An attachable replaces the flat sprite in both hands with the modeled prop. The `grip_root` bone sits at the basalt chip under the crystal and binds to the item slot. In third person the prop stays upright in the hand. First person uses its own fixed pose. Both previews apply only the grip rotation, before the player arm transform, and center the prop.

| First person | Third person |
|:---:|:---:|
| ![Star Shard first-person grip](previews/star_shard-hold-first.png) | ![Star Shard third-person grip](previews/star_shard-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Star Shard front](previews/star_shard-front.png) | ![Star Shard back](previews/star_shard-back.png) | ![Star Shard left](previews/star_shard-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Star Shard right](previews/star_shard-right.png) | ![Star Shard top](previews/star_shard-top.png) | ![Star Shard bottom](previews/star_shard-bottom.png) |

## Texture and icon

| Model texture · 64×64 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Star Shard used area of the model texture](previews/star_shard-texture.png) | ![Star Shard enlarged inventory icon](previews/star_shard-icon.png) |

The model texture is painted with the same basalt, violet crystal and ivory styles as the blocks and creatures. The preview enlarges the used corner of the sheet. The 16×16 inventory icon is drawn at native resolution from the same palette with a one-texel outline in a dark tone of its main material and enlarged 16 times.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/give @s modelling:star_shard
```

The held model uses one fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game appearance and behavior remain unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/star_shard.json) → `minecraft:icon` → `modelling_star_shard` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/star_shard.png) |
| Held prop | [Attachable](RP/attachables/star_shard.json) → [Geometry](RP/models/entity/star_shard.geo.json) + [Hand poses](RP/animations/star_shard.animation.json) + [64×64 texture](RP/textures/entity/star_shard.png) |

Source generation is shared across [Void Hollow](../). Preserve manual edits before running the generator.
