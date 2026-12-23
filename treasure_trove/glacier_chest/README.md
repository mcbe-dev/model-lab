# Glacier Chest

An expedition trunk that slid off its sled and froze to the glacier. The northern lights still burn in its lock. Its colors and motifs come from [Aurora Caravan](../../aurora_caravan/).

| Shut | Open |
|:---:|:---:|
| ![Glacier Chest 3d](previews/glacier_chest-3d.png) | ![Glacier Chest open](previews/glacier_chest-reward.png) |

[Standalone add-on](glacier_chest.mcaddon) · [Blockbench project](glacier_chest.bbmodel) · [Key project](glacier_chest_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | a clear ice crystal, a brass lantern, a rolled blanket, an arctic char and gold coins |
| Topper | a six-armed snowflake with an aurora core |
| Key | Glacier Key |
| Rig | 157 boxes, 20 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:glacier_chest ~ ~ ~
/give @s modelling:glacier_chest_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![glacier_chest full animation reel](previews/glacier_chest-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/glacier_chest-idle.gif) · 3.2 s · loop | [Unlock](previews/glacier_chest-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![glacier_chest idle](previews/glacier_chest-idle.gif) | ![glacier_chest unlock](previews/glacier_chest-unlock.gif) |

| [Open](previews/glacier_chest-open.gif) · 1.6 s · hold | [Opened](previews/glacier_chest-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![glacier_chest open](previews/glacier_chest-open.gif) | ![glacier_chest opened](previews/glacier_chest-opened.gif) |

| [Close](previews/glacier_chest-close.gif) · 1.2 s · hold | [Hit](previews/glacier_chest-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![glacier_chest close](previews/glacier_chest-close.gif) | ![glacier_chest hit](previews/glacier_chest-hit.gif) |

<!-- clips:end -->

## Glacier Key

A frosted steel ice pick with a snowflake bow and a green core.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Glacier Key icon](previews/glacier_chest_key-icon.png) | ![Glacier Key model](previews/glacier_chest_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Glacier Key in first person](previews/glacier_chest_key-hold-first.png) | ![Glacier Key in third person](previews/glacier_chest_key-hold-third.png) |

The key opens only the Glacier Chest, and each opening uses up one key. It stacks to 16. The model has 20 boxes and measures 8 × 15 × 3 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Glacier Key texture](previews/glacier_chest_key-texture.png) |

[Item](BP/items/glacier_chest_key.json) · [Icon](RP/textures/items/glacier_chest_key.png) · [Attachable](RP/attachables/glacier_chest_key.json) · [Geometry](RP/models/entity/glacier_chest_key.geo.json) · [Texture](RP/textures/entity/glacier_chest_key.png) · [Hold pose](RP/animations/items/glacier_chest_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Glacier Chest front](previews/glacier_chest-front.png) | ![Glacier Chest back](previews/glacier_chest-back.png) | ![Glacier Chest left](previews/glacier_chest-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Glacier Chest right](previews/glacier_chest-right.png) | ![Glacier Chest top](previews/glacier_chest-top.png) | ![Glacier Chest bottom](previews/glacier_chest-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 96 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Glacier Chest texture](previews/glacier_chest-texture.png) | ![Glacier Chest icon](previews/glacier_chest-icon.png) |

[Geometry](RP/models/entity/glacier_chest.geo.json) · [Texture](RP/textures/entity/glacier_chest.png) · [Clips](RP/animations/glacier_chest.animation.json) · [Controller](RP/animation_controllers/glacier_chest.json) · [Client entity](RP/entity/glacier_chest.entity.json) · [Behavior](BP/entities/glacier_chest.json) · [Source module](../chests/glacier_chest.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
