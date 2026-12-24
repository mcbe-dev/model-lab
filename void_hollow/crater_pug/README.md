# Crater Pug

A stocky, self-important pug that climbed out of a moon crater. Heavy brow wrinkles and hanging jowls frame its recessed eye, two tiny teeth stand up from the underbite, and pale-rimmed craters dent its violet coat below a tight curl of a tail.

A pug once fell asleep inside the Eye Reliquary and woke up with a crystal bead on its tail. It still snores in tune with the shrine.

![Crater Pug 3d](previews/crater_pug-3d.png)

[Blockbench project](crater_pug.bbmodel) · [Individual add-on](crater_pug.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

117 cubes · 69 bones · 256×256 atlas · [32×32 gallery icon](crater_pug.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Crater Pug night](previews/crater_pug-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.55 s

![crater_pug full animation reel](previews/crater_pug-all.gif)

summon → idle → walk ×4 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/crater_pug-summon.gif) · 1.2 s · hold | [Idle](previews/crater_pug-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![crater_pug summon](previews/crater_pug-summon.gif) | ![crater_pug idle](previews/crater_pug-idle.gif) |

| [Walk](previews/crater_pug-walk.gif) · 0.6 s · loop | [Run](previews/crater_pug-run.gif) · 0.55 s · loop |
|:---:|:---:|
| ![crater_pug walk](previews/crater_pug-walk.gif) | ![crater_pug run](previews/crater_pug-run.gif) |

| [Jump](previews/crater_pug-jump.gif) · 0.5 s · hold | [Attack](previews/crater_pug-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![crater_pug jump](previews/crater_pug-jump.gif) | ![crater_pug attack](previews/crater_pug-attack.gif) |

| [Ranged](previews/crater_pug-ranged.gif) · 2.8 s · hold | [Hit](previews/crater_pug-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![crater_pug ranged](previews/crater_pug-ranged.gif) | ![crater_pug hit](previews/crater_pug-hit.gif) |

[Death](previews/crater_pug-death.gif) · 2.4 s · hold

![crater_pug death](previews/crater_pug-death.gif)

<!-- clips:end -->

## Combat and summoning

The pug stamps both front paws, huffs once, then barrels forward, rams chest first and bounces off with a sneeze that shakes its whole head.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Huff bubbles** · Three pulses follow one another along a rising and falling path.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

A bouncy rolling trot on short sturdy legs, with hips and chest swaying against each other and the jowls lagging behind. It runs in a heavy rocking canter with flying ears.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:crater_pug ~ ~ ~4
/event entity @e[type=modelling:crater_pug,c=1] modelling:attack
/event entity @e[type=modelling:crater_pug,c=1] modelling:ranged
/damage @e[type=modelling:crater_pug,c=1] 1
/event entity @e[type=modelling:crater_pug,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Crater Pug front](previews/crater_pug-front.png) | ![Crater Pug back](previews/crater_pug-back.png) | ![Crater Pug left](previews/crater_pug-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Crater Pug right](previews/crater_pug-right.png) | ![Crater Pug top](previews/crater_pug-top.png) | ![Crater Pug bottom](previews/crater_pug-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Crater Pug texture](previews/crater_pug-texture.png) | ![Crater Pug icon](previews/crater_pug-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
