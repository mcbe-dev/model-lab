# Crystal Tuning Fork

A violet metal fork with ivory tips and a star crystal set in its basalt grip. Struck against a Rift Cluster, it rings the note the Eye Reliquary is missing.

![Crystal Tuning Fork three-quarter view](previews/crystal_tuning_fork-3d.png)

**7 wide × 16 high × 4 deep** · 13 cubes · 64×64 texture · [Blockbench project](crystal_tuning_fork.bbmodel) · [Individual add-on](crystal_tuning_fork.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

## Use

A held trinket. It is carried like a tool and does not stack.

The item uses vanilla components only: `minecraft:icon`, `minecraft:display_name`, `minecraft:max_stack_size` (1), `minecraft:hand_equipped`. It is listed in the Equipment tab of the creative inventory. It has no recipe, loot table or script, so get it with a command.

## Hand poses

An attachable replaces the flat sprite in both hands with the modeled prop. The `grip_root` bone sits at the crystal on the basalt grip and binds to the item slot. In third person the prop leans 52° forward from the fist, like a held tool. First person uses its own fixed pose. Both previews apply only the grip rotation, before the player arm transform, and center the prop.

| First person | Third person |
|:---:|:---:|
| ![Crystal Tuning Fork first-person grip](previews/crystal_tuning_fork-hold-first.png) | ![Crystal Tuning Fork third-person grip](previews/crystal_tuning_fork-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Crystal Tuning Fork front](previews/crystal_tuning_fork-front.png) | ![Crystal Tuning Fork back](previews/crystal_tuning_fork-back.png) | ![Crystal Tuning Fork left](previews/crystal_tuning_fork-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Crystal Tuning Fork right](previews/crystal_tuning_fork-right.png) | ![Crystal Tuning Fork top](previews/crystal_tuning_fork-top.png) | ![Crystal Tuning Fork bottom](previews/crystal_tuning_fork-bottom.png) |

## Texture and icon

| Model texture · 64×64 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Crystal Tuning Fork used area of the model texture](previews/crystal_tuning_fork-texture.png) | ![Crystal Tuning Fork enlarged inventory icon](previews/crystal_tuning_fork-icon.png) |

The model texture is painted with the same basalt, violet crystal and ivory styles as the blocks and creatures. The preview enlarges the used corner of the sheet. The 16×16 inventory icon is drawn at native resolution from the same palette with a one-texel outline in a dark tone of its main material and enlarged 16 times.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/give @s modelling:crystal_tuning_fork
```

The held model uses one fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game appearance and behavior remain unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/crystal_tuning_fork.json) → `minecraft:icon` → `modelling_crystal_tuning_fork` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/crystal_tuning_fork.png) |
| Held prop | [Attachable](RP/attachables/crystal_tuning_fork.json) → [Geometry](RP/models/entity/crystal_tuning_fork.geo.json) + [Hand poses](RP/animations/crystal_tuning_fork.animation.json) + [64×64 texture](RP/textures/entity/crystal_tuning_fork.png) |

Source generation is shared across [Void Hollow](../). Preserve manual edits before running the generator.
