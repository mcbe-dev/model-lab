# Rivet Boar

Scrap plates are its winter coat. The tusks never cool, so the smiths light their pipes on them.

![Rivet Boar 3d](previews/rivet_boar-3d.png)

[Standalone add-on](rivet_boar.mcaddon) · [Blockbench project](rivet_boar.bbmodel) · [Cinder Foundry](../)

Enable both packs and run `/summon modelling:rivet_boar ~ ~ ~`. This creature rig has 41 bones and 89 cubes. The entity has 80 health. It plays `snort` every twelve seconds at rest.

## Commanded clips

These clips run from entity events and deal no damage.

```text
/event entity @e[type=modelling:rivet_boar,c=1] modelling:charge
```

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 14.45 s

![rivet_boar full animation reel](previews/rivet_boar-all.gif)

idle → walk ×3 → charge → snort → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/rivet_boar-idle.gif) · 3.2 s · loop | [Walk](previews/rivet_boar-walk.gif) · 1 s · loop |
|:---:|:---:|
| ![rivet_boar idle](previews/rivet_boar-idle.gif) | ![rivet_boar walk](previews/rivet_boar-walk.gif) |

| [Charge](previews/rivet_boar-charge.gif) · 2.2 s · hold | [Snort](previews/rivet_boar-snort.gif) · 2.4 s · hold |
|:---:|:---:|
| ![rivet_boar charge](previews/rivet_boar-charge.gif) | ![rivet_boar snort](previews/rivet_boar-snort.gif) |

| [Hit](previews/rivet_boar-hit.gif) · 0.4 s · hold | [Death](previews/rivet_boar-death.gif) · 2.2 s · hold |
|:---:|:---:|
| ![rivet_boar hit](previews/rivet_boar-hit.gif) | ![rivet_boar death](previews/rivet_boar-death.gif) |

<!-- clips:end -->

## Orthographic views

| Front | Back | Left |
| --- | --- | --- |
| ![Rivet Boar front](previews/rivet_boar-front.png) | ![Rivet Boar back](previews/rivet_boar-back.png) | ![Rivet Boar left](previews/rivet_boar-left.png) |
| Right | Top | Bottom |
| ![Rivet Boar right](previews/rivet_boar-right.png) | ![Rivet Boar top](previews/rivet_boar-top.png) | ![Rivet Boar bottom](previews/rivet_boar-bottom.png) |

## Artwork

| Editor texture | [32 px icon](rivet_boar.png) |
| --- | --- |
| ![Rivet Boar texture](previews/rivet_boar-texture.png) | ![Rivet Boar icon](previews/rivet_boar-icon.png) |

[Geometry](RP/models/entity/rivet_boar.geo.json) · [Animation](RP/animations/rivet_boar.animation.json) · [Emissive texture](RP/textures/entity/rivet_boar.png) · [Behavior](BP/entities/rivet_boar.json)

The icon is a separate gallery asset. The game uses a two-color spawn egg. The [collection tests](../check.mjs) cover the exports and previews. Live Bedrock testing is pending.
