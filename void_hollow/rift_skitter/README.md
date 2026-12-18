# Rift Skitter

A low, six-legged hunter that hides under the crystal shelves. Its ivory mandibles frame a single square pupil.

When a Rift Cluster cracks, the skitter is first on the scene. It pries loose the glowing chips with its tusks and hides them under a shelf. Shardbacks know to look there first.

![Rift Skitter 3d](previews/rift_skitter-3d.png)

[Blockbench project](rift_skitter.bbmodel) · [Individual add-on](rift_skitter.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

72 cubes · 14 bones · 128×64 atlas · [32×32 gallery icon](rift_skitter.png)

<!-- clips:start -->

## Animation gallery · 8 clips

### All animations · 13.7 s

![rift_skitter full animation reel](previews/rift_skitter-all.gif)

summon → idle → walk ×4 → run ×5 → jump → attack → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/rift_skitter-summon.gif) · 1.2 s · once | [Idle](previews/rift_skitter-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![rift_skitter summon](previews/rift_skitter-summon.gif) | ![rift_skitter idle](previews/rift_skitter-idle.gif) |

| [Walk](previews/rift_skitter-walk.gif) · 0.6 s · loop | [Run](previews/rift_skitter-run.gif) · 0.4 s · loop |
|:---:|:---:|
| ![rift_skitter walk](previews/rift_skitter-walk.gif) | ![rift_skitter run](previews/rift_skitter-run.gif) |

| [Jump](previews/rift_skitter-jump.gif) · 0.5 s · hold | [Attack](previews/rift_skitter-attack.gif) · 1.6 s · once |
|:---:|:---:|
| ![rift_skitter jump](previews/rift_skitter-jump.gif) | ![rift_skitter attack](previews/rift_skitter-attack.gif) |

| [Hit](previews/rift_skitter-hit.gif) · 0.5 s · once | [Death](previews/rift_skitter-death.gif) · 0.95 s · hold |
|:---:|:---:|
| ![rift_skitter hit](previews/rift_skitter-hit.gif) | ![rift_skitter death](previews/rift_skitter-death.gif) |

<!-- clips:end -->

## Combat and summoning

The legs brace and the jaws open before a short forward bite.

The dying eye flashes, cracks and loses its light before the body gives way. A rotating rift opens under the creature. It rises through the surface at full size and sinks back into the rift on death. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal.

## Movement

The skitter alternates two tripods and folds its legs in the air.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Open the project in Blockbench and select Animate to inspect each clip. The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:rift_skitter ~ ~ ~4
/event entity @e[type=modelling:rift_skitter,c=1] modelling:attack
/damage @e[type=modelling:rift_skitter,c=1] 1
```

Run one command at a time. The attack plays on request. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Rift Skitter front](previews/rift_skitter-front.png) | ![Rift Skitter back](previews/rift_skitter-back.png) | ![Rift Skitter left](previews/rift_skitter-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Rift Skitter right](previews/rift_skitter-right.png) | ![Rift Skitter top](previews/rift_skitter-top.png) | ![Rift Skitter bottom](previews/rift_skitter-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Rift Skitter texture](previews/rift_skitter-texture.png) | ![Rift Skitter icon](previews/rift_skitter-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
