# Hollow Sentinel

A towering guardian assembled from the same stone as the Eye Reliquary. Its paired fists float free of the shoulder plates.

The Sentinel keeps its fists raised until it hears the right knock. Three taps from a Duskcap Bun are enough to let a crystal caravan past.

![Hollow Sentinel 3d](previews/hollow_sentinel-3d.png)

[Blockbench project](hollow_sentinel.bbmodel) · [Individual add-on](hollow_sentinel.mcaddon) · [Behavior pack](BP/) · [Resource pack](RP/) · [Void Hollow collection](../)

132 cubes · 60 bones · 320×256 atlas · [32×32 gallery icon](hollow_sentinel.png)

The [PixelFX motion sheets](../GUIDE.md) animate the portal surface and the charge around the muzzle. Violet vanilla dust drifts away from the shell. Animated locators carry camera-facing spell particles along the firing path.

### Low light

![Hollow Sentinel night](previews/hollow_sentinel-night.png)

Offline preview of the [shared emission mask](../GUIDE.md). The resource pack preserves the iris and violet accents in low light. Blockbench uses opaque editor colors.

<!-- clips:start -->

## Animation gallery · 8 clips

### All animations · 19.55 s

![hollow_sentinel full animation reel](previews/hollow_sentinel-all.gif)

summon → idle → walk ×2 → run ×3 → attack → ranged → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Summon](previews/hollow_sentinel-summon.gif) · 1.2 s · hold | [Idle](previews/hollow_sentinel-idle.gif) · 4 s · loop |
|:---:|:---:|
| ![hollow_sentinel summon](previews/hollow_sentinel-summon.gif) | ![hollow_sentinel idle](previews/hollow_sentinel-idle.gif) |

| [Walk](previews/hollow_sentinel-walk.gif) · 1.2 s · loop | [Run](previews/hollow_sentinel-run.gif) · 0.8 s · loop |
|:---:|:---:|
| ![hollow_sentinel walk](previews/hollow_sentinel-walk.gif) | ![hollow_sentinel run](previews/hollow_sentinel-run.gif) |

| [Attack](previews/hollow_sentinel-attack.gif) · 2.5 s · hold | [Ranged](previews/hollow_sentinel-ranged.gif) · 2.8 s · hold |
|:---:|:---:|
| ![hollow_sentinel attack](previews/hollow_sentinel-attack.gif) | ![hollow_sentinel ranged](previews/hollow_sentinel-ranged.gif) |

| [Hit](previews/hollow_sentinel-hit.gif) · 0.5 s · hold | [Death](previews/hollow_sentinel-death.gif) · 2.4 s · hold |
|:---:|:---:|
| ![hollow_sentinel hit](previews/hollow_sentinel-hit.gif) | ![hollow_sentinel death](previews/hollow_sentinel-death.gif) |

<!-- clips:end -->

## Combat and summoning

Both fists rise above the mask and slam into the floor together.

The physical attack holds its wind-up for 1.3 seconds before the strike. The separate ranged cast charges for 1.4 seconds.

**Gravestone lance** · Three rings align and channel a violet beam through the eye.

The death clip runs for 2.4 seconds. The pupil contracts as the upper and lower lids move together across the full width of the eye, leaving a horizontal violet line at 0.95 seconds. The energy markings keep their shape and flicker three times, growing dimmer until they go dark at 1 second. A rotating rift opens under the creature. The creature rises with its eye closed. The pupil expands as the eye opens and energy returns in five steps. The eye stays open at rest. The iris and energy markings dim gently and recover, flare at the peak of an attack and darken briefly on impact. Only the portal expands. Summon on a solid floor. The previews assume opaque ground at the entity origin. Midair and ledge views can reveal the part below the portal. A dying creature regains gravity, so a hovering body drops to the floor before it sinks.

## Movement

The sentinel counterbalances each heavy step with the opposite fist. Its feet stay close to the ground.

Movement responds to actual velocity. These studies have no autonomous pathfinding. Select a clip in the **motion** tab of [Model Lab](https://mcbe-dev.github.io/model-lab/). The in-game idle loops. Hit adds a flinch over the base motion. Death ends below the closed portal. The GIFs repeat for inspection.

## Test in Bedrock

Import either the standalone add-on or the combined collection. Enable both packs and commands in a test world. The manifests target Bedrock 1.21.90 or later.

```mcfunction
/summon modelling:hollow_sentinel ~ ~ ~4
/event entity @e[type=modelling:hollow_sentinel,c=1] modelling:attack
/event entity @e[type=modelling:hollow_sentinel,c=1] modelling:ranged
/damage @e[type=modelling:hollow_sentinel,c=1] 1
/event entity @e[type=modelling:hollow_sentinel,c=1] modelling:death
```

Wait for each animation to finish before starting another. The ranged effects use particle billboards. The final command plays the full death sequence before despawning. A natural kill plays the same full clip. A damage sensor turns the fatal hit into the death event, so the vanilla sideways fall and red flash never happen. The creature ignores further damage and cannot attack or cast while it dies. The damage command tests the hit reaction on the nearest matching entity. These are summonable animation studies with no natural spawning, target selection or outgoing damage.

## Six views at rest

| Front | Back | Left |
|:---:|:---:|:---:|
| ![Hollow Sentinel front](previews/hollow_sentinel-front.png) | ![Hollow Sentinel back](previews/hollow_sentinel-back.png) | ![Hollow Sentinel left](previews/hollow_sentinel-left.png) |
| **Right** | **Top** | **Bottom** |
| ![Hollow Sentinel right](previews/hollow_sentinel-right.png) | ![Hollow Sentinel top](previews/hollow_sentinel-top.png) | ![Hollow Sentinel bottom](previews/hollow_sentinel-bottom.png) |

## Texture and gallery icon

| Enlarged atlas | Enlarged icon |
|:---:|:---:|
| ![Hollow Sentinel texture](previews/hollow_sentinel-texture.png) | ![Hollow Sentinel icon](previews/hollow_sentinel-icon.png) |

Repeated parts share UV islands. The gallery icon is an independent project thumbnail. The images are offline renders. In-game appearance and behavior remain unverified.

Source generation and validation are shared across [Void Hollow](../). Preserve manual edits before running the generator.
