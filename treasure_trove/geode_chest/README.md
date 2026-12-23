# Geode Chest

A miner split a boulder and found the lock already inside. The crystals grow a little whenever the lid is up. This is an original Treasure Trove design.

| Shut | Open |
|:---:|:---:|
| ![Geode Chest 3d](previews/geode_chest-3d.png) | ![Geode Chest open](previews/geode_chest-reward.png) |

[Standalone add-on](geode_chest.mcaddon) · [Blockbench project](geode_chest.bbmodel) · [Key project](geode_chest_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | a raw crystal cluster, a cut sapphire, a cut ruby, a gold nugget and a gold bracelet |
| Topper | a brilliant-cut amethyst in a spinning gold ring |
| Key | Geode Key |
| Rig | 170 boxes, 19 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:geode_chest ~ ~ ~
/give @s modelling:geode_chest_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![geode_chest full animation reel](previews/geode_chest-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/geode_chest-idle.gif) · 3.2 s · loop | [Unlock](previews/geode_chest-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![geode_chest idle](previews/geode_chest-idle.gif) | ![geode_chest unlock](previews/geode_chest-unlock.gif) |

| [Open](previews/geode_chest-open.gif) · 1.6 s · hold | [Opened](previews/geode_chest-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![geode_chest open](previews/geode_chest-open.gif) | ![geode_chest opened](previews/geode_chest-opened.gif) |

| [Close](previews/geode_chest-close.gif) · 1.2 s · hold | [Hit](previews/geode_chest-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![geode_chest close](previews/geode_chest-close.gif) | ![geode_chest hit](previews/geode_chest-hit.gif) |

<!-- clips:end -->

## Geode Key

A rough amethyst gripped by four gold prongs.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Geode Key icon](previews/geode_chest_key-icon.png) | ![Geode Key model](previews/geode_chest_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Geode Key in first person](previews/geode_chest_key-hold-first.png) | ![Geode Key in third person](previews/geode_chest_key-hold-third.png) |

The key opens only the Geode Chest, and each opening uses up one key. It stacks to 16. The model has 15 boxes and measures 7 × 15 × 5 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Geode Key texture](previews/geode_chest_key-texture.png) |

[Item](BP/items/geode_chest_key.json) · [Icon](RP/textures/items/geode_chest_key.png) · [Attachable](RP/attachables/geode_chest_key.json) · [Geometry](RP/models/entity/geode_chest_key.geo.json) · [Texture](RP/textures/entity/geode_chest_key.png) · [Hold pose](RP/animations/items/geode_chest_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Geode Chest front](previews/geode_chest-front.png) | ![Geode Chest back](previews/geode_chest-back.png) | ![Geode Chest left](previews/geode_chest-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Geode Chest right](previews/geode_chest-right.png) | ![Geode Chest top](previews/geode_chest-top.png) | ![Geode Chest bottom](previews/geode_chest-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 96 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Geode Chest texture](previews/geode_chest-texture.png) | ![Geode Chest icon](previews/geode_chest-icon.png) |

[Geometry](RP/models/entity/geode_chest.geo.json) · [Texture](RP/textures/entity/geode_chest.png) · [Clips](RP/animations/geode_chest.animation.json) · [Controller](RP/animation_controllers/geode_chest.json) · [Client entity](RP/entity/geode_chest.entity.json) · [Behavior](BP/entities/geode_chest.json) · [Source module](../chests/geode_chest.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
