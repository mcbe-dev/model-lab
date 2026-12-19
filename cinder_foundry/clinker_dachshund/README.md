# Clinker Dachshund

A long low dog that noses through the ash pit for clinker. Its enamel ears drag in the cinders and its tail lamp shows where it has been digging.

![Clinker Dachshund 3d](previews/clinker_dachshund-3d.png)

[Standalone add-on](clinker_dachshund.mcaddon) · [Blockbench project](clinker_dachshund.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:clinker_dachshund ~ ~ ~`. This creature rig has 10 bones and 24 cubes. The entity has 20 health. It plays `dig` every twelve seconds at rest.

<!-- clips:start -->

## Animation gallery · 5 clips

### All animations · 11.5 s

![clinker_dachshund full animation reel](previews/clinker_dachshund-all.gif)

idle → walk ×4 → dig → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/clinker_dachshund-idle.gif) · 3.4 s · loop | [Walk](previews/clinker_dachshund-walk.gif) · 0.6 s · loop |
|:---:|:---:|
| ![clinker_dachshund idle](previews/clinker_dachshund-idle.gif) | ![clinker_dachshund walk](previews/clinker_dachshund-walk.gif) |

| [Dig](previews/clinker_dachshund-dig.gif) · 2.6 s · hold | [Hit](previews/clinker_dachshund-hit.gif) · 0.4 s · hold |
|:---:|:---:|
| ![clinker_dachshund dig](previews/clinker_dachshund-dig.gif) | ![clinker_dachshund hit](previews/clinker_dachshund-hit.gif) |

[Death](previews/clinker_dachshund-death.gif) · 1.8 s · hold

![clinker_dachshund death](previews/clinker_dachshund-death.gif)

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Clinker Dachshund front](previews/clinker_dachshund-front.png) | ![Clinker Dachshund back](previews/clinker_dachshund-back.png) | ![Clinker Dachshund left](previews/clinker_dachshund-left.png) |
| Right | Top | Bottom |
| ![Clinker Dachshund right](previews/clinker_dachshund-right.png) | ![Clinker Dachshund top](previews/clinker_dachshund-top.png) | ![Clinker Dachshund bottom](previews/clinker_dachshund-bottom.png) |

## Artwork

| Editor texture | [32 px icon](clinker_dachshund.png) |
| --- | --- |
| ![Clinker Dachshund texture](previews/clinker_dachshund-texture.png) | ![Clinker Dachshund icon](previews/clinker_dachshund-icon.png) |

[Geometry](RP/models/entity/clinker_dachshund.geo.json) · [Animation](RP/animations/clinker_dachshund.animation.json) · [Emissive texture](RP/textures/entity/clinker_dachshund.png) · [Behavior](BP/entities/clinker_dachshund.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
