# Gyre Top

A spinning top with a basalt lamp box riding in a steel yoke. The studded disc underneath never stops, and the whole top circles slowly on its crystal tip.

The tops were wound up to keep the shrine floor polished. They have been spinning since the star fell, and none of them has tipped over yet.

![Gyre Top 3d](previews/gyre_top-3d.png)

[Blockbench project](gyre_top.bbmodel) · [Individual add-on](gyre_top.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

118 cubes · 47 bones · 512×156 atlas · [32×32 gallery icon](gyre_top.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Gyre Top night](previews/gyre_top-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 19.5 s

![gyre_top full animation reel](previews/gyre_top-all.gif)

summon → idle → walk ×3 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/gyre_top-summon.gif) · 1.2 s · hold | [Idle](previews/gyre_top-idle.gif) · 3.2 s · loop |
|:---:|:---:|
| ![gyre_top summon](previews/gyre_top-summon.gif) | ![gyre_top idle](previews/gyre_top-idle.gif) |

| [Walk](previews/gyre_top-walk.gif) · 0.8 s · loop | [Run](previews/gyre_top-run.gif) · 0.5 s · loop |
|:---:|:---:|
| ![gyre_top walk](previews/gyre_top-walk.gif) | ![gyre_top run](previews/gyre_top-run.gif) |

| [Jump](previews/gyre_top-jump.gif) · 0.5 s · hold | [Attack](previews/gyre_top-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![gyre_top jump](previews/gyre_top-jump.gif) | ![gyre_top attack](previews/gyre_top-attack.gif) |

| [Ranged](previews/gyre_top-ranged.gif) · 2.8 s · hold | [Hit](previews/gyre_top-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![gyre_top ranged](previews/gyre_top-ranged.gif) | ![gyre_top hit](previews/gyre_top-hit.gif) |

[Death](previews/gyre_top-death.gif) · 2.4 s · hold

![gyre_top death](previews/gyre_top-death.gif)

<!-- clips:end -->

## Combat and summoning

The top leans back, draws its starter cord and whips around low into the target.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Spin sparks** · The charges circle the eye and spiral forward in sequence.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

It glides on the crystal tip and leans into the direction of travel while the yoke keeps the eye level.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:gyre_top ~ ~ ~4
/event entity @e[type=modelling:gyre_top,c=1] modelling:attack
/event entity @e[type=modelling:gyre_top,c=1] modelling:ranged
/damage @e[type=modelling:gyre_top,c=1] 1
/event entity @e[type=modelling:gyre_top,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Gyre Top front](previews/gyre_top-front.png) | ![Gyre Top back](previews/gyre_top-back.png) | ![Gyre Top left](previews/gyre_top-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Gyre Top right](previews/gyre_top-right.png) | ![Gyre Top top](previews/gyre_top-top.png) | ![Gyre Top bottom](previews/gyre_top-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Gyre Top texture](previews/gyre_top-texture.png) | ![Gyre Top icon](previews/gyre_top-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
