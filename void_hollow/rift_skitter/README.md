# Rift Skitter

A low, six-legged hunter that hides under the crystal shelves. Its ivory mandibles frame a single square pupil.

When a Rift Cluster cracks, the skitter is first on the scene. It pries loose the glowing chips with its tusks and hides them under a shelf. Shardbacks know to look there first.

![Rift Skitter 3d](previews/rift_skitter-3d.png)

[Blockbench project](rift_skitter.bbmodel) · [Individual add-on](rift_skitter.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

116 cubes · 67 bones · 256×256 atlas · [32×32 gallery icon](rift_skitter.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Rift Skitter night](previews/rift_skitter-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 19.8 s

![rift_skitter full animation reel](previews/rift_skitter-all.gif)

summon → idle → walk ×4 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/rift_skitter-summon.gif) · 1.2 s · hold | [Idle](previews/rift_skitter-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![rift_skitter summon](previews/rift_skitter-summon.gif) | ![rift_skitter idle](previews/rift_skitter-idle.gif) |

| [Walk](previews/rift_skitter-walk.gif) · 0.6 s · loop | [Run](previews/rift_skitter-run.gif) · 0.4 s · loop |
|:---:|:---:|
| ![rift_skitter walk](previews/rift_skitter-walk.gif) | ![rift_skitter run](previews/rift_skitter-run.gif) |

| [Jump](previews/rift_skitter-jump.gif) · 0.5 s · hold | [Attack](previews/rift_skitter-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![rift_skitter jump](previews/rift_skitter-jump.gif) | ![rift_skitter attack](previews/rift_skitter-attack.gif) |

| [Ranged](previews/rift_skitter-ranged.gif) · 2.8 s · hold | [Hit](previews/rift_skitter-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![rift_skitter ranged](previews/rift_skitter-ranged.gif) | ![rift_skitter hit](previews/rift_skitter-hit.gif) |

[Death](previews/rift_skitter-death.gif) · 2.4 s · hold

![rift_skitter death](previews/rift_skitter-death.gif)

<!-- clips:end -->

## Combat and summoning

The legs brace and the jaws open before a short forward bite.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Twin fangs** · Paired bolts curve apart and converge in front of the caster.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The skitter alternates two tripods and folds its legs in the air.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:rift_skitter ~ ~ ~4
/event entity @e[type=modelling:rift_skitter,c=1] modelling:attack
/event entity @e[type=modelling:rift_skitter,c=1] modelling:ranged
/damage @e[type=modelling:rift_skitter,c=1] 1
/event entity @e[type=modelling:rift_skitter,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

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
