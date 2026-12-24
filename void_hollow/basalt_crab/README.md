# Basalt Crab

A wide, stubborn crab like a walking slab of basalt. One pincer is huge, the other small, and a single eye peers out on a short stalk.

Crabs sort the pebbles in the dark pools under the ledges. The ones with the most crystals on their shells win the best rocks.

![Basalt Crab 3d](previews/basalt_crab-3d.png)

[Blockbench project](basalt_crab.bbmodel) · [Individual add-on](basalt_crab.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

139 cubes · 75 bones · 256×256 atlas · [32×32 gallery icon](basalt_crab.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Basalt Crab night](previews/basalt_crab-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 20.8 s

![basalt_crab full animation reel](previews/basalt_crab-all.gif)

summon → idle → walk ×3 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/basalt_crab-summon.gif) · 1.2 s · hold | [Idle](previews/basalt_crab-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![basalt_crab summon](previews/basalt_crab-summon.gif) | ![basalt_crab idle](previews/basalt_crab-idle.gif) |

| [Walk](previews/basalt_crab-walk.gif) · 0.8 s · loop | [Run](previews/basalt_crab-run.gif) · 0.4 s · loop |
|:---:|:---:|
| ![basalt_crab walk](previews/basalt_crab-walk.gif) | ![basalt_crab run](previews/basalt_crab-run.gif) |

| [Jump](previews/basalt_crab-jump.gif) · 0.5 s · hold | [Attack](previews/basalt_crab-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![basalt_crab jump](previews/basalt_crab-jump.gif) | ![basalt_crab attack](previews/basalt_crab-attack.gif) |

| [Ranged](previews/basalt_crab-ranged.gif) · 2.8 s · hold | [Hit](previews/basalt_crab-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![basalt_crab ranged](previews/basalt_crab-ranged.gif) | ![basalt_crab hit](previews/basalt_crab-hit.gif) |

[Death](previews/basalt_crab-death.gif) · 2.4 s · hold

![basalt_crab death](previews/basalt_crab-death.gif)

<!-- clips:end -->

## Combat and summoning

The crab raises both pincers high and wide, clacks them once, lunges and snaps them shut in front of its eye.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Pincer sparks** · Rift shards form a fan before spreading out in flight.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

Six legs step in alternating tripods. The shell stays low and level while the pincers sway against the steps.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:basalt_crab ~ ~ ~4
/event entity @e[type=modelling:basalt_crab,c=1] modelling:attack
/event entity @e[type=modelling:basalt_crab,c=1] modelling:ranged
/damage @e[type=modelling:basalt_crab,c=1] 1
/event entity @e[type=modelling:basalt_crab,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Basalt Crab front](previews/basalt_crab-front.png) | ![Basalt Crab back](previews/basalt_crab-back.png) | ![Basalt Crab left](previews/basalt_crab-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Basalt Crab right](previews/basalt_crab-right.png) | ![Basalt Crab top](previews/basalt_crab-top.png) | ![Basalt Crab bottom](previews/basalt_crab-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Basalt Crab texture](previews/basalt_crab-texture.png) | ![Basalt Crab icon](previews/basalt_crab-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
