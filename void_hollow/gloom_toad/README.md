# Gloom Toad

A grumpy, broad basalt toad with heavy violet eyelids, warty poison glands and a pleated throat sac that swells into a glowing ball when it sings in the dark.

At dusk the toads sing from the planters. Each throat sac rings a different note, and together they try to match the song the star lost.

![Gloom Toad 3d](previews/gloom_toad-3d.png)

[Blockbench project](gloom_toad.bbmodel) · [Individual add-on](gloom_toad.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

105 cubes · 69 bones · 256×256 atlas · [32×32 gallery icon](gloom_toad.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Gloom Toad night](previews/gloom_toad-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.6 s

![gloom_toad full animation reel](previews/gloom_toad-all.gif)

summon → idle → walk ×2 → run ×4 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/gloom_toad-summon.gif) · 1.2 s · hold | [Idle](previews/gloom_toad-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![gloom_toad summon](previews/gloom_toad-summon.gif) | ![gloom_toad idle](previews/gloom_toad-idle.gif) |

| [Walk](previews/gloom_toad-walk.gif) · 1.2 s · loop | [Run](previews/gloom_toad-run.gif) · 0.7 s · loop |
|:---:|:---:|
| ![gloom_toad walk](previews/gloom_toad-walk.gif) | ![gloom_toad run](previews/gloom_toad-run.gif) |

| [Jump](previews/gloom_toad-jump.gif) · 0.5 s · hold | [Attack](previews/gloom_toad-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![gloom_toad jump](previews/gloom_toad-jump.gif) | ![gloom_toad attack](previews/gloom_toad-attack.gif) |

| [Ranged](previews/gloom_toad-ranged.gif) · 2.8 s · hold | [Hit](previews/gloom_toad-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![gloom_toad ranged](previews/gloom_toad-ranged.gif) | ![gloom_toad hit](previews/gloom_toad-hit.gif) |

[Death](previews/gloom_toad-death.gif) · 2.4 s · hold

![gloom_toad death](previews/gloom_toad-death.gif)

<!-- clips:end -->

## Combat and summoning

The toad puffs itself up, crouches deep, leaps and drops into a belly slam with all four limbs splayed.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Bubble hex** · Three pulses follow one another along a rising and falling path.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

It travels in short hops with a rest in between. The hind legs push, the bowed forelegs land first and the long feet gather under the belly.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:gloom_toad ~ ~ ~4
/event entity @e[type=modelling:gloom_toad,c=1] modelling:attack
/event entity @e[type=modelling:gloom_toad,c=1] modelling:ranged
/damage @e[type=modelling:gloom_toad,c=1] 1
/event entity @e[type=modelling:gloom_toad,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Gloom Toad front](previews/gloom_toad-front.png) | ![Gloom Toad back](previews/gloom_toad-back.png) | ![Gloom Toad left](previews/gloom_toad-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Gloom Toad right](previews/gloom_toad-right.png) | ![Gloom Toad top](previews/gloom_toad-top.png) | ![Gloom Toad bottom](previews/gloom_toad-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Gloom Toad texture](previews/gloom_toad-texture.png) | ![Gloom Toad icon](previews/gloom_toad-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
