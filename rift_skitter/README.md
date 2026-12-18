# Rift Skitter

A low, six-legged hunter that hides under the crystal shelves. Its ivory mandibles frame a single square pupil.

![Rift Skitter 3d](previews/rift_skitter-3d.png)

[Blockbench project](rift_skitter.bbmodel) · [Individual add-on](rift_skitter.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../void_hollow/)

72 cubes · 14 bones · 128×64 atlas · [32×32 gallery icon](rift_skitter.png)

## Animation gallery

The legs brace and the jaws open before a short forward bite.

| Idle · 3.2 s | Attack · 1.6 s |
|:---:|:---:|
| ![Rift Skitter idle](previews/rift_skitter-idle.gif) | ![Rift Skitter attack](previews/rift_skitter-attack.gif) |
| **Hit · 0.5 s** | **Death · 0.95 s** |
| ![Rift Skitter hit](previews/rift_skitter-hit.gif) | ![Rift Skitter death](previews/rift_skitter-death.gif) |

### Summon · 1.2 s

![Rift Skitter summon](previews/rift_skitter-summon.gif)

The dying eye flashes, cracks and loses its light before the body gives way. A rotating rift opens under the creature. It rises through the surface at full size and sinks back into the rift on death. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal.

## Movement

The skitter alternates two tripods and folds its legs in the air.

![Rift Skitter walk](previews/rift_skitter-walk.gif)

![Rift Skitter run](previews/rift_skitter-run.gif)

![Rift Skitter jump](previews/rift_skitter-jump.gif)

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

Source generation and validation are shared across [Void Hollow](../void_hollow/). Preserve manual edits before running the generator.
