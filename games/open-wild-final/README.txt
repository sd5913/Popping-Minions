Open index.html to play the illustrated prologue, chapter transitions, and epilogue.

Chapter integration
- Set the four URLs in chapters.js. For example, use ./chapters/ch01/index.html.
- Serve the directory on localhost or HTTPS for camera permissions. The parent asks once at Chapter 1. Each chapter implements its own gesture input and can request the camera when enabled.
- The player iframe receives { type: "open-wild:setup", cameraEnabled, chapter } on load.
- From the embedded chapter, signal completion:
  window.parent.postMessage({ type: "open-wild:complete", memories: [2] }, window.location.origin);
  The memory list is optional. Same-origin hosting is recommended.
- An empty chapter URL plays its transition for 2.35 seconds and continues automatically.
- Keyboard: Space advances dialogue; E touches the window or steps forward. There is also a clickable control for each action.
All four playable chapters (CH01, CH02, CH03 and CH04) are integrated.
CH02 is titled Someone Else's Pace.
Serve this folder over HTTP. For example, run python3 -m http.server 18761 --bind 127.0.0.1 here, then open http://127.0.0.1:18761/.
Windows: run Play.cmd with Python 3 installed and open http://127.0.0.1:18761. Keep the launcher window open while you play.
