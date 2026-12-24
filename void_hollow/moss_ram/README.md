# Moss Ram

A sturdy mountain ram overgrown with duskmoss. Massive ringed horns wind a full turn around its ears beside the single eye.

Rams graze the duskmoss on the highest terraces. When two of them clash horns the sound carries all the way to the Sentinels.

![Moss Ram 3d](previews/moss_ram-3d.png)

[Blockbench project](moss_ram.bbmodel) · [Individual add-on](moss_ram.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

113 cubes · 75 bones · 256×256 atlas · [32×32 gallery icon](moss_ram.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Moss Ram night](previews/moss_ram-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.8 s

![moss_ram full animation reel](previews/moss_ram-all.gif)

summon → idle → walk ×3 → run ×4 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/moss_ram-summon.gif) · 1.2 s · hold | [Idle](previews/moss_ram-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![moss_ram summon](previews/moss_ram-summon.gif) | ![moss_ram idle](previews/moss_ram-idle.gif) |

| [Walk](previews/moss_ram-walk.gif) · 1 s · loop | [Run](previews/moss_ram-run.gif) · 0.6 s · loop |
|:---:|:---:|
| ![moss_ram walk](previews/moss_ram-walk.gif) | ![moss_ram run](previews/moss_ram-run.gif) |

| [Jump](previews/moss_ram-jump.gif) · 0.5 s · hold | [Attack](previews/moss_ram-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![moss_ram jump](previews/moss_ram-jump.gif) | ![moss_ram attack](previews/moss_ram-attack.gif) |

| [Ranged](previews/moss_ram-ranged.gif) · 2.8 s · hold | [Hit](previews/moss_ram-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![moss_ram ranged](previews/moss_ram-ranged.gif) | ![moss_ram hit](previews/moss_ram-hit.gif) |

[Death](previews/moss_ram-death.gif) · 2.4 s · hold

![moss_ram death](previews/moss_ram-death.gif)

<!-- clips:end -->

## Combat and summoning

The ram rears up on its hind legs, tucks its chin and drops into a butt with both horns.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Horn ring** · Three pulses follow one another along a rising and falling path.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

A steady walk with a nodding, heavy head that breaks into a bounding run. The fleece bounces a moment behind every step.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:moss_ram ~ ~ ~4
/event entity @e[type=modelling:moss_ram,c=1] modelling:attack
/event entity @e[type=modelling:moss_ram,c=1] modelling:ranged
/damage @e[type=modelling:moss_ram,c=1] 1
/event entity @e[type=modelling:moss_ram,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Moss Ram front](previews/moss_ram-front.png) | ![Moss Ram back](previews/moss_ram-back.png) | ![Moss Ram left](previews/moss_ram-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Moss Ram right](previews/moss_ram-right.png) | ![Moss Ram top](previews/moss_ram-top.png) | ![Moss Ram bottom](previews/moss_ram-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Moss Ram texture](previews/moss_ram-texture.png) | ![Moss Ram icon](previews/moss_ram-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
