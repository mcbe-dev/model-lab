# Sled Samoyed

A samoyed in orange booties leads the sled team. It smiles at every storm, and the bell on its harness tells the others where to turn.

![Sled Samoyed 3d](previews/sled_samoyed-3d.png)

Download the [standalone add-on](sled_samoyed.mcaddon), open the [Blockbench project](sled_samoyed.bbmodel) or go back to [Aurora Caravan](../).

Enable both packs and run `/summon modelling:sled_samoyed ~ ~ ~`. This creature rig has 15 bones and 47 cubes. The entity has 30 health. It plays `shake` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 13.35 s

![sled_samoyed full animation reel](previews/sled_samoyed-all.gif)

idle → walk ×3 → run ×5 → shake → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/sled_samoyed-idle.gif) · 2.8 s · loop | [Walk](previews/sled_samoyed-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![sled_samoyed idle](previews/sled_samoyed-idle.gif) | ![sled_samoyed walk](previews/sled_samoyed-walk.gif) |

| [Run](previews/sled_samoyed-run.gif) · 0.5 s · loop | [Shake](previews/sled_samoyed-shake.gif) · 2.4 s · hold |
|:---:|:---:|
| ![sled_samoyed run](previews/sled_samoyed-run.gif) | ![sled_samoyed shake](previews/sled_samoyed-shake.gif) |

| [Hit](previews/sled_samoyed-hit.gif) · 0.4 s · hold | [Death](previews/sled_samoyed-death.gif) · 1.8 s · hold |
|:---:|:---:|
| ![sled_samoyed hit](previews/sled_samoyed-hit.gif) | ![sled_samoyed death](previews/sled_samoyed-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Sled Samoyed front](previews/sled_samoyed-front.png) | ![Sled Samoyed back](previews/sled_samoyed-back.png) | ![Sled Samoyed left](previews/sled_samoyed-left.png) |
| Right | Top | Bottom |
| ![Sled Samoyed right](previews/sled_samoyed-right.png) | ![Sled Samoyed top](previews/sled_samoyed-top.png) | ![Sled Samoyed bottom](previews/sled_samoyed-bottom.png) |

## Artwork

| Editor texture | [32 px icon](sled_samoyed.png) |
| --- | --- |
| ![Sled Samoyed texture](previews/sled_samoyed-texture.png) | ![Sled Samoyed icon](previews/sled_samoyed-icon.png) |

Source files: [Geometry](RP/models/entity/sled_samoyed.geo.json), [Animation](RP/animations/sled_samoyed.animation.json), [Emissive texture](RP/textures/entity/sled_samoyed.png), [Behavior](BP/entities/sled_samoyed.json).

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
