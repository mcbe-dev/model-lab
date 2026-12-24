# Basalt Hound

A lean, noble sighthound of basalt with a matte violet saddle, very long hanging ears and a crystal tag on its collar.

The hound walks the shrine paths every night. The crystal tag on its collar rings when a new shard falls, and the hound follows the sound until it finds it.

![Basalt Hound 3d](previews/basalt_hound-3d.png)

[Blockbench project](basalt_hound.bbmodel) · [Individual add-on](basalt_hound.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

110 cubes · 72 bones · 224×288 atlas · [32×32 gallery icon](basalt_hound.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Basalt Hound night](previews/basalt_hound-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.7 s

![basalt_hound full animation reel](previews/basalt_hound-all.gif)

summon → idle → walk ×4 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/basalt_hound-summon.gif) · 1.2 s · hold | [Idle](previews/basalt_hound-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![basalt_hound summon](previews/basalt_hound-summon.gif) | ![basalt_hound idle](previews/basalt_hound-idle.gif) |

| [Walk](previews/basalt_hound-walk.gif) · 0.7 s · loop | [Run](previews/basalt_hound-run.gif) · 0.5 s · loop |
|:---:|:---:|
| ![basalt_hound walk](previews/basalt_hound-walk.gif) | ![basalt_hound run](previews/basalt_hound-run.gif) |

| [Jump](previews/basalt_hound-jump.gif) · 0.5 s · hold | [Attack](previews/basalt_hound-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![basalt_hound jump](previews/basalt_hound-jump.gif) | ![basalt_hound attack](previews/basalt_hound-attack.gif) |

| [Ranged](previews/basalt_hound-ranged.gif) · 2.8 s · hold | [Hit](previews/basalt_hound-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![basalt_hound ranged](previews/basalt_hound-ranged.gif) | ![basalt_hound hit](previews/basalt_hound-hit.gif) |

[Death](previews/basalt_hound-death.gif) · 2.4 s · hold

![basalt_hound death](previews/basalt_hound-death.gif)

<!-- clips:end -->

## Combat and summoning

The hound bows with its chest low and its rump high, trembles, then leaps forward and snaps its long jaws shut.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Howl rings** · Three pulses follow one another along a rising and falling path.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

A loose trot turns into a stretched gallop. The spine folds and opens while the long ears stream a beat behind the head.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:basalt_hound ~ ~ ~4
/event entity @e[type=modelling:basalt_hound,c=1] modelling:attack
/event entity @e[type=modelling:basalt_hound,c=1] modelling:ranged
/damage @e[type=modelling:basalt_hound,c=1] 1
/event entity @e[type=modelling:basalt_hound,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Basalt Hound front](previews/basalt_hound-front.png) | ![Basalt Hound back](previews/basalt_hound-back.png) | ![Basalt Hound left](previews/basalt_hound-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Basalt Hound right](previews/basalt_hound-right.png) | ![Basalt Hound top](previews/basalt_hound-top.png) | ![Basalt Hound bottom](previews/basalt_hound-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Basalt Hound texture](previews/basalt_hound-texture.png) | ![Basalt Hound icon](previews/basalt_hound-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
