# Rift Casket

Someone buried this casket to keep it from looking around. It has blinked at every digger since. Its colors and motifs come from [Void Hollow](../../void_hollow/).

| Shut | Open |
|:---:|:---:|
| ![Rift Casket 3d](previews/rift_casket-3d.png) | ![Rift Casket open](previews/rift_casket-reward.png) |

[Standalone add-on](rift_casket.mcaddon) · [Blockbench project](rift_casket.bbmodel) · [Key project](rift_casket_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | a rift crystal cluster, an eye gem, a pewter chalice and a horned void skull |
| Topper | a tall rift crystal with three shards in orbit |
| Key | Rift Key |
| Rig | 139 boxes, 16 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:rift_casket ~ ~ ~
/give @s modelling:rift_casket_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![rift_casket full animation reel](previews/rift_casket-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/rift_casket-idle.gif) · 3.2 s · loop | [Unlock](previews/rift_casket-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![rift_casket idle](previews/rift_casket-idle.gif) | ![rift_casket unlock](previews/rift_casket-unlock.gif) |

| [Open](previews/rift_casket-open.gif) · 1.6 s · hold | [Opened](previews/rift_casket-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![rift_casket open](previews/rift_casket-open.gif) | ![rift_casket opened](previews/rift_casket-opened.gif) |

| [Close](previews/rift_casket-close.gif) · 1.2 s · hold | [Hit](previews/rift_casket-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![rift_casket close](previews/rift_casket-close.gif) | ![rift_casket hit](previews/rift_casket-hit.gif) |

<!-- clips:end -->

## Rift Key

A slit eye in dark metal. The casket opens for whoever stares back.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Rift Key icon](previews/rift_casket_key-icon.png) | ![Rift Key model](previews/rift_casket_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Rift Key in first person](previews/rift_casket_key-hold-first.png) | ![Rift Key in third person](previews/rift_casket_key-hold-third.png) |

The key opens only the Rift Casket, and each opening uses up one key. It stacks to 16. The model has 16 boxes and measures 8 × 14 × 3 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Rift Key texture](previews/rift_casket_key-texture.png) |

[Item](BP/items/rift_casket_key.json) · [Icon](RP/textures/items/rift_casket_key.png) · [Attachable](RP/attachables/rift_casket_key.json) · [Geometry](RP/models/entity/rift_casket_key.geo.json) · [Texture](RP/textures/entity/rift_casket_key.png) · [Hold pose](RP/animations/items/rift_casket_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Rift Casket front](previews/rift_casket-front.png) | ![Rift Casket back](previews/rift_casket-back.png) | ![Rift Casket left](previews/rift_casket-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Rift Casket right](previews/rift_casket-right.png) | ![Rift Casket top](previews/rift_casket-top.png) | ![Rift Casket bottom](previews/rift_casket-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 96 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Rift Casket texture](previews/rift_casket-texture.png) | ![Rift Casket icon](previews/rift_casket-icon.png) |

[Geometry](RP/models/entity/rift_casket.geo.json) · [Texture](RP/textures/entity/rift_casket.png) · [Clips](RP/animations/rift_casket.animation.json) · [Controller](RP/animation_controllers/rift_casket.json) · [Client entity](RP/entity/rift_casket.entity.json) · [Behavior](BP/entities/rift_casket.json) · [Source module](../chests/rift_casket.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
