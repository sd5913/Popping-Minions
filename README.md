<div align="center">

<img src="games/open-wild-final/art/backgrounds/Opening_Background.png" width="100%" alt="The Next Stop — The Open Wild">

# THE NEXT STOP — THE OPEN WILD

### 下一站是旷野

**A Narrative-Driven Motion Interaction Game**

SD5913 · Creative Programming · Group Project 2026

**Team Popping Minions**

[![Play Game](https://img.shields.io/badge/PLAY-GAME-527D62?style=for-the-badge)](https://sd5913.github.io/Popping-Minions/)
[![Platform](https://img.shields.io/badge/Platform-Web-526D82?style=for-the-badge)](#07-run-locally)
[![Interaction](https://img.shields.io/badge/Interaction-Motion-D49A63?style=for-the-badge)](#04-gameplay-and-interaction)

*Failure is not the end.*

</div>

---

## 01. About the Game

The Next Stop — The Open Wild is a narrative-driven interactive adventure designed for students and young adults experiencing academic pressure, uncertainty about the future, and sedentary lifestyles.

The story follows a young person who misses an important examination and unexpectedly enters a series of surreal worlds. Through encounters, movement, setbacks and discoveries, the player gradually learns that life does not have only one correct destination.

The game combines illustrated storytelling, motion-based interaction, environmental exploration and multiple visual styles.

> Important opportunities deserve our effort, but they do not define our entire lives.

## 02. Play the Game

### [Play on GitHub Pages](https://sd5913.github.io/Popping-Minions/)

This is the designated deployment URL for the final integrated browser build.

The final integrated browser build is now deployed on GitHub Pages.

For the best experience, use a desktop or laptop browser with a webcam. Camera access is optional.

## 03. The Journey

<table>
<tr>
<td width="50%">
<img src="games/open-wild-final/art/transitions/prologue.png" width="100%" alt="Prologue">
<h3>Prologue — The Departure</h3>
A missed examination becomes the beginning of an unexpected journey.
</td>
<td width="50%">
<img src="games/open-wild-final/art/transitions/ch01.png" width="100%" alt="Chapter 01">
<h3>CH01 — Avenue of Right Answers</h3>
Explore a world shaped by expectations, examinations and the pursuit of correct answers.
</td>
</tr>
<tr>
<td width="50%">
<img src="games/open-wild-final/art/transitions/ch02.png" width="100%" alt="Chapter 02">
<h3>CH02 — Beyond the City</h3>
Discover the idea that everyone moves at their own pace. Presented as an illustrated narrative transition in this release.
</td>
<td width="50%">
<img src="games/open-wild-final/art/transitions/ch03.png" width="100%" alt="Chapter 03">
<h3>CH03 — After the Fall</h3>
Find an alternative path after a setback and help rebuild a way forward.
</td>
</tr>
<tr>
<td width="50%">
<img src="games/open-wild-final/art/transitions/ch04.png" width="100%" alt="Chapter 04">
<h3>CH04 — The River Without a Course</h3>
Navigate a dreamlike river through paddling, exploration and encounters with uncertainty.
</td>
<td width="50%">
<img src="games/open-wild-final/art/transitions/epilogue.png" width="100%" alt="Epilogue">
<h3>Epilogue — The Next Step</h3>
Return to reality with a new understanding of failure, freedom and possibility.
</td>
</tr>
</table>

## 04. Gameplay and Interaction

| Design Feature | Player Experience |
| --- | --- |
| Narrative exploration | Discover the story through illustrated scenes, dialogue and chapter transitions. |
| Motion interaction | Use supported upper-body and hand gestures to interact with chapter environments. |
| Accessible input | Continue without camera access using the available alternative controls. |
| Non-punitive progression | Explore the possibility of moving forward after setbacks rather than treating failure as the end. |
| Memory collection | Discover meaningful memories throughout the journey. |
| Multisensory experience | Experience different visual styles, music, environmental sounds and voice dialogue. |

### Controls

- Press Space or click the on-screen controls to advance narrative dialogue.
- Press E for supported narrative interactions.
- Enable camera access when prompted to use supported motion controls.
- Follow the individual chapter tutorials for chapter-specific actions.
- Camera access requires HTTPS or localhost and browser permission.

## 05. Visual Design

The game uses different visual languages across its environments while maintaining a shared narrative direction.

Recurring visual elements include the protagonist's orange-red backpack, pathways extending into the distance, and circular imagery such as clocks, wheels, tunnels and water ripples.

<img src="games/open-wild-final/art/backgrounds/CH03_to_CH04.png" width="100%" alt="Illustrated chapter transition">

## 06. Technical Implementation

| Technology | Application |
| --- | --- |
| HTML5, CSS and JavaScript | Narrative interface and browser interaction |
| Vite | Chapter development and browser builds |
| Three.js | 3D game environments and rendering |
| MediaPipe | Supported camera-based gesture recognition |
| Blender | Environment modeling and visual asset development |
| iframe and postMessage | Chapter integration and completion communication |
| GitHub Actions | Automated checks and deployment |
| GitHub Pages | Public HTTPS game hosting |

The final integrated build combines a shared narrative interface with independently built chapter modules.

## 07. Run Locally

The final integrated browser build can be served directly without rebuilding the chapter modules.

Requirements: Git, Python 3 and a modern web browser.

~~~bash
git clone https://github.com/sd5913/Popping-Minions.git
cd Popping-Minions/games/open-wild-final
python3 -m http.server 18761 --bind 127.0.0.1
~~~

Open http://127.0.0.1:18761/ in your browser.

For Windows, the included Play.cmd launcher can also be used with Python 3 installed.

## 08. Repository Structure

| Directory | Description |
| --- | --- |
| [games/open-wild-final](games/open-wild-final/) | Final integrated browser build |
| [games/open-wild](games/open-wild/) | Earlier editable Vite and Three.js development version |
| [games/prototypes](games/prototypes/) | Early gameplay prototypes |
| [missed-this-stop](missed-this-stop/) | Earlier Canvas and MediaPipe game |
| [art-assets](art-assets/) | Blender source assets and visual development |
| [docs](docs/) | Design, technical and development documentation |
| [scrum](scrum/) | Project management and Scrum records |
| [.github/workflows](.github/workflows/) | Automated checks and deployment workflows |

## 09. Development Process and Project Management

The project developed from an initial Canvas interaction prototype into a multi-chapter narrative experience.

Development evidence and project management records are available below.

| Document | Link |
| --- | --- |
| Game concept | [GAME_CONCEPT.md](docs/GAME_CONCEPT.md) |
| Level design | [LEVEL_DESIGN.md](docs/LEVEL_DESIGN.md) |
| GitHub Project Board | [Popping Minions — Project Board](https://github.com/orgs/sd5913/projects/34) |
| Development progress | [PROGRESS.md](docs/PROGRESS.md) |
| Product backlog | [Product Backlog](scrum/product-backlog.md) |
| Team roles | [Roles and Contributions](scrum/roles.md) |
| Sprint records | [Scrum Documentation](scrum/) |
| Weekly sync | [Weekly Sync](scrum/weekly-sync.md) |
| Deployment | [DEPLOYMENT.md](docs/DEPLOYMENT.md) |
| Contribution workflow | [CONTRIBUTING.md](CONTRIBUTING.md) |

## 10. Team Contributions

| Team member | Role | Contributions |
| --- | --- | --- |
| Yichen Huang (Vivien) | Project Lead, Game Designer & Developer | Project planning, team coordination, narrative design, level planning, core gameplay design, technical guidance, motion-based interaction development, initial playable prototype, Chapter 04 visual design and game development, final game integration, testing, deployment, repository management and documentation. |
| Xie Yilin (Shally) | Narrative & Level Designer | Main storyline development, narrative structure, chapter writing, level planning, Chapter 02 environmental design and 3D asset development, chapter music and audio integration. |
| Yan Yan (Amy) | Narrative, Game & Interaction Developer | Narrative design, prologue and epilogue storytelling, design and development, visual concept development, core gameplay development, modular Vite runner, MediaPipe hand tracking, motion-based interaction and Chapter 03 design and development. |
| Duan Xiaoying (Ember) | Visual Designer & Game Developer | Visual concept development, Chapter 01 environmental design, 3D modelling, visual assets, Chapter 01 gameplay development, project merging, game integration and final release peer review. |

For detailed contributions and credits, see [Team Contributions and Credits](docs/CREDITS.md) and [Scrum Roles](scrum/roles.md).

## 11. Credits and AI Disclosure

AI tools supported concept exploration, visual development, programming, debugging and documentation.

Documented tools include ChatGPT, Codex, Jimeng AI and Doubao.

The team remains responsible for reviewing, adapting, integrating and testing the resulting materials.

See [Credits and AI Disclosure](docs/CREDITS.md) for the existing attribution records.

## 12. Earlier Versions

Earlier development versions are preserved as part of the project's iterative development history.

- [Open Wild v6 browser build](https://popping-minions-open-wild-v6.youmihh7702.chatgpt.site/)
- [Open Wild v6 GitHub Release](https://github.com/sd5913/Popping-Minions/releases/tag/open-wild-v6-chapter4-runner)
- [Missed This Stop — earlier 2D prototype](https://popping-minions.pages.dev/)
- [Original Canvas prototype](games/prototypes/early-canvas/)

## 13. Known Limitations

- Chapter 02 is presented as an illustrated transition rather than an independently playable chapter in the final integrated build.
- Camera-based interaction depends on browser compatibility, permissions and tracking conditions.
- Cross-browser testing and external user validation remain areas for further evaluation.
- The integrated release contains browser-ready chapter builds. Editable development sources and art assets are maintained separately.
- The final integrated release was merged through PR #22 and successfully deployed to GitHub Pages on 7 December 2026. Initial online playback was verified; broader browser compatibility and performance testing remain pending.
- Complete asset attribution and formal Scrum role confirmation remain subject to team review.

---

<div align="center">

**THE NEXT STOP — THE OPEN WILD**

There is more than one way forward.

SD5913 · Team Popping Minions · 2026

</div>
