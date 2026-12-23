# Beacon Tortoise

The quay lighthouse is a hundred years old and walks to wherever the fog is. Its keeper lives underneath and wears a rain hat.

![Beacon Tortoise 3d](previews/beacon_tortoise-3d.png)

[Standalone add-on](beacon_tortoise.mcaddon) · [Blockbench project](beacon_tortoise.bbmodel) · [Stormpost Quay](../)

Enable both packs and run `/summon modelling:beacon_tortoise ~ ~ ~`. This creature rig has 20 bones and 192 cubes. The entity has 80 health. It plays `beacon` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:beacon_tortoise,c=1] modelling:stomp
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 19.45 s

![beacon_tortoise full animation reel](previews/beacon_tortoise-all.gif)

idle → walk → beacon → stomp → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/beacon_tortoise-idle.gif) · 6 s · loop | [Walk](previews/beacon_tortoise-walk.gif) · 3.6 s · loop |
|:---:|:---:|
| ![beacon_tortoise idle](previews/beacon_tortoise-idle.gif) | ![beacon_tortoise walk](previews/beacon_tortoise-walk.gif) |

| [Beacon](previews/beacon_tortoise-beacon.gif) · 3.6 s · hold | [Stomp](previews/beacon_tortoise-stomp.gif) · 2.4 s · hold |
|:---:|:---:|
| ![beacon_tortoise beacon](previews/beacon_tortoise-beacon.gif) | ![beacon_tortoise stomp](previews/beacon_tortoise-stomp.gif) |

| [Hit](previews/beacon_tortoise-hit.gif) · 0.4 s · hold | [Death](previews/beacon_tortoise-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![beacon_tortoise hit](previews/beacon_tortoise-hit.gif) | ![beacon_tortoise death](previews/beacon_tortoise-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Beacon Tortoise front](previews/beacon_tortoise-front.png) | ![Beacon Tortoise back](previews/beacon_tortoise-back.png) | ![Beacon Tortoise left](previews/beacon_tortoise-left.png) |
| Right | Top | Bottom |
| ![Beacon Tortoise right](previews/beacon_tortoise-right.png) | ![Beacon Tortoise top](previews/beacon_tortoise-top.png) | ![Beacon Tortoise bottom](previews/beacon_tortoise-bottom.png) |

## Artwork

| Editor texture | [32 px icon](beacon_tortoise.png) |
| --- | --- |
| ![Beacon Tortoise texture](previews/beacon_tortoise-texture.png) | ![Beacon Tortoise icon](previews/beacon_tortoise-icon.png) |

[Geometry](RP/models/entity/beacon_tortoise.geo.json) · [Animation](RP/animations/beacon_tortoise.animation.json) · [Emissive texture](RP/textures/entity/beacon_tortoise.png) · [Behavior](BP/entities/beacon_tortoise.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
