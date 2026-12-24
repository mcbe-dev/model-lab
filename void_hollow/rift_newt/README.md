# Rift Newt

A low crested newt that slips between basalt seams. A sail of violet fins with crystal points runs from its brow to the tip of its long, deep tail.

Newts live in the narrow seams where the island cracked. They follow the faint heat of the fallen star and surface wherever a new crystal pushes through.

![Rift Newt 3d](previews/rift_newt-3d.png)

[Blockbench project](rift_newt.bbmodel) · [Individual add-on](rift_newt.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

113 cubes · 67 bones · 256×256 atlas · [32×32 gallery icon](rift_newt.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Rift Newt night](previews/rift_newt-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.3 s

![rift_newt full animation reel](previews/rift_newt-all.gif)

summon → idle → walk ×2 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/rift_newt-summon.gif) · 1.2 s · hold | [Idle](previews/rift_newt-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![rift_newt summon](previews/rift_newt-summon.gif) | ![rift_newt idle](previews/rift_newt-idle.gif) |

| [Walk](previews/rift_newt-walk.gif) · 1.2 s · loop | [Run](previews/rift_newt-run.gif) · 0.5 s · loop |
|:---:|:---:|
| ![rift_newt walk](previews/rift_newt-walk.gif) | ![rift_newt run](previews/rift_newt-run.gif) |

| [Jump](previews/rift_newt-jump.gif) · 0.5 s · hold | [Attack](previews/rift_newt-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![rift_newt jump](previews/rift_newt-jump.gif) | ![rift_newt attack](previews/rift_newt-attack.gif) |

| [Ranged](previews/rift_newt-ranged.gif) · 2.8 s · hold | [Hit](previews/rift_newt-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![rift_newt ranged](previews/rift_newt-ranged.gif) | ![rift_newt hit](previews/rift_newt-hit.gif) |

[Death](previews/rift_newt-death.gif) · 2.4 s · hold

![rift_newt death](previews/rift_newt-death.gif)

<!-- clips:end -->

## Combat and summoning

The newt rears onto its forelegs, draws its tail up like a scorpion and lashes the crystal tip down in front of its head.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Rift spit** · Paired bolts curve apart and converge in front of the caster.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

One slow wave runs from the head to the tail tip while the sprawled legs step in turn. In a hurry the whole body wriggles and the legs are swept along.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:rift_newt ~ ~ ~4
/event entity @e[type=modelling:rift_newt,c=1] modelling:attack
/event entity @e[type=modelling:rift_newt,c=1] modelling:ranged
/damage @e[type=modelling:rift_newt,c=1] 1
/event entity @e[type=modelling:rift_newt,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Rift Newt front](previews/rift_newt-front.png) | ![Rift Newt back](previews/rift_newt-back.png) | ![Rift Newt left](previews/rift_newt-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Rift Newt right](previews/rift_newt-right.png) | ![Rift Newt top](previews/rift_newt-top.png) | ![Rift Newt bottom](previews/rift_newt-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Rift Newt texture](previews/rift_newt-texture.png) | ![Rift Newt icon](previews/rift_newt-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
