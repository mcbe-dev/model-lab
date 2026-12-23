# Astral Reliquary

A pocket observatory that keeps its own sky. The hands meet on the meridian once, and only for the right key. Its colors and motifs come from [Meridian Vault](../../meridian_vault/).

| Shut | Open |
|:---:|:---:|
| ![Astral Reliquary 3d](previews/astral_reliquary-3d.png) | ![Astral Reliquary open](previews/astral_reliquary-reward.png) |

[Standalone add-on](astral_reliquary.mcaddon) · [Blockbench project](astral_reliquary.bbmodel) · [Key project](astral_reliquary_key.bbmodel) · [Treasure Trove](../README.md)

| Part | Content |
| --- | --- |
| Loot | an hourglass, a star map, a gold star, a crescent moon and star coins |
| Topper | an armillary sphere: a blue planet, two gold rings and one small moon |
| Key | Astral Key |
| Rig | 117 boxes, 18 bones |
| Collision box | 1 × 1 blocks |

## In the world

Import the add-on, enable the behavior pack and the resource pack together, and turn on cheats for the commands. The packs target Bedrock 1.21.90 or later. Install either the collection or the standalone copies, because both use the same identifiers.

```text
/summon modelling:astral_reliquary ~ ~ ~
/give @s modelling:astral_reliquary_key
```

Hold the matching key and use it on the shut chest. The chest takes one key, sets the synced property `modelling:open` and starts an eight-second timer. The key flies into the lock, turns a quarter and clicks. The lid swings back, the topper clears the way and the loot rises out of the hoard. The key stays in the lock until the timer clears the property. Then the loot drops, the key leaves and the lid slams shut with one small rebound. Other items do nothing, and an open chest takes no second key. A hit rattles the chest while it is shut.

The chest stays where it is placed and does not despawn. The chests drop no items. Add a loot table or a script to the `modelling:open` event to hand out a real reward.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 12.35 s

![astral_reliquary full animation reel](previews/astral_reliquary-all.gif)

idle → unlock → open → opened → close → hit

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/astral_reliquary-idle.gif) · 3.2 s · loop | [Unlock](previews/astral_reliquary-unlock.gif) · 1.6 s · hold |
|:---:|:---:|
| ![astral_reliquary idle](previews/astral_reliquary-idle.gif) | ![astral_reliquary unlock](previews/astral_reliquary-unlock.gif) |

| [Open](previews/astral_reliquary-open.gif) · 1.6 s · hold | [Opened](previews/astral_reliquary-opened.gif) · 3.2 s · loop |
|:---:|:---:|
| ![astral_reliquary open](previews/astral_reliquary-open.gif) | ![astral_reliquary opened](previews/astral_reliquary-opened.gif) |

| [Close](previews/astral_reliquary-close.gif) · 1.2 s · hold | [Hit](previews/astral_reliquary-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![astral_reliquary close](previews/astral_reliquary-close.gif) | ![astral_reliquary hit](previews/astral_reliquary-hit.gif) |

<!-- clips:end -->

## Astral Key

A crescent that cradles a star with a piece of blue sky in it.

| Inventory icon · 16 × 16 | Model |
|:---:|:---:|
| ![Astral Key icon](previews/astral_reliquary_key-icon.png) | ![Astral Key model](previews/astral_reliquary_key-3d.png) |

| First person | Third person |
|:---:|:---:|
| ![Astral Key in first person](previews/astral_reliquary_key-hold-first.png) | ![Astral Key in third person](previews/astral_reliquary_key-hold-third.png) |

The key opens only the Astral Reliquary, and each opening uses up one key. It stacks to 16. The model has 17 boxes and measures 9 × 17 × 3 units. An attachable binds its `grip_root` bone to the hand and plays one `hold` pose with a branch for each camera. The previews show that pose against a stand-in forearm, before the game adds its own arm transform. The key in the lock is a copy of the same model.

| Key texture · 64 × 16 |
|:---:|
| ![Astral Key texture](previews/astral_reliquary_key-texture.png) |

[Item](BP/items/astral_reliquary_key.json) · [Icon](RP/textures/items/astral_reliquary_key.png) · [Attachable](RP/attachables/astral_reliquary_key.json) · [Geometry](RP/models/entity/astral_reliquary_key.geo.json) · [Texture](RP/textures/entity/astral_reliquary_key.png) · [Hold pose](RP/animations/items/astral_reliquary_key.animation.json)

## Orthographic views

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Astral Reliquary front](previews/astral_reliquary-front.png) | ![Astral Reliquary back](previews/astral_reliquary-back.png) | ![Astral Reliquary left](previews/astral_reliquary-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Astral Reliquary right](previews/astral_reliquary-right.png) | ![Astral Reliquary top](previews/astral_reliquary-top.png) | ![Astral Reliquary bottom](previews/astral_reliquary-bottom.png) |

## Texture and icon

| Box UV texture · 128 × 112 | Gallery icon · 32 × 32 |
|:---:|:---:|
| ![Astral Reliquary texture](previews/astral_reliquary-texture.png) | ![Astral Reliquary icon](previews/astral_reliquary-icon.png) |

[Geometry](RP/models/entity/astral_reliquary.geo.json) · [Texture](RP/textures/entity/astral_reliquary.png) · [Clips](RP/animations/astral_reliquary.animation.json) · [Controller](RP/animation_controllers/astral_reliquary.json) · [Client entity](RP/entity/astral_reliquary.entity.json) · [Behavior](BP/entities/astral_reliquary.json) · [Source module](../chests/astral_reliquary.mjs)

The icon is a gallery picture. The game shows a spawn egg in two colors.

The previews are offline renders of the exported geometry, textures and clips. The glow is emissive alpha and does not light nearby blocks. The import, the interaction, the held key and the particles still need a test in a live world.
