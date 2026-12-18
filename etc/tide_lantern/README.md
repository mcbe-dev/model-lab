# Tide Lantern

A brass frame and a dark teal cap surround a bright mint lens. Hold the lantern as an item or summon it as a display entity. It does not place a block or light up its surroundings.

![Three-quarter view of Tide Lantern](previews/tide-3d.png)

**8 wide × 15 high × 8 deep** · 11 cubes · [Blockbench source](tide.bbmodel) · [Behavior pack](BP/) · [Resource pack](RP/)

## Hand poses

The display entity is stationary. The attachable uses one fixed `hold` pose per perspective. Both previews center the lantern to show its local rotation before the player arm transform.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/tide-hold-first.png) | ![Third-person grip](previews/tide-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/tide-front.png) | ![Back](previews/tide-back.png) | ![Left](previews/tide-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/tide-right.png) | ![Top](previews/tide-top.png) | ![Bottom](previews/tide-bottom.png) |

## Texture and icon

| Model texture · 64×64 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged area used by the UV layout](previews/tide-uv.png) | ![Enlarged icon](previews/tide-icon.png) |

## Try it in a world

Enable both packs and commands in a test world. The first command gives you the item. The second summons the display entity.

```mcfunction
/give @s modelling:tide
/summon modelling:tide_display ~ ~ ~2
```

The held model uses a fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game behavior remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/tide.json) → `minecraft:icon` → `modelling_tide` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/tide.png) |
| Held lantern | [Attachable](RP/attachables/tide.json) → [Held geometry](RP/models/entity/tide_held.geo.json) + [Hand poses](RP/animations/tide.animation.json) + [64×64 texture](RP/textures/entity/tide.png) |
| Display entity | [Server entity](BP/entities/tide.json) ↔ [Client entity](RP/entity/tide.entity.json) → [Base geometry](RP/models/entity/tide.geo.json) + the same texture |

From this directory, run `node check.mjs` with Node.js 22 or later to check pack references and UVs. Install the shared PNG decoder with `npm ci --prefix ../github_octocat` and run `node preview.mjs` to regenerate the previews.

[Modeling guide](../../README.md) · [UV layout and palette](../../TEXTURES.md)

[Standalone packs](../) · [All themes](../../README.md)
