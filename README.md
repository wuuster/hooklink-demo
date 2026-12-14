# Hooklink tour

**Live demo:** https://wuuster.github.io/hooklink-demo/

Run `npm run deploy` to publish changes to it.

Run the 22 demos from a local server for the recording, including cookie persistence.
Use Node 22.13+ with npm.

    npm ci
    npm run dev

Open the local URL printed by Vite. To serve a production build instead, run `npm run build` and then:

    python3 -m http.server 4173 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:4173/ in your browser. The fullscreen button is at the top right. Use left and right arrows to cycle through slides. Press Escape to leave a text input before navigating, or use Next and Previous. Click a progress segment to jump to a demo. The restart icon remounts the example. Global and persisted values can survive a remount.

To jump straight to the render comparison, append #createSelectableContext to the URL.
The async examples simulate network latency locally. Code samples come from the demo sources.

Run npm run build and then node standalone.mjs to create dist and Hooklink.html. The standalone file can be opened directly, but cookie persistence requires a web server and local storage behavior can vary for local files.
When a cookie write fails, the language controls use a labeled local preview with a one-day expiry. The Code tab shows the real cookie example.
