# Pocket Astrolabe

A brass astrolabe on a suspension ring. Hold it up to find true north and the hour of the vault. The model is a brass astrolabe with a navy tympan, an open rete with a jade star pointer, an alidade on the back and a suspension ring.

![Three-quarter view of Pocket Astrolabe](previews/pocket_astrolabe-3d.png)

**11 wide × 14 high × 4 deep** · 18 cubes · [Blockbench source](pocket_astrolabe.bbmodel) · [Standalone add-on](pocket_astrolabe.mcaddon) · [Meridian Vault](../)

Held trinket that hangs from the hand and does not stack. The item sits in the equipment tab of the creative inventory.

## Hand poses

The attachable binds the model to the hand and uses one fixed `hold` pose per perspective. It is hung from its suspension ring below the fist, face forward. Both previews center the model to show its rotation about the grip before the player arm transform. The orange ring marks the grip point, where the fist closes.

| First person | Third person |
|:---:|:---:|
| ![First-person grip](previews/pocket_astrolabe-hold-first.png) | ![Third-person grip](previews/pocket_astrolabe-hold-third.png) |

## Six views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Front](previews/pocket_astrolabe-front.png) | ![Back](previews/pocket_astrolabe-back.png) | ![Left](previews/pocket_astrolabe-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Right](previews/pocket_astrolabe-right.png) | ![Top](previews/pocket_astrolabe-top.png) | ![Bottom](previews/pocket_astrolabe-bottom.png) |

## Texture and icon

| Model texture · 64×16 | Inventory icon · 16×16 |
|:---:|:---:|
| ![Enlarged model texture](previews/pocket_astrolabe-texture.png) | ![Enlarged icon](previews/pocket_astrolabe-icon.png) |

## Try it in a world

Enable both packs and commands in a test world, then give yourself the item.

```mcfunction
/give @s modelling:pocket_astrolabe
```

The held model uses a fixed pose for each camera perspective. The previews are offline renders of the model and PNG. In-game behavior remains unverified.

## Asset references

| View | Files |
| --- | --- |
| Inventory | [Item](BP/items/pocket_astrolabe.json) → `minecraft:icon` → `modelling_pocket_astrolabe` in the [item atlas](RP/textures/item_texture.json) → [16×16 icon](RP/textures/items/pocket_astrolabe.png) |
| Held model | [Attachable](RP/attachables/pocket_astrolabe.json) → [Geometry](RP/models/entity/pocket_astrolabe.geo.json) + [Hand poses](RP/animations/pocket_astrolabe.animation.json) + [64×16 texture](RP/textures/entity/pocket_astrolabe.png) |

The [collection tests](../check.mjs) check the pack references, the grip binding, UVs and previews. Live Bedrock testing is pending.
