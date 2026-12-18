# Starfin

A whale calf that swims through the dark. A crystal crowns its back and a violet seam traces each half of its fluke.

Once the shrine wakes, Starfin swims up through the dark with the last spark balanced on its brow. A single beat of its tail sends the spark back into the sky.

![Starfin 3d](previews/starfin-3d.png)

[Blockbench project](starfin.bbmodel) · [Individual add-on](starfin.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

29 cubes · 7 bones · 128×128 atlas · [32×32 gallery icon](starfin.png)

<!-- clips:start -->

## Animation gallery · 6 clips

### All animations · 10.9 s

![starfin full animation reel](previews/starfin-all.gif)

summon → idle → fly ×2 → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/starfin-summon.gif) · 1.2 s · once | [Idle](previews/starfin-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![starfin summon](previews/starfin-summon.gif) | ![starfin idle](previews/starfin-idle.gif) |

| [Fly](previews/starfin-fly.gif) · 1.2 s · loop | [Attack](previews/starfin-attack.gif) · 1.6 s · once |
|:---:|:---:|
| ![starfin fly](previews/starfin-fly.gif) | ![starfin attack](previews/starfin-attack.gif) |

| [Hit](previews/starfin-hit.gif) · 0.5 s · once | [Death](previews/starfin-death.gif) · 0.95 s · hold |
|:---:|:---:|
| ![starfin hit](previews/starfin-hit.gif) | ![starfin death](previews/starfin-death.gif) |

<!-- clips:end -->

## Combat and summoning

The calf rises nose first, then sweeps both flippers back in a plunging ram.

The dying eye flashes, cracks and loses its light before the body gives way. A rotating rift opens under the creature. It rises through the surface at full size and sinks back into the rift on death. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal.

## Movement

The flippers bank in opposite directions while the broad fluke beats up and down.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Open the project in Blockbench and select Animate to inspect each clip. The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:starfin ~ ~ ~4
/event entity @e[type=modelling:starfin,c=1] modelling:attack
/damage @e[type=modelling:starfin,c=1] 1
```

Run one command at a time. The attack plays on request. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Starfin front](previews/starfin-front.png) | ![Starfin back](previews/starfin-back.png) | ![Starfin left](previews/starfin-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Starfin right](previews/starfin-right.png) | ![Starfin top](previews/starfin-top.png) | ![Starfin bottom](previews/starfin-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Starfin texture](previews/starfin-texture.png) | ![Starfin icon](previews/starfin-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
