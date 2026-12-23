# Gloom Nectar

Glowing nectar that Gloom Moths sip from Duskcap gills, sealed in a round glass flask inside a basalt cage and stoppered with ivory.

![Gloom Nectar three-quarter view](previews/gloom_nectar-3d.png)

**7 wide × 12 high × 7 deep** · 16 cubes · 64×64 texture · [Blockbench project](gloom_nectar.bbmodel) · [Individual add-on](gloom_nectar.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

## Use

Drink. Restores 2 hunger points and can be drunk at any time.

The item uses vanilla components only: `minecraft:icon`, `minecraft:display_name`, `minecraft:max_stack_size` (16), `minecraft:food` (nutrition 2, saturation modifier 0.3, can always be eaten), `minecraft:use_animation` (drink) and `minecraft:use_modifiers` (1.6 seconds). It is listed in the Equipment tab of the creative inventory. It has no recipe, loot table or script, so get it with a command.

## Hand poses

An attachable replaces the flat sprite in both hands with the modeled prop. The `grip_root` bone sits at the middle of the caged flask and binds to the item slot. In third person the prop stays upright in the hand. First person uses its own fixed pose. Both previews apply only the grip rotation, before the player arm transform, and center the prop.

| First person | Third person |
|:---:|:---:|
| ![Gloom Nectar first-person grip](previews/gloom_nectar-hold-first.png) | ![Gloom Nectar third-person grip](previews/gloom_nectar-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Gloom Nectar front](previews/gloom_nectar-front.png) | ![Gloom Nectar back](previews/gloom_nectar-back.png) | ![Gloom Nectar left](previews/gloom_nectar-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Gloom Nectar right](previews/gloom_nectar-right.png) | ![Gloom Nectar top](previews/gloom_nectar-top.png) | ![Gloom Nectar bottom](previews/gloom_nectar-bottom.png) |

## Texture and icon

| Model texture · 64×64 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Gloom Nectar used area of the model texture](previews/gloom_nectar-texture.png) | ![Gloom Nectar enlarged inventory icon](previews/gloom_nectar-icon.png) |

The model texture is painted with the same basalt, violet crystal and ivory styles as the blocks and creatures. The preview enlarges the used corner of the sheet. The 16×16 inventory icon is drawn at native resolution from the same palette with a one-texel outline in a dark tone of its main material and enlarged 16 times.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/give @s modelling:gloom_nectar
```

The held model uses one fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game appearance and behavior remain unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/gloom_nectar.json) → `minecraft:icon` → `modelling_gloom_nectar` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/gloom_nectar.png) |
| Held prop | [Attachable](RP/attachables/gloom_nectar.json) → [Geometry](RP/models/entity/gloom_nectar.geo.json) + [Hand poses](RP/animations/gloom_nectar.animation.json) + [64×64 texture](RP/textures/entity/gloom_nectar.png) |

Source generation is shared across [Void Hollow](../). Preserve manual edits before running the generator.
