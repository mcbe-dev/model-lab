# Dusk Dachshund

A tireless little patrol dog with an absurdly long, flexible back under a woven violet blanket. Pale brow pips, muzzle, chest marks and paws stand out from its smooth basalt coat.

Dachshunds fit into the narrow terrace paths where no hound can turn around. They carry lost shards back in their long jaws, one at a time.

![Dusk Dachshund 3d](previews/dusk_dachshund-3d.png)

[Blockbench project](dusk_dachshund.bbmodel) · [Individual add-on](dusk_dachshund.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

92 cubes · 63 bones · 256×256 atlas · [32×32 gallery icon](dusk_dachshund.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Dusk Dachshund night](previews/dusk_dachshund-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.55 s

![dusk_dachshund full animation reel](previews/dusk_dachshund-all.gif)

summon → idle → walk ×4 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/dusk_dachshund-summon.gif) · 1.2 s · hold | [Idle](previews/dusk_dachshund-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![dusk_dachshund summon](previews/dusk_dachshund-summon.gif) | ![dusk_dachshund idle](previews/dusk_dachshund-idle.gif) |

| [Walk](previews/dusk_dachshund-walk.gif) · 0.6 s · loop | [Run](previews/dusk_dachshund-run.gif) · 0.55 s · loop |
|:---:|:---:|
| ![dusk_dachshund walk](previews/dusk_dachshund-walk.gif) | ![dusk_dachshund run](previews/dusk_dachshund-run.gif) |

| [Jump](previews/dusk_dachshund-jump.gif) · 0.5 s · hold | [Attack](previews/dusk_dachshund-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![dusk_dachshund jump](previews/dusk_dachshund-jump.gif) | ![dusk_dachshund attack](previews/dusk_dachshund-attack.gif) |

| [Ranged](previews/dusk_dachshund-ranged.gif) · 2.8 s · hold | [Hit](previews/dusk_dachshund-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![dusk_dachshund ranged](previews/dusk_dachshund-ranged.gif) | ![dusk_dachshund hit](previews/dusk_dachshund-hit.gif) |

[Death](previews/dusk_dachshund-death.gif) · 2.4 s · hold

![dusk_dachshund death](previews/dusk_dachshund-death.gif)

<!-- clips:end -->

## Combat and summoning

The dachshund stretches low, winds its hindquarters up like a spring, then shoots forward and snaps with its long muzzle.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Tag chime** · Paired bolts curve apart and converge in front of the caster.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

Short bowed legs scurry while the back ripples from chest to hips. At a run it bounds like an inchworm, arching up and stretching flat with flying ears.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:dusk_dachshund ~ ~ ~4
/event entity @e[type=modelling:dusk_dachshund,c=1] modelling:attack
/event entity @e[type=modelling:dusk_dachshund,c=1] modelling:ranged
/damage @e[type=modelling:dusk_dachshund,c=1] 1
/event entity @e[type=modelling:dusk_dachshund,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Dusk Dachshund front](previews/dusk_dachshund-front.png) | ![Dusk Dachshund back](previews/dusk_dachshund-back.png) | ![Dusk Dachshund left](previews/dusk_dachshund-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Dusk Dachshund right](previews/dusk_dachshund-right.png) | ![Dusk Dachshund top](previews/dusk_dachshund-top.png) | ![Dusk Dachshund bottom](previews/dusk_dachshund-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Dusk Dachshund texture](previews/dusk_dachshund-texture.png) | ![Dusk Dachshund icon](previews/dusk_dachshund-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
