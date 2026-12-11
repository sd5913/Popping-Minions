# After the Fall · Chapter III

This standalone Three.js build contains the voiced V10 chapter. It can be played independently of the four-chapter game.

[Play the public build](https://after-the-fall-chapter-3.stillbaron3.chatgpt.site/)

## Run locally

Use Node.js 22.12 or later. Run these commands from this directory.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. Select **Enable Sound**, then **Enter the City**. Use **A/D** to change lanes, **Space** to jump or hold, **S** to duck, and **E** to interact. **Motion Controls** opens the camera tutorial and requires localhost or HTTPS.

To check the production build, run `npm run build` and `npm run preview`. Add `?voice=b` to the URL to hear the alternate dialogue takes.

## Runtime assets

- `public/art/` contains the scene textures and sprites.
- `public/audio/` contains the chapter voice clips used at runtime and the 60-second music loop. `voice-assets.json` maps game events to the uploaded voice takes.
- `public/vision/` contains the MediaPipe Hand Landmarker model and browser runtime.
