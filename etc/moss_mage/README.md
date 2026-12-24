# Moss Mage

A four-footed woodland monster casts spells through a floating yellow TNT orb. The crooked violet hat, gold star eyes and turquoise scarf make the caster easy to spot among trees. The orb stays with the mage and never destroys terrain.

![Textured Moss Mage](previews/moss_mage-3d.png)

[Bedrock add-on](moss_mage.mcaddon) · [Editable Blockbench model](moss_mage.bbmodel) · [Resource pack](RP/) · [Behavior pack](BP/)

<!-- clips:start -->

## Animation gallery · 12 clips

### All animations · 21.5 s

![moss_mage full animation reel](previews/moss_mage-all.gif)

idle → walk ×3 → run ×5 → jump → attack → defense → defense idle → defense attack → defense end → healing → hit → death

The amber count includes the current pass and drops after each loop. The left timer and mint bar cover the whole segment. The right timer and violet bar track the full reel, including short blends and a final hold.

### Individual clips

Select a clip name for the full-size GIF. Previews repeat. The labels show in-game playback. A held clip keeps its last pose until the state changes.

| [Idle](previews/moss_mage-idle.gif) · 2 s · loop | [Walk](previews/moss_mage-walk.gif) · 0.8 s · loop |
|:---:|:---:|
| ![moss_mage idle](previews/moss_mage-idle.gif) | ![moss_mage walk](previews/moss_mage-walk.gif) |

| [Run](previews/moss_mage-run.gif) · 0.5 s · loop | [Jump](previews/moss_mage-jump.gif) · 0.5 s · hold |
|:---:|:---:|
| ![moss_mage run](previews/moss_mage-run.gif) | ![moss_mage jump](previews/moss_mage-jump.gif) |

| [Attack](previews/moss_mage-attack.gif) · 2 s · hold | [Defense](previews/moss_mage-defense.gif) · 2 s · hold |
|:---:|:---:|
| ![moss_mage attack](previews/moss_mage-attack.gif) | ![moss_mage defense](previews/moss_mage-defense.gif) |

| [Defense idle](previews/moss_mage-defense_idle.gif) · 2 s · loop | [Defense attack](previews/moss_mage-defense_attack.gif) · 2 s · hold |
|:---:|:---:|
| ![moss_mage defense_idle](previews/moss_mage-defense_idle.gif) | ![moss_mage defense_attack](previews/moss_mage-defense_attack.gif) |

| [Defense end](previews/moss_mage-defense_end.gif) · 0.8 s · hold | [Healing](previews/moss_mage-healing.gif) · 2 s · hold |
|:---:|:---:|
| ![moss_mage defense_end](previews/moss_mage-defense_end.gif) | ![moss_mage healing](previews/moss_mage-healing.gif) |

| [Hit](previews/moss_mage-hit.gif) · 0.4 s · hold | [Death](previews/moss_mage-death.gif) · 0.95 s · hold |
|:---:|:---:|
| ![moss_mage hit](previews/moss_mage-hit.gif) | ![moss_mage death](previews/moss_mage-death.gif) |

<!-- clips:end -->

## Try it

Import the add-on, enable both packs in a test world and summon the mage with commands enabled. The manifests target Bedrock 1.21.90 with @minecraft/server 2.0.0.

~~~mcfunction
/summon modelling:moss_mage ~ ~ ~5
~~~

Use Survival or Adventure within 12 blocks. The mage starts with 28 health and cycles through attack, defense, attack and healing. Damage it before the fourth cast to see healing. At full health it attacks instead. A wall or a move out of range before impact interrupts damage. The model is 2.25 blocks tall including the hat, with a 0.85 × 2 block collision box.

## Spells

The fire bolt deals 5 points of magic damage. Defense grants Resistance II for 5 seconds. Healing restores up to 6 health.

The orb drifts gently at rest. During a cast it draws back, pulses at release and eases to rest; the hat follows the caster a beat later. Attack and healing still take effect at tick 16. The bolt shows the casting direction. The [server script](BP/scripts/main.js) checks the target and line of sight independently of the animated bolt.

### Three-way defense

![Summon, guarded idle, guarded attack and release](previews/moss_mage-defense_cycle.gif)

The front shield and two rear shields face outward at 120° intervals. Resistance II applies in every direction from 1.0 to 6.0 seconds. The three shields are visual indicators of damage reduction. They have no projectile collision.

| Time from cast | Clip | Motion |
| --- | --- | --- |
| 0–2 s | `defense` | All three shields grow in place from their own centers. |
| 2–4 s | `defense_idle` | The shields orbit the mage once every two seconds, facing outward and staying 120° apart. |
| 4–6 s | `defense_attack` | The formation expands as the bolt fires. Without a visible target, guarded idle continues. |
| 6–6.8 s | `defense_end` | Resistance ends. All three shields shrink to their centers together. |

[Ward keyframes](wards.mjs) use a common resting pose at clip boundaries. The GIFs repeat for review. Only guarded idle loops during the defense sequence in game.

## Movement and reactions

The movement layer adds diagonal steps or a quicker trot to the current spell. The mage tucks its paws when airborne. Hits rock the hat and orb slightly later than the coat. Death stops locomotion, hides the spell pieces and tips the caster onto its side at full size. The orb drops and bounces once. The previews layer movement or hit over idle. Model Lab can inspect each clip separately.

## Views

| Front | Back | Left |
| --- | --- | --- |
| ![Front](previews/moss_mage-front.png) | ![Back](previews/moss_mage-back.png) | ![Left](previews/moss_mage-left.png) |
| Right | Top | Bottom |
| ![Right](previews/moss_mage-right.png) | ![Top](previews/moss_mage-top.png) | ![Bottom](previews/moss_mage-bottom.png) |

| [128 × 72 atlas](RP/textures/entity/moss_mage.png) | [16 × 16 pack icon](moss_mage.png) |
| --- | --- |
| ![Enlarged texture](previews/moss_mage-texture.png) | ![Enlarged icon](previews/moss_mage-icon.png) |

## Pixel art

[paint.mjs](paint.mjs) holds the material palettes, pixel patterns and separate icon. The moss forms overlapping fans. Broad diagonal folds follow the hat, the scarf shades the robe and short highlights pick out the gold fittings. The orb keeps a finer grid so the TNT lettering stays legible. The [Mojang samples](https://github.com/Mojang/bedrock-samples/tree/main/resource_pack/textures) supplied color references for cloth, moss and paper. The pack contains original artwork.

## Rebuild and verify

Run `npm ci` at the repository root. Run `npm run build` and `npm test` here with Node.js 22 or later. [build.mjs](build.mjs) regenerates the model, packs and archive. Preserve manual Blockbench changes separately before rebuilding. Each paw has its own moss pattern. Repeated spell pieces share UVs. The small orb uses negative inflation to fit the lettering.

The saved model passed Blockbench validation. Offline checks cover embedded texture bytes, pack contents, animation references, sampled bounds, GIF decoding and timing, and simulated casts. The previews use an offline renderer. In-game loading, targeting, timing and graphics remain unverified.

[Standalone packs](../) · [All themes](../../README.md)
