# Hollow Bat

A round, fluffy bat with huge ears, a violet collar and wide wings of violet skin stretched over basalt fingers.

Bats roost under the floating ledges and listen for falling crystals. Their echoes map every tunnel, and the Sentinels trust them more than any lantern.

![Hollow Bat 3d](previews/hollow_bat-3d.png)

[Blockbench project](hollow_bat.bbmodel) · [Individual add-on](hollow_bat.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

131 cubes · 67 bones · 256×256 atlas · [32×32 gallery icon](hollow_bat.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Hollow Bat night](previews/hollow_bat-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 7 clips

### All animations · 17 s

![hollow_bat full animation reel](previews/hollow_bat-all.gif)

summon → idle → fly ×4 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/hollow_bat-summon.gif) · 1.2 s · hold | [Idle](previews/hollow_bat-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![hollow_bat summon](previews/hollow_bat-summon.gif) | ![hollow_bat idle](previews/hollow_bat-idle.gif) |

| [Fly](previews/hollow_bat-fly.gif) · 0.6 s · loop | [Attack](previews/hollow_bat-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![hollow_bat fly](previews/hollow_bat-fly.gif) | ![hollow_bat attack](previews/hollow_bat-attack.gif) |

| [Ranged](previews/hollow_bat-ranged.gif) · 2.8 s · hold | [Hit](previews/hollow_bat-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![hollow_bat ranged](previews/hollow_bat-ranged.gif) | ![hollow_bat hit](previews/hollow_bat-hit.gif) |

[Death](previews/hollow_bat-death.gif) · 2.4 s · hold

![hollow_bat death](previews/hollow_bat-death.gif)

<!-- clips:end -->

## Combat and summoning

The bat folds its wings, drops back, dives forward and flares wide open for one bite.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Echo darts** · Paired bolts curve apart and converge in front of the caster.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

Every beat stretches the wings on the way down and folds wrist and fingers on the way up. The ears flick back on each downstroke.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:hollow_bat ~ ~ ~4
/event entity @e[type=modelling:hollow_bat,c=1] modelling:attack
/event entity @e[type=modelling:hollow_bat,c=1] modelling:ranged
/damage @e[type=modelling:hollow_bat,c=1] 1
/event entity @e[type=modelling:hollow_bat,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Hollow Bat front](previews/hollow_bat-front.png) | ![Hollow Bat back](previews/hollow_bat-back.png) | ![Hollow Bat left](previews/hollow_bat-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Hollow Bat right](previews/hollow_bat-right.png) | ![Hollow Bat top](previews/hollow_bat-top.png) | ![Hollow Bat bottom](previews/hollow_bat-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Hollow Bat texture](previews/hollow_bat-texture.png) | ![Hollow Bat icon](previews/hollow_bat-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
