# Crystal Snail

A slow, dignified snail under a real spiral shell. Basalt bands follow the violet whorls to a glowing heart, crystals rise along the rim, and the single big eye rides on a thick stalk.

Each crystal on the snail’s whorl marks a night it spent beside a Rift Cluster. The oldest snails carry enough to light their own path.

![Crystal Snail 3d](previews/crystal_snail-3d.png)

[Blockbench project](crystal_snail.bbmodel) · [Individual add-on](crystal_snail.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

115 cubes · 72 bones · 256×256 atlas · [32×32 gallery icon](crystal_snail.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Crystal Snail night](previews/crystal_snail-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 8 clips

### All animations · 20.95 s

![crystal_snail full animation reel](previews/crystal_snail-all.gif)

summon → idle → walk ×2 → run ×3 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/crystal_snail-summon.gif) · 1.2 s · hold | [Idle](previews/crystal_snail-idle.gif) · 5 s · loop |
|:---:|:---:|
| ![crystal_snail summon](previews/crystal_snail-summon.gif) | ![crystal_snail idle](previews/crystal_snail-idle.gif) |

| [Walk](previews/crystal_snail-walk.gif) · 1.4 s · loop | [Run](previews/crystal_snail-run.gif) · 0.8 s · loop |
|:---:|:---:|
| ![crystal_snail walk](previews/crystal_snail-walk.gif) | ![crystal_snail run](previews/crystal_snail-run.gif) |

| [Attack](previews/crystal_snail-attack.gif) · 2.5 s · hold | [Ranged](previews/crystal_snail-ranged.gif) · 2.8 s · hold |
|:---:|:---:|
| ![crystal_snail attack](previews/crystal_snail-attack.gif) | ![crystal_snail ranged](previews/crystal_snail-ranged.gif) |

| [Hit](previews/crystal_snail-hit.gif) · 0.5 s · hold | [Death](previews/crystal_snail-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![crystal_snail hit](previews/crystal_snail-hit.gif) | ![crystal_snail death](previews/crystal_snail-death.gif) |

<!-- clips:end -->

## Combat and summoning

The snail draws its eye down, lowers its shell and gathers its foot like a spring. Then it shoves forward and rams with the rim of the shell.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Shell shards** · The charges rise in staggered arcs and descend together across a broad front.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

A muscular wave runs along the foot from the tail to the head. The shell rocks a beat late and the eye sways on its stalk.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:crystal_snail ~ ~ ~4
/event entity @e[type=modelling:crystal_snail,c=1] modelling:attack
/event entity @e[type=modelling:crystal_snail,c=1] modelling:ranged
/damage @e[type=modelling:crystal_snail,c=1] 1
/event entity @e[type=modelling:crystal_snail,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Crystal Snail front](previews/crystal_snail-front.png) | ![Crystal Snail back](previews/crystal_snail-back.png) | ![Crystal Snail left](previews/crystal_snail-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Crystal Snail right](previews/crystal_snail-right.png) | ![Crystal Snail top](previews/crystal_snail-top.png) | ![Crystal Snail bottom](previews/crystal_snail-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Crystal Snail texture](previews/crystal_snail-texture.png) | ![Crystal Snail icon](previews/crystal_snail-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
