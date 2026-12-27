# Pocket Worlds

Twelve interactive footers for portfolios and small sites. Vanilla JavaScript, no build step or external services.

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

Pick a layout with `footer.remix(42)`, rotate colors in degrees with `footer.tint(-35)` or set a playback multiplier with `footer.pace(0.75)`. Canvas animation sleeps offscreen and while the tab is hidden. Call `footer.destroy()` before removing the host.

## Railway

Save [railway.mjs](./railway.mjs) instead for the SVG train scene.

```js
import { railway } from './railway.mjs'
const train = railway(document.querySelector('#landscape'), {period:'gold'})
```

Use `train.play(false)` to pause, `train.play(true)` to resume, `train.seek(4)` to move four seconds into the 24-second loop and `train.destroy()` before unmounting. Switch lighting with `train.timeOfDay('day')`, `'gold'` or `'night'`. The scene crops horizontally in portrait layouts.
