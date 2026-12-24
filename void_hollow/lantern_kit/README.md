# Lantern Kit

An obsidian fox with a blade-like ruff. A violet ember burns at the tip of its brush.

A kit dips its brush into a patch of glowing spores before setting out. Young Shardbacks follow that violet tip all the way to the shrine.

![Lantern Kit 3d](previews/lantern_kit-3d.png)

[Blockbench project](lantern_kit.bbmodel) · [Individual add-on](lantern_kit.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

109 cubes · 64 bones · 256×256 atlas · [32×32 gallery icon](lantern_kit.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Lantern Kit night](previews/lantern_kit-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 20.45 s

![lantern_kit full animation reel](previews/lantern_kit-all.gif)

summon → idle → walk ×4 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/lantern_kit-summon.gif) · 1.2 s · hold | [Idle](previews/lantern_kit-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![lantern_kit summon](previews/lantern_kit-summon.gif) | ![lantern_kit idle](previews/lantern_kit-idle.gif) |

| [Walk](previews/lantern_kit-walk.gif) · 0.7 s · loop | [Run](previews/lantern_kit-run.gif) · 0.45 s · loop |
|:---:|:---:|
| ![lantern_kit walk](previews/lantern_kit-walk.gif) | ![lantern_kit run](previews/lantern_kit-run.gif) |

| [Jump](previews/lantern_kit-jump.gif) · 0.5 s · hold | [Attack](previews/lantern_kit-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![lantern_kit jump](previews/lantern_kit-jump.gif) | ![lantern_kit attack](previews/lantern_kit-attack.gif) |

| [Ranged](previews/lantern_kit-ranged.gif) · 2.8 s · hold | [Hit](previews/lantern_kit-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![lantern_kit ranged](previews/lantern_kit-ranged.gif) | ![lantern_kit hit](previews/lantern_kit-hit.gif) |

[Death](previews/lantern_kit-death.gif) · 2.4 s · hold

![lantern_kit death](previews/lantern_kit-death.gif)

<!-- clips:end -->

## Combat and summoning

The kit leans back, lashes its brush and pounces with both front paws.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Foxfire** · The charges circle the eye and spiral forward in sequence.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

Diagonal steps turn into a gallop. The tail swings wide to balance the landing.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:lantern_kit ~ ~ ~4
/event entity @e[type=modelling:lantern_kit,c=1] modelling:attack
/event entity @e[type=modelling:lantern_kit,c=1] modelling:ranged
/damage @e[type=modelling:lantern_kit,c=1] 1
/event entity @e[type=modelling:lantern_kit,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Lantern Kit front](previews/lantern_kit-front.png) | ![Lantern Kit back](previews/lantern_kit-back.png) | ![Lantern Kit left](previews/lantern_kit-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Lantern Kit right](previews/lantern_kit-right.png) | ![Lantern Kit top](previews/lantern_kit-top.png) | ![Lantern Kit bottom](previews/lantern_kit-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Lantern Kit texture](previews/lantern_kit-texture.png) | ![Lantern Kit icon](previews/lantern_kit-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
