# Pocket Worlds

Build an interactive header or footer with a single JavaScript module.

**[Try the live playground](https://pocketworld.akshittiwari.cv)** · [Akshit Tiwari](https://akshittiwari.cv)

Save `worlds.mjs` beside your HTML file and serve both over HTTP.

```html
<div id="banner" style="height: 240px"></div>
<script type="module">
  import { world } from './worlds.mjs';
  const view = world(document.querySelector('#banner'), { scene: 'coast' });
</script>
```

80 interactive headers and footers for portfolios and small sites. Vanilla JavaScript, no build step or external services.

## Pixel art, dither and ASCII

These scenes render locally in `worlds.mjs`. Give the host a height, then call `world` once. Use `play(false)` to pause and `destroy()` on unmount. For a quieter waterfall, disable the passing traffic and wildlife independently.

```js
import { world } from './worlds.mjs'

const view = world(document.querySelector('#banner'), {
  scene: 'falls', speed: 0.8, train: false, boat: false, wildlife: false
})
```

For an ASCII name, use `{ scene: 'terminal', text: 'Your name' }`. Include the name in accessible HTML too.

## Illustrated films

Choose **4K films** in the [gallery](https://pocketworlds.akshittiwari.cv/?scene=moonwater). Under **Get code**, download the selected MP4 alongside `cinema.mjs`. Serve both over HTTP. Seven eight-second films use procedurally animated scenery rendered at 3840 × 2160. The ten earlier six-second films combine enlarged panoramic artwork with UHD motion. All are silent.

Use `fall` (off, rain, snow, leaves, petals), `flight` (off, butterflies, swifts, dragonflies, fireflies) and `density` (0.5, 1, 2) for optional layers. Change them without restarting playback via `player.layers({fall:'off', flight:'swifts', density:1})`. These options apply to the player. MP4 files contain the base scene alone. Only the selected movie loads. Playback pauses offscreen and respects reduced motion.

```js
import { cinema } from './cinema.mjs'
const player = cinema(document.querySelector('#banner'), {
  scene: 'moonwater', edge: 'light', speed: 1, hue: 0
})
// On unmount call player.destroy()
```

Give the banner a height. Use `edge: 'full'` to omit the white fade. Wire a visible pause button to `player.play(false)` and resume with `player.play(true)`.

## Portfolio lettering

Try `signature` for a spring-loaded particle wordmark or `postcard` for a paper collage. For a drafting grid with an interactive lens, try `blueprint`. All three accept a custom `text` option. Use a display name or a few words. Provide real HTML text for screen readers and keep links accessible above the canvas.

```js
import { world } from './worlds.mjs'
const banner = world(document.querySelector('#banner'), {
  scene: 'signature', text: 'Your name', hue: 15
})
```

## Add a landscape

Save [worlds.mjs](./worlds.mjs) alongside your HTML. Serve both over HTTP or HTTPS.

```html
<div id="landscape" style="height:clamp(260px,32vw,540px)"></div>
<script type="module">
  import { world } from './worlds.mjs'
  const footer = world(document.querySelector('#landscape'), {
    scene: 'coast', seed: 7, speed: 1, hue: 0
  })
</script>
```

Keep navigation and important text outside this decorative layer. Give the host a definite height. Include a pause control for moving content, for example a button that calls `footer.play(footer.paused)`. With reduced motion enabled, the first frame stays still until you start playback.

| Scene | Interaction |
| --- | --- |
| coast | Trace ripples across the sunset |
| timber | Find fireflies around a dithered cabin |
| shoal | Steer a school of ASCII fish |
| prairie | Bend a meadow of wildflowers |
| metro | Change the angle of the rain |
| orbit | Scatter particles in planetary rings |
| relief | Raise a contour map |
| abyss | Attract drifting jellyfish |
| mesa | Guide hot air balloons |
| signal | Amplify a simulated waveform |
| embers | Part rising sparks |
| aurora | Bend the lights (Polar Silk) |
| tempest | Call down lightning (Storm Front) |
| tideline | Push back the tide (Tidal Lace) |
| eclipse | Slide the moon (Totality) |
| falls | Steer the spray under the railway bridge |
| supper | Swing the lanterns outside Midnight Ramen |
| beacon | Turn the light at Cape Ember |
| saturn | Tilt Cassini’s rings above the horizon |
| dunes | Guide a flock over the dunes |
| luna | Guide an ASCII moth |
| contour | Move the sun behind a landscape of glyphs |
| rally | Control the throttle (Salt Run) |
| pagoda | Scatter the petals (Vermilion) |
| mills | Turn up the wind (Low Country) |
| regatta | Heel the sails (Close Hauled) |
| chalet | Blow the snow (First Snow) |
| airshow | Pilot the plane (Skywriter) |
| viaduct | Change traffic speed (Rush Hour) |
| fair | Spin the wheel (Midway) |
| record | Guide the stylus (Side B) |
| keys | Play the keys (Ivory) |
| billiards | Break the rack (Corner Pocket) |
| pendula | Nudge the pendulums (Phase Shift) |
| rope | Pluck a cord (Tension) |
| mercury | Move the magnet (Quicksilver) |
| wax | Pull the wax (Lava Lamp) |
| fabric | Lift the fabric (Checkmate) |
| sand | Tilt the glass (Borrowed Time) |
| prism | Turn the prism (Kaleidoscope) |
| grove | Light up the fungi (Understory) |
| wings | Gather butterflies (Monarchs) |
| pond | Feed the koi (Stillwater) |
| silk | Stretch the web (Dewpoint) |
| seeds | Release the seeds (Wishful) |
| cavern | Scatter the bats (Nightfall) |
| cranes | Lead the cranes (Folded Flight) |
| terminal | Reveal a custom name in the falling characters |
| knot | Rotate the knot (Trefoil) |
| orrery | Fast-forward time (Clockwork) |
| arcade | Tap to jump (Jump Start) |
| press | Shift the plates (Offset) |
| chart | Connect the stars (Star Atlas) |
| glass | Move the light (Rose Window) |
| festival | Launch a firework (Encore) |
| signature | Brush the letters (Scattertype) |
| atlas | Spin the planet (Blue Marble) |
| hollow | Power the wheel (Mosswood Mill) |
| postcard | Move the cutouts (Paper Garden) |
| lanterns | Gather the floating lights (Paper Wishes) |
| ribbon | Shape moving filaments (Light Loom) |
| blueprint | Move the lens over a wordmark (Drafting Table) |

The embedded scenes are visual only, including the piano and waveform. Seeds vary details such as stars, foliage or particle positions. Pick a layout with `footer.remix(42)`, rotate colors in degrees with `footer.tint(-35)` or set a playback multiplier with `footer.pace(0.75)`. Canvas starts at display resolution up to 3840 pixels wide and can reduce its moving resolution after slow frames. Pausing restores the original resolution. Canvas animation sleeps offscreen and while the tab is hidden. Call `footer.destroy()` before removing the host.

## Railway

Save [railway.mjs](./railway.mjs) instead for the SVG train scene.

```js
import { railway } from './railway.mjs'
const train = railway(document.querySelector('#landscape'), {period:'gold'})
```

Use `train.play(false)` to pause, `train.play(true)` to resume, `train.seek(4)` to move four seconds into the 24-second loop and `train.destroy()` before unmounting. Switch lighting with `train.timeOfDay('day')`, `'gold'` or `'night'`. The scene crops horizontally in portrait layouts.

## More Open-Source Libraries by Akshit Tiwari

[Presence](https://presence.akshittiwari.cv) · [Blinkkin](https://blinkkin.akshittiwari.cv) · [Doodlekit](https://doodlekit.akshittiwari.cv) · [Chartcoal](https://chartcoal.akshittiwari.cv)  
[Decoupage](https://decoupage.akshittiwari.cv) · [Holofoil](https://holofoil.akshittiwari.cv) · [Keyart](https://keyart.akshittiwari.cv) · [Lunetta](https://lunetta.akshittiwari.cv)  
[Partenza](https://partenza.akshittiwari.cv) · [Penned](https://penned.akshittiwari.cv) · [Toran](https://toran.akshittiwari.cv)

[Explore the collection](https://akshittiwari.cv) · If this saved you time, drop a [⭐ on GitHub](https://github.com/AkshitTiwarii/pocket-worlds) or follow [@akshittiwarii](https://x.com/akshittiwarii).

[Canonical documentation](https://akshittiwari.cv/libraries/pocket-worlds) · [Community showcase](https://akshittiwari.cv/showcase)

## Attribution (Optional)

Visible credit is off by default. No backlink is required. Keep the MIT notice when redistributing code.

Pass `{ showCredit: true }` to world, railway or cinema in a positioned host. The scene removes the link on destroy.

## Colophon / Credit Snippet

```md
Built with [Pocket Worlds](https://akshittiwari.cv/libraries/pocket-worlds)
```

```html
Built with <a href="https://akshittiwari.cv/libraries/pocket-worlds">Pocket Worlds</a>
```
