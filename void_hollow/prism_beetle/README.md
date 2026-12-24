# Prism Beetle

A heavy rhinoceros beetle with a high domed violet wing case and a broad basalt shield. One tall crystal horn sweeps forward from its brow and forks at the end.

Prism Beetles polish their horns against Rift Clusters. A beetle that catches the moonlight just right throws a violet band across the garden, and the moths gather in it.

![Prism Beetle 3d](previews/prism_beetle-3d.png)

[Blockbench project](prism_beetle.bbmodel) · [Individual add-on](prism_beetle.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

118 cubes · 71 bones · 256×256 atlas · [32×32 gallery icon](prism_beetle.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Prism Beetle night](previews/prism_beetle-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 9 clips

### All animations · 21.1 s

![prism_beetle full animation reel](previews/prism_beetle-all.gif)

summon → idle → walk ×3 → run ×5 → jump → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/prism_beetle-summon.gif) · 1.2 s · hold | [Idle](previews/prism_beetle-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![prism_beetle summon](previews/prism_beetle-summon.gif) | ![prism_beetle idle](previews/prism_beetle-idle.gif) |

| [Walk](previews/prism_beetle-walk.gif) · 0.9 s · loop | [Run](previews/prism_beetle-run.gif) · 0.4 s · loop |
|:---:|:---:|
| ![prism_beetle walk](previews/prism_beetle-walk.gif) | ![prism_beetle run](previews/prism_beetle-run.gif) |

| [Jump](previews/prism_beetle-jump.gif) · 0.5 s · hold | [Attack](previews/prism_beetle-attack.gif) · 2.5 s · hold |
|:---:|:---:|
| ![prism_beetle jump](previews/prism_beetle-jump.gif) | ![prism_beetle attack](previews/prism_beetle-attack.gif) |

| [Ranged](previews/prism_beetle-ranged.gif) · 2.8 s · hold | [Hit](previews/prism_beetle-hit.gif) · 0.5 s · hold |
|:---:|:---:|
| ![prism_beetle ranged](previews/prism_beetle-ranged.gif) | ![prism_beetle hit](previews/prism_beetle-hit.gif) |

[Death](previews/prism_beetle-death.gif) · 2.4 s · hold

![prism_beetle death](previews/prism_beetle-death.gif)

<!-- clips:end -->

## Combat and summoning

The beetle lowers its horn to the floor, scrapes the ground twice with a foreleg, charges and scoops the horn upwards.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Prism lance** · Three rings align and channel a violet beam through the eye.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

Six legs step in alternating tripods. The shell rocks only slightly.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:prism_beetle ~ ~ ~4
/event entity @e[type=modelling:prism_beetle,c=1] modelling:attack
/event entity @e[type=modelling:prism_beetle,c=1] modelling:ranged
/damage @e[type=modelling:prism_beetle,c=1] 1
/event entity @e[type=modelling:prism_beetle,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Prism Beetle front](previews/prism_beetle-front.png) | ![Prism Beetle back](previews/prism_beetle-back.png) | ![Prism Beetle left](previews/prism_beetle-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Prism Beetle right](previews/prism_beetle-right.png) | ![Prism Beetle top](previews/prism_beetle-top.png) | ![Prism Beetle bottom](previews/prism_beetle-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Prism Beetle texture](previews/prism_beetle-texture.png) | ![Prism Beetle icon](previews/prism_beetle-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
