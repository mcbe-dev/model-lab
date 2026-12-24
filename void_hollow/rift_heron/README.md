# Rift Heron

A tall heron on stilt legs, wrapped in folded wings like a cloak. Its long neck rests in an S behind a dagger beak, and two dark plumes trail from its violet cap.

Herons stand in the dark pools for hours, waiting for a falling crystal to ripple the water. Their stilt legs never seem to get wet.

![Rift Heron 3d](previews/rift_heron-3d.png)

[Blockbench project](rift_heron.bbmodel) · [Individual add-on](rift_heron.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

106 cubes · 71 bones · 256×256 atlas · [32×32 gallery icon](rift_heron.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Rift Heron night](previews/rift_heron-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 22 s

![rift_heron full animation reel](previews/rift_heron-all.gif)

summon → idle → walk ×2 → run ×4 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/rift_heron-summon.gif) · 1.2 s · hold | [Idle](previews/rift_heron-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![rift_heron summon](previews/rift_heron-summon.gif) | ![rift_heron idle](previews/rift_heron-idle.gif) |

| [Walk](previews/rift_heron-walk.gif) · 1.4 s · loop | [Run](previews/rift_heron-run.gif) · 0.7 s · loop |
|:---:|:---:|
| ![rift_heron walk](previews/rift_heron-walk.gif) | ![rift_heron run](previews/rift_heron-run.gif) |

| [Jump](previews/rift_heron-jump.gif) · 0.5 s · hold | [Attack](previews/rift_heron-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![rift_heron jump](previews/rift_heron-jump.gif) | ![rift_heron attack](previews/rift_heron-attack.gif) |

| [Ranged](previews/rift_heron-ranged.gif) · 2.8 s · hold | [Hit](previews/rift_heron-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![rift_heron ranged](previews/rift_heron-ranged.gif) | ![rift_heron hit](previews/rift_heron-hit.gif) |

[Death](previews/rift_heron-death.gif) · 2.4 s · hold

![rift_heron death](previews/rift_heron-death.gif)

<!-- clips:end -->

## Combat and summoning

The heron takes one slow step, draws its neck back into a tight S, then spears forward and down with the long beak and swallows with its head raised.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Beak lance** · Three rings align and channel a violet beam through the eye.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

Slow, high steps on the stilt legs. The toes fold in the air, and the head stays still in space until the neck glides forward again.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:rift_heron ~ ~ ~4
/event entity @e[type=modelling:rift_heron,c=1] modelling:attack
/event entity @e[type=modelling:rift_heron,c=1] modelling:ranged
/damage @e[type=modelling:rift_heron,c=1] 1
/event entity @e[type=modelling:rift_heron,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Rift Heron front](previews/rift_heron-front.png) | ![Rift Heron back](previews/rift_heron-back.png) | ![Rift Heron left](previews/rift_heron-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Rift Heron right](previews/rift_heron-right.png) | ![Rift Heron top](previews/rift_heron-top.png) | ![Rift Heron bottom](previews/rift_heron-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Rift Heron texture](previews/rift_heron-texture.png) | ![Rift Heron icon](previews/rift_heron-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
