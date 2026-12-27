# Pocket Worlds
A miniature animated railway for websites. First scene preview, no dependencies.

Copy railway.mjs next to your HTML and serve both over HTTP.

    <div id="scene" style="height:450px"></div>
    <script type="module">
      import { railway } from './railway.mjs'
      const train = railway(document.querySelector('#scene'), {period:'gold'})
    </script>

Use train.play(false) to pause, train.play(true) to resume, train.seek(4) to move four seconds into the 24-second loop and train.destroy() before unmounting. Switch lighting with train.timeOfDay('day'), 'gold' or 'night'. Reduced motion starts the scene paused. The SVG crops horizontally in portrait layouts.
