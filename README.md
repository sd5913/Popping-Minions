# The Next Stop — Team Popping Minions

SD5913 Creative Programming · Group Project 2026

*The Next Stop* is a first-person narrative runner about a student who misses an important exam. Players change lanes, jump over obstacles and discover how a setback can open a different route. It is designed for students and young adults navigating academic pressure and uncertainty.

## Play The Open Wild

**[▶ Play The Open Wild — GitHub Pages](https://sd5913.github.io/Popping-Minions/)**

Version 6 will be available at this link after [PR #12](https://github.com/sd5913/Popping-Minions/pull/12) is merged and the GitHub Pages deployment succeeds. It includes the live Chapter 02 countryside, the Chapter 04 Blender backdrop, and performance adjustments for hand controls.

Select **Start game** for keyboard play or **Play with hand controls** to open the camera setup. Grant permission, centre one hand, select **Set hand centre**, then practise the four prompted actions. Select **Start with hand controls** to begin. The camera preview and the last recognised action appear across all four chapters. **Options & chapter replay** contains individual chapter replays and the reduced-shake setting.

| Action | Camera | Keyboard |
| --- | --- | --- |
| Change lane | Move your hand left, centre, or right to select a lane | A / D or Left / Right |
| Jump | Open palm | Space |
| Interact | Closed fist. Hold for bridge repair or boarding | E. Hold when prompted |
| Duck | Two-finger V sign | S |
| Pause | Use the on-screen pause button | Esc |

Choose **Start with keyboard** from the camera setup if you cannot use a camera. Select **Reduce screen shake** on the departure screen for a steadier view. An obstacle hit briefly slows the runner, adds a red edge effect and grants two seconds of protection. Your progress carries on.

**[Play Missed This Stop](https://popping-minions.pages.dev/)**, the earlier 2D Canvas runner with keyboard, pointer and optional webcam input.

The course deadline is **6 December 2026, 23:59 Hong Kong time**. Follow the Canvas instructions and submit the team repository URL. [Course brief](https://github.com/sd5913/pfad/blob/2026/assignments/group-project.md).

## Run locally

Install Git and Node.js 22.12 or later in the Node 22 series. To test the same build mode as GitHub Pages:

```bash
git clone https://github.com/sd5913/Popping-Minions.git
cd Popping-Minions/games/open-wild
npm ci
npm run build -- --base ./
npm run preview
```

Open the localhost URL printed by Vite. For a downloaded preview ZIP, extract the whole archive and run the included launcher. The launcher requires Python 3. Use the localhost URL it opens instead of double-clicking the game HTML. Camera access requires HTTPS or localhost. For the earlier 2D build, run `npm ci` and `npm run dev` inside `missed-this-stop/`.

## Repository guide

| Location | Contents |
| --- | --- |
| [Games and prototypes](games/) | [Open Wild](games/open-wild/) includes the Three.js runner, four chapter modules and browser-ready GLBs. See its [architecture notes](games/open-wild/src/ARCHITECTURE.md). The [original HTML prototype](games/prototypes/early-canvas/) is kept here for reference. |
| [Missed This Stop source](missed-this-stop/) | Canvas 2D runner and MediaPipe hand controls. |
| [Art assets](art-assets/) | Editable Blender sources and reference images for Chapters [01](art-assets/chapter-01-standard-answer-avenue/), [02](art-assets/chapter-02-countryside/) and [04](art-assets/chapter-04-ink-landscape/). The large Chapter 04 source downloads from [GitHub Releases](https://github.com/sd5913/Popping-Minions/releases/tag/chapter-04-scene-source). |
| [Design and progress](docs/) | [Game concept](docs/GAME_CONCEPT.md), [level design](docs/LEVEL_DESIGN.md), [development log](docs/PROGRESS.md) and [credits](docs/CREDITS.md). |
| [Scrum records](scrum/) | [Roles and contributions](scrum/roles.md), [Product Backlog](scrum/product-backlog.md), sprint records and weekly sync notes. |
| [Contributing](CONTRIBUTING.md) | Branch, PR and peer review workflow. |
| [Deployment](docs/DEPLOYMENT.md) | CI, preview links, production builds and credential handling. |

## Team and credits

Yichen Huang (Vivien) coordinated the project and contributed programming and visual development. Xie Yilin (Shally) led narrative and level design. Yan Yan (Amy) contributed to visual development, the Vite runner and MediaPipe input. Duan Xiaoying (Ember) contributed visual development and Chapter 01 environment art. See [contributions and Scrum roles](scrum/roles.md) and [full credits](docs/CREDITS.md).

Both apps use JavaScript, CSS and [Vite](https://vite.dev/). Open Wild uses [Three.js](https://threejs.org/) and Draco decoding for 3D assets. Missed This Stop uses Canvas. Both games use [MediaPipe Tasks Vision](https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer/web_js) for gesture recognition. Open Wild runs inference in a Web Worker and serves the model and WASM alongside the game. Environment source files use Blender. The project documents ChatGPT/Codex, Jimeng AI and Doubao in its [AI and asset credits](docs/CREDITS.md).

## Known limitations

- Open Wild's first visit downloads all four chapter models. Camera mode also loads its gesture model and WASM during departure setup.
- A browser smoke test verified same-page chapter switching and camera-worker initialization with a simulated camera. Real-hand accuracy, Chapter 03 performance on the demo device, and an uninterrupted manual playthrough remain to be verified.
- The Blender handoffs and playable GLB files are tracked separately. Check each scene's notes for texture portability and integration status.
