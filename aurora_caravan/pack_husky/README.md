# Pack Husky

A husky carries the tea, the stove and every spare sock. It counts the party at each stop and howls when someone is missing.

![Pack Husky 3d](previews/pack_husky-3d.png)

Download the [standalone add-on](pack_husky.mcaddon), open the [Blockbench project](pack_husky.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:pack_husky ~ ~ ~`. This creature rig has 14 bones and 70 cubes. The entity has 30 health. It plays `howl` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 13.35 s

![pack_husky full animation reel](previews/pack_husky-all.gif)

idle → walk ×3 → run ×5 → howl → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/pack_husky-idle.gif) · 2.4 s · loop | [Walk](previews/pack_husky-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![pack_husky idle](previews/pack_husky-idle.gif) | ![pack_husky walk](previews/pack_husky-walk.gif) |

| [Run](previews/pack_husky-run.gif) · 0.5 s · loop | [Howl](previews/pack_husky-howl.gif) · 2.8 s · hold |
|:---:|:---:|
| ![pack_husky run](previews/pack_husky-run.gif) | ![pack_husky howl](previews/pack_husky-howl.gif) |

| [Hit](previews/pack_husky-hit.gif) · 0.4 s · hold | [Death](previews/pack_husky-death.gif) · 1.8 s · hold |
|:---:|:---:|
| ![pack_husky hit](previews/pack_husky-hit.gif) | ![pack_husky death](previews/pack_husky-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Pack Husky front](previews/pack_husky-front.png) | ![Pack Husky back](previews/pack_husky-back.png) | ![Pack Husky left](previews/pack_husky-left.png) |
| Right | Top | Bottom |
| ![Pack Husky right](previews/pack_husky-right.png) | ![Pack Husky top](previews/pack_husky-top.png) | ![Pack Husky bottom](previews/pack_husky-bottom.png) |

## Artwork

| Editor texture | [32 px icon](pack_husky.png) |
| --- | --- |
| ![Pack Husky texture](previews/pack_husky-texture.png) | ![Pack Husky icon](previews/pack_husky-icon.png) |

Source files: [Geometry](RP/models/entity/pack_husky.geo.json), [Animation](RP/animations/pack_husky.animation.json), [Emissive texture](RP/textures/entity/pack_husky.png), [Behavior](BP/entities/pack_husky.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
