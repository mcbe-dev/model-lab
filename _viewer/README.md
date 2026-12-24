# Model Lab

Run `npm ci` and `npm run playground` at the repository root. Open the local address printed by the server. The library uses idle previews or still images. Select a project, rotate with drag, pan with the secondary button, zoom with the wheel and scrub any animation. The **files** tab downloads the editable project, a GIF or a PNG. Use **motion** for clips and repeat counts, **inputs** for MoLang and seats, **view** for lighting and the floor, and **info** for project details.

The gallery and viewer share the [ParticleFX](https://mcbe-dev.github.io/particlefx/) layout and controls. Filter by collection or search by name. Previous, next and random stay within your results. Press Escape to return to the gallery. The [ParticleFX license](particlefx/LICENSE) covers the shared interface.

Run `npm run build:web` for a static site in `_build/.cache/playground`. Serve that directory over HTTP. Pushes to main publish [Model Lab](https://mcbe-dev.github.io/model-lab/) through GitHub Actions. Run `npm run test:web` for the viewer checks. The interface uses Google Fonts with local fallback fonts. Models and export tools are served locally. The URL fragment is the project path, for example `#meridian_vault/orrery_hound/orrery_hound.bbmodel`.

The library loads small PNG thumbnails first. Visible cards switch to their idle GIF after it loads.

## Playback

Animated models open on **ALL**. This uses the [shared reel order](../_motion/playlist.mjs), three transition ticks between clips and a six-tick hold at the end. Short loops under two seconds play two to five times by default. Expand **ALL · Repeat counts** to set one to five passes per clip. Changes apply to playback and export and persist per project in this browser. **Restore defaults** clears the overrides. The amber counter includes the current pass.

**Tracks** defaults to **Bedrock** when the resource pack is present. This reads the original bone tracks and uses the editor hierarchy. Choose **Project (.bbmodel)** for project tracks such as baked wheel turns. Controller variables absent from an isolated clip default to zero. A stationary wheel in a speed-driven clip can be intentional.

## Scene

The camera starts in **Perspective** with a 60-degree field of view across the shorter dimension. Switch to **Ortho** for the editor-style projection. Both preserve the centered square crop when exporting. **Emissive material** applies inverse-alpha emission on supported resource pack skins. Switch it off for a plain alpha-test comparison.

**Checkerboard floor** starts enabled. Each square measures one Minecraft block (16 × 16 model units) on the XZ plane at Y = 0. The central square spans −8 to +8 on both axes, centered on (0, 0) like the Blockbench Bedrock grid. Larger views add squares symmetrically. It leaves parts below ground visible. The switch is independent of the MoLang **On ground** input.

**Ambient brightness** is an experimental preview control. At 100% the original lighting is unchanged. Lower values reduce ambient and directional light together, leaving the emissive contribution and background color unchanged. This is a visual aid, not a Bedrock light-level simulation. Both scene controls affect GIF export. For a dark preview without the board, run `npm run gif -- quill_hedgehog idle ../glow.gif 384 --brightness=15 --no-floor`.

### Portal clipping

Void Hollow summon and death clips automatically use the resource pack's folded time maps. The viewer reads the signed per-face UVs and evaluates the mask controller's alpha expression at the animation clock. A double-sided depth pass discards samples below the threshold. The original body uses equal depth and the portal and effect bones draw last. Idle and other actions use normal depth testing. Canvas, PNG and GIF share the same draw path.

Opaque cutout particles draw before the actor. Blended and additive sprites draw after it and respect depth. This is a preview of the tested materials. It does not establish ordering for other graphics modes or devices.

## PNG and GIF downloads

With Chrome installed, run `npm run build:web` and then `node _viewer/chrome.test.mjs` to compare optimized downloads against the original PNG and GIF. Run `node _viewer/occlusion.test.mjs` for the Chrome depth and particle probe on both the canvas and multisampled export target. Set `PORTAL_CAPTURE` to an output directory to save the two middle poses at eight camera positions per model. Set `PORTAL_REFERENCE=1` as well to draw a separate diagnostic image with exact ground-plane clipping on the body. Both images use the same energy texture stage. This plane is only used in the test, never in the viewer or export path. Pass a deployed URL ending in a slash to the Chrome download test to check the published site.

**Current frame PNG** captures the current pose at the selected resolution. **Lossless optimization** runs on the device in a dedicated worker for each download. The [ParticleFX optimizer](particlefx/optimizer.js) uses jSquash OxiPNG and gifsicle with the [bundled codecs](particlefx/codecs.txt). Only a smaller file with identical decoded pixels and playback timing replaces the original. If verification fails or the worker is unavailable the original is downloaded.

## GIFs

Enable **Progress header** to add the current and next clip, remaining passes, elapsed times and both progress bars above the square image. Export renders offscreen while the preview stays still. The encoding progress bar is independent of this option.

Run `npm run gif -- orrery_hound ALL ../hound-all.gif 256 --header` to export the default sequence in a fresh browser. Omit `--header` for a square GIF.

Use **Export GIF** for the current camera, clip, speed, background, seat overlay and resolution. Exports use a square crop, 20 frames per second and a palette of up to 256 colors per frame. Identical holds share one encoded frame. The renderer samples absolute times. Only idle GIFs are copied to the site. Keep study files outside the source tree.

For unattended rendering, install Chromium with `npx playwright-core install chromium` or set `CHROME_PATH` to a compatible executable. Run `npm run gif -- orrery_hound howl ../howl.gif 384`. A project path can replace the model ID. The CLI launches the same page headlessly. The independent [encoder](gif.mjs) accepts a draw callback returning opaque RGBA bytes at the requested time.

## Measurement limits

Use `--editor`, `--ortho`, `--no-floor`, `--no-glow` and `--no-particles` independently when exporting from the CLI.

The viewer reads .bbmodel files directly and evaluates linear position, rotation and scale channels. Preview a hit or death by choosing the clip. Input sliders supply ground speed and head yaw to expressions. Ground contact and riding are independent booleans. Missing contact alone cannot distinguish falling, swimming or flying. See the [MoLang query reference](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/molangreference/examples/molangconcepts/queryfunctions).

Expand Rider positions for a seated reference figure. Coordinates are local offsets in blocks. The initial list comes from base rideable components where present. Edits persist per project in local browser storage. The mannequin approximates player dimensions. It does not simulate seat eligibility, mount controllers or rider animation.

## Fixed-camera measurements

Use the [field camera](camera.mjs) with the known actor transform, free camera and original crop in pixels. The test setup uses a 1920 × 1057 capture, focal lengths of 917.25 and 915.58 px, and an optical center of (960, 527.75). These calibration values apply only to this fixture. A normal orbit view is not aligned with a field capture. The yaw step applies to summoned actors only.

For an isolated comparison use the same pack skin and alpha test on both sides. Disable the board, emissive material, controllers, sounds, particles and rider overlay. Capture at floor(0.25 × ticks) and floor(0.65 × ticks). Bind animation time to the synchronized test property. Set elapsed lifetime to the same instant for procedural motion. Keep a blank background and a rest capture. Record foreground IoU for each decoded GIF and lossless game crop. Retain edge and empty flags in the aggregate. Run `node _viewer/parity.test.mjs` to check projection and track selection.

## Validation plan

1. Measure each selected clip on a fixed, AI-free Bedrock actor via background MCP. Sample the same 20 Hz ticks in Model Lab and its exported GIF. Compare world-space pivots and local axes independently from the silhouette. Use foreground intersection over union with a target of 0.97 per sampled pose. Record blank, clipped and occluded frames separately.
2. Replay measured inputs for ground speed, body yaw, head yaw and strafe. Compare straight, left and right motion. Add water, falling and flight tests independently of riding.
3. Test multiple seat offsets against real rider attachment points and add seat-specific orientation, steering and passenger pose controls.
4. Add event sequences for interrupted attacks, hit followed by death, recovery, dismounts, particles and sound cues. Verify blend timing and controller transitions against the game before claiming parity.

## Particle simulation

The web preview and GIF exporter share a deterministic particle clock. [ParticleFX](https://github.com/mcbe-dev/particlefx/tree/4c77b2832971b5dbfcffb1a141cc86a50d9a3398/web) supplies the [MIT-licensed engine](particlefx/LICENSE). The vendored engine.cjs is the upstream engine.js. Each particle cue starts at its animated locator. World-space emissions retain their birth transform, while local emitters follow the bone. Scrubbing backwards replays seeded emissions. Pack effects load their own textures, UV flipbooks, curves and materials. Built-in game effects use procedural approximations. No vanilla game textures are distributed.

Switch **Particles** off to compare geometry alone. Controller-driven effects outside the selected animation, runtime collision and game lighting require separate validation.

For Void Hollow entities using the energy texture array, the viewer samples the shared lighting cues and loads all 13 atlas levels. Nonzero alpha controls emissive strength. Transparent pixels remain cutouts. The web light model is approximate. The controlled game test covered Quill Hedgehog only.
