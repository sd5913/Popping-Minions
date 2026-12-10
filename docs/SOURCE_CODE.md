# Source Code and Technical Delivery

> **Latest delivery update — 11 December 2026**
>
> The latest integrated browser build contains four playable
> chapters: CH01, CH02, CH03 and CH04, together with the
> prologue and epilogue.
>
> CH02 is now titled **Someone Else's Pace** and is integrated
> as a playable cycling chapter.
>
> The four-chapter build was supplied on 10 December 2026
> and passed 12 local manual acceptance checks on
> 11 December 2026, as reported by the project lead.
>
> Earlier records describing three playable chapters and a
> CH02 narrative transition refer to the 7 December release.
> They are retained as historical development evidence.
>
> This is a post-deadline update. GitHub Pages deployment
> of the latest repository build remains pending.


## The Next Stop — The Open Wild

SD5913 Group Project
School of Design, The Hong Kong Polytechnic University

Documentation consolidated on 9 December 2026.

This document provides a navigation index for the final integrated game,
editable development source code, independent chapter projects,
technical architecture, runtime assets and available art source files.

It distinguishes development source from production bundles and does not
claim that every final chapter bundle has been reproduced from the
identified development commits.

## 1. Final Integrated Release

| Resource | Location |
| --- | --- |
| Public game | [Play The Open Wild](https://sd5913.github.io/Popping-Minions/) |
| Final integrated directory | [games/open-wild-final](../games/open-wild-final/) |
| Integration commit | [2b73e5b](https://github.com/sd5913/Popping-Minions/commit/2b73e5b) |
| Final release PR | [PR #22](https://github.com/sd5913/Popping-Minions/pull/22) |
| Deployment documentation | [DEPLOYMENT.md](DEPLOYMENT.md) |
| Repository homepage | [Popping Minions](https://github.com/sd5913/Popping-Minions) |

The final integrated release contains an illustrated prologue,
four playable chapters
and an epilogue.

The repository URL was submitted through Canvas on 6 December 2026.
The final integration was merged and deployed on 7 December 2026
in Hong Kong time.

These are separate delivery milestones.

### Final chapter configuration

| Scene | Final delivery status |
| --- | --- |
| Prologue | Illustrated interactive narrative |
| CH01 — Avenue of Right Answers | Integrated playable chapter |
| CH02 — Someone Else's Pace | Playable cycling chapter |
| CH03 — After the Fall | Integrated playable chapter |
| CH04 — The River Without a Course | Integrated playable chapter |
| Epilogue | Illustrated interactive narrative |

The independent Chapter 02 development project remains accessible
as development evidence. It is not a fully playable chapter in
the final integrated release.

## 2. Source Code Map

| Component | Resource | Classification |
| --- | --- | --- |
| Final parent framework | [open-wild-final](../games/open-wild-final/) | Editable framework and runtime assets |
| Early Canvas prototype | [early-canvas](../games/prototypes/early-canvas/index.html) | Editable prototype |
| Modular runner | [missed-this-stop](../missed-this-stop/) | Editable development project |
| Modular Open Wild game | [open-wild/src](../games/open-wild/src/) | Editable development source |
| CH01 development | [Chapter 1 modules](../games/open-wild/src/chapters/chapter1/) | Earlier editable source |
| CH01 updated package | [Commit f208a23](https://github.com/sd5913/Popping-Minions/commit/f208a23) | Updated package evidence |
| CH02 standalone | [Source at eb3af71](https://github.com/sd5913/Popping-Minions/tree/eb3af71/games/CH02-Countryside) | Editable development project |
| CH03 standalone | [Source at 2c1e4ff](https://github.com/sd5913/Popping-Minions/tree/2c1e4ff/games/demos/chapter-03-after-the-fall) | Editable development project |
| CH04 standalone | [Source at 74400b2](https://github.com/sd5913/Popping-Minions/tree/74400b2/games/CH04-River) | Editable development project |
| Environment art | [Art asset index](../art-assets/) | Art source and runtime asset index |

Historical development projects are retained separately to preserve
their original development context.

They should not be merged into the final release merely to consolidate
documentation.

## 3. Final Integration Architecture

The final game uses a static parent application that coordinates
the narrative sequence and embedded chapter applications.

```text
GitHub Pages
    |
    +-- games/open-wild-final/
        |
        +-- index.html
        +-- style.css
        +-- game.js
        +-- chapters.js
        +-- chapter-camera.js
        |
        +-- Illustrated prologue
        +-- CH01 iframe application
        +-- CH02 playable cycling chapter
        +-- CH03 iframe application
        +-- CH04 iframe application
        +-- Illustrated epilogue
```

### Parent application

| File | Technical responsibility |
| --- | --- |
| [index.html](../games/open-wild-final/index.html) | Application entry and interface structure |
| [game.js](../games/open-wild-final/game.js) | Parent game and narrative progression |
| [chapters.js](../games/open-wild-final/chapters.js) | Chapter configuration and entry URLs |
| [chapter-camera.js](../games/open-wild-final/chapter-camera.js) | Camera coordination |
| [style.css](../games/open-wild-final/style.css) | Parent application presentation |
| [README.txt](../games/open-wild-final/README.txt) | Integration and local operation instructions |
| [Play.cmd](../games/open-wild-final/Play.cmd) | Windows local launcher |

### Chapter communication

The parent application sends a setup message to an embedded chapter.

```js
{
  type: "open-wild:setup",
  cameraEnabled,
  chapter
}
```

An embedded chapter can signal completion using the documented
same-origin communication interface.

```js
window.parent.postMessage(
  {
    type: "open-wild:complete",
    memories: [2]
  },
  window.location.origin
);
```

The memory list is optional.

An empty chapter URL triggers an illustrated transition lasting
2.35 seconds before progression continues.

The parent requests camera permission at Chapter 01. Individual
chapters implement their own gesture input and may request camera
access when enabled.

Localhost or HTTPS is required for the documented camera workflow.

### Runtime chapter entry points

- [CH01 runtime](../games/open-wild-final/chapters/ch01/index.html)
- [CH03 runtime](../games/open-wild-final/chapters/ch03/index.html)
- [CH04 runtime](../games/open-wild-final/chapters/ch04/index.html)

The hashed JavaScript and CSS files in these chapter directories
are production build artifacts.

They are not presented as equivalent to the original editable
development projects.

## 4. Earlier Modular Development Architecture

Before the final iframe-based integration, the team developed
a modular browser game and reusable runner.

### Early Canvas prototype

[Prototype source](../games/prototypes/early-canvas/index.html)

The early prototype established the interaction direction:

- Three-lane movement.
- Forward progression.
- Jumping and obstacles.
- Collision feedback.
- Alternative progression rather than mandatory failure.

The development history is recorded in [PROGRESS.md](PROGRESS.md).

### Missed This Stop modular runner

[Editable project](../missed-this-stop/)

| Source directory | Responsibility |
| --- | --- |
| src/core/ | Game and scene management |
| src/controls/ | Input controllers and adapters |
| src/rendering/ | First-person rendering |
| src/systems/ | Movement and collision systems |
| src/chapters/ | Chapter configuration |
| src/ui/ | Heads-up display |

Key source files include:

- Game.js
- SceneManager.js
- InputManager.js
- InputAdapter.js
- HandController.js
- MovementSystem.js
- CollisionSystem.js
- FirstPersonRenderer.js
- HUD.js

FaceController.js and PoseController.js also exist in the
development source. Their presence does not establish that these
input methods were enabled in the final release.

Development evidence:

- [PR #6 — Modular runner prototype](https://github.com/sd5913/Popping-Minions/pull/6)
- [PR #7 — Hand tracking integration](https://github.com/sd5913/Popping-Minions/pull/7)

### Modular Open Wild game

[Editable source](../games/open-wild/src/)

| Source | Responsibility |
| --- | --- |
| main.js | Application entry |
| audio.js | Shared audio |
| engine/index.js | Shared game engine |
| chapters/index.js | Chapter registration |
| chapters/chapter1/ | Chapter 01 modules |
| chapters/chapter2/ | Chapter 02 modules |
| chapters/chapter3/ | Chapter 03 modules |
| chapters/chapter4/ | Chapter 04 modules |
| chapters/prologue/ | Prologue module |
| hand-worker.js | Hand tracking worker |
| journey-camera.js | Camera coordination |

The [architecture proposal](../games/open-wild/src/ARCHITECTURE.md)
describes a reusable engine, chapter data, scene builders,
chapter-specific hooks and persistent progression state.

The proposal includes inventory, collected items, dialogue state,
routes and memory state across chapters.

The architecture document is a design and development reference.
Not every proposed file, interface or regression-test target
has been independently verified in the final implementation.

## 5. Chapter-Level Editable Source

### CH01 — Avenue of Right Answers

Chapter development and visual design:
Duan Xiaoying (Ember), with shared team contributions.

Earlier editable source:

- [chapter1.js](../games/open-wild/src/chapter1.js)
- [Chapter 1 module directory](../games/open-wild/src/chapters/chapter1/)
- [Chapter 1 data](../games/open-wild/src/chapters/chapter1/data.js)
- [Chapter 1 builders](../games/open-wild/src/chapters/chapter1/builders.js)

Additional development evidence:

- [Updated Chapter 1 package commit f208a23](https://github.com/sd5913/Popping-Minions/commit/f208a23)
- [Chapter 1 package branch](https://github.com/sd5913/Popping-Minions/tree/codex/open-wild-chapter1-package)
- [Sunrise scene refinement PR #15](https://github.com/sd5913/Popping-Minions/pull/15)
- [Final runtime](../games/open-wild-final/chapters/ch01/)

The earlier editable modules and updated package are available.

The exact editable project used to generate the final CH01
runtime bundle remains to be confirmed.

### CH02 — Someone Else's Pace

Chapter development and environment design:
Xie Yilin (Shally), with shared team contributions.

Standalone project:

[games/CH02-Countryside at eb3af71](https://github.com/sd5913/Popping-Minions/tree/eb3af71/games/CH02-Countryside)

| File | Development responsibility |
| --- | --- |
| main.js | Application lifecycle and interface |
| controls.js | Movement and semantic input |
| scene.js | Three.js scene and camera |
| handlebars.js | Bicycle handlebar-related implementation |
| obstacles.js | Obstacle implementation |
| obstacle-data.js | Obstacle configuration |
| flowers.js | Environmental flower generation |
| fences.js | Countryside fences |
| village.js | Village environment |
| Asset_Sources.md | Asset source documentation |
| INTEGRATION.md | Integration notes |
| PROGRESS.md | Development and verification records |

The standalone README documents an earlier environment and
movement prototype.

Subsequent development records include bicycle interaction,
obstacles and countryside refinements.

These development increments should be distinguished from the
7 December release, where CH02 was an illustrated transition. CH02 is playable in the latest four-chapter build.

The independent project has not been rebuilt during this
documentation audit.

### CH03 — After the Fall

Chapter development, narrative and interaction:
Yan Yan (Amy), with shared team contributions.

Standalone voiced V10 project:

[games/demos/chapter-03-after-the-fall at 2c1e4ff](https://github.com/sd5913/Popping-Minions/tree/2c1e4ff/games/demos/chapter-03-after-the-fall)

| File | Development responsibility |
| --- | --- |
| src.js | Main chapter implementation |
| gestures.js | Gesture interaction |
| pose.js | Motion-related processing |
| tracking-worker.js | Tracking worker |
| architecture.js | Architectural scene elements |
| road.js | Road environment |
| obstacles.js | Obstacle implementation |
| relief.js | Relief-related scene implementation |
| scene.js | Scene construction |
| audio.js | Audio integration |
| voice-assets.json | Voice asset mapping |
| package.json | Dependencies and build scripts |
| package-lock.json | Dependency lockfile |

The standalone README describes keyboard controls,
camera-based motion interaction, voice clips,
music and scene assets.

Development reference:

- [Voiced Chapter III PR #21](https://github.com/sd5913/Popping-Minions/pull/21)
- [Standalone public preview](https://after-the-fall-chapter-3.stillbaron3.chatgpt.site/)
- [Final runtime](../games/open-wild-final/chapters/ch03/)

The public preview URL is retained from the chapter README.
Its current availability was not independently checked in this audit.

The precise build relationship between the standalone V10
source and the final integrated bundle remains to be verified.

### CH04 — The River Without a Course

Chapter designer and developer:
Yichen Huang (Vivien).

The standalone project uses the earlier chapter title
"The River Without a Channel".

[games/CH04-River at 74400b2](https://github.com/sd5913/Popping-Minions/tree/74400b2/games/CH04-River)

| File | Development responsibility |
| --- | --- |
| main.js | Core chapter implementation |
| river-motion.js | Motion-control implementation |
| river-motion-tutorial.js | Interactive motion tutorial |
| river-audio.js | Audio implementation |
| index.html | Chapter entry |
| style.css | Chapter interface styling |
| vite.config.js | Development and production configuration |
| package.json | Dependencies and build scripts |
| package-lock.json | Dependency lockfile |
| README.md | Technical and gameplay documentation |

The standalone chapter README records the following features:

- Real-time 3D river environment.
- First-person paper boat experience.
- Upper-body motion control.
- Five-stage interactive motion tutorial.
- Three-lane navigation.
- Keyboard fallback.
- Floating flowers and river obstacles.
- Vortices and water currents.
- Narrative interaction with the Fox Traveler.
- Memory fragments M07 and M08.
- Music, sound effects and character voice acting.
- Pause, restart and chapter completion.

These are documented standalone development features.
The exact correspondence of each feature to the final
integrated runtime requires build-level verification.

Development evidence:

- [520adfe — Standalone river implementation](https://github.com/sd5913/Popping-Minions/commit/520adfe)
- [74400b2 — Standalone deployment configuration](https://github.com/sd5913/Popping-Minions/commit/74400b2)
- [Final CH04 runtime](../games/open-wild-final/chapters/ch04/)
- [Editable Blender scene release](https://github.com/sd5913/Popping-Minions/releases/tag/chapter-04-scene-source)

The standalone README records local development testing,
a production build and local subdirectory deployment testing.

It also records standalone online deployment verification
as pending.

The successful deployment of the final integrated game
does not independently establish the availability of the
separate standalone deployment.

## 6. Motion Interaction and Input Architecture

Motion interaction was explored through several development
increments rather than one unchanged implementation.

| Development component | Relevant source |
| --- | --- |
| Modular runner | HandController.js, InputManager.js, InputAdapter.js |
| Modular Open Wild | hand-worker.js, journey-camera.js |
| CH02 | controls.js, handlebars.js |
| CH03 | gestures.js, pose.js, tracking-worker.js |
| CH04 | river-motion.js, river-motion-tutorial.js |
| Final parent framework | chapter-camera.js, game.js |

The team explored upper-body interaction, gesture recognition,
keyboard alternatives and camera coordination.

The documented design goals included:

- Reducing reliance on full-body tracking.
- Supporting upper-body movement.
- Providing keyboard alternatives.
- Introducing chapter-specific gesture tutorials.
- Improving interaction learnability through formative feedback.
- Supporting progression without mandatory failure.

The detailed development decisions and formative observations
are recorded in:

- [DECISION_LOG.md](DECISION_LOG.md)
- [PLAYTESTING.md](PLAYTESTING.md)

The retrospective playtesting records do not establish
quantified tracking accuracy, latency or frame-rate performance.

## 7. Editable Art Assets and Runtime Models

[Environment art index](../art-assets/README.md)

| Chapter | Editable art source record | Earlier browser model |
| --- | --- | --- |
| CH01 | [Scene and renders](../art-assets/chapter-01-standard-answer-avenue/) | [chapter1.glb](../games/open-wild/public/models/chapter1.glb) |
| CH02 | [Scene and texture archive](../art-assets/chapter-02-countryside/) | [chapter2.glb](../games/open-wild/public/models/chapter2.glb) |
| CH03 | [ClockCity_Long_Avenue.blend — GitHub Release](https://github.com/sd5913/Popping-Minions/releases/tag/chapter-03-clock-city-source) | [chapter3.glb](../games/open-wild/public/models/chapter3.glb) |
| CH04 | [Scene index](../art-assets/chapter-04-ink-landscape/) and [Blender release](https://github.com/sd5913/Popping-Minions/releases/tag/chapter-04-scene-source) | [chapter4.glb](../games/open-wild/public/models/chapter4.glb) |

Editable Blender source locations have been identified for
all four chapters through repository and GitHub Release records.
File availability does not establish complete texture dependencies
or exact correspondence with the final runtime assets.

The GLB files listed above belong to the earlier modular
Open Wild project.

They should not automatically be identified as the exact
runtime models of the final integrated chapters.

The team explored Blender export, Three.js rendering,
layered visual approaches and hybrid 2D/3D scene construction.

Source-to-export relationships, texture dependencies and
individual asset permissions require separate verification.

See [CREDITS.md](CREDITS.md) and PB-08 in the
[Product Backlog](../scrum/product-backlog.md).

## 8. Local Development and Build Instructions

### A. Final integrated game

Requirements:

- Python 3.
- A modern browser.
- Camera access if motion interaction is selected.

From a cloned repository:

```sh
cd games/open-wild-final
python3 -m http.server 18761 --bind 127.0.0.1
```

Open:

http://127.0.0.1:18761/

Windows users may use the included Play.cmd launcher
with Python 3 installed.

The integrated release is already a static runtime distribution.
No npm installation is required to serve this directory.

### B. Earlier modular Open Wild game

From the repository root:

```sh
cd games/open-wild
npm ci
npm run dev
```

Production build:

```sh
npm run build
npm run preview
```

The project declares Three.js, MediaPipe Tasks Vision
and Vite 7.

Use a Node.js version compatible with the declared Vite version.

### C. Missed This Stop modular runner

From the repository root:

```sh
cd missed-this-stop
npm install
npm run dev
```

Production build:

```sh
npm run build
npm run preview
```

The project declares Vite 8 and MediaPipe Tasks Vision.

Use a Node.js version compatible with the declared dependencies.
Prefer the committed lockfile and npm ci when available.

### D. Independent chapter projects

Use a separate Git worktree to inspect historical development
commits without changing the current main working directory.

Run the following examples from the repository root.

The destination directories must not already exist.

#### Chapter 02

```sh
git worktree add --detach ../open-wild-ch02 eb3af71
cd ../open-wild-ch02/games/CH02-Countryside
pnpm install
pnpm dev
```

The chapter README specifies Node.js 20.19+ or 22.12+,
with Node.js 24 recommended.

The package declares pnpm 11.25.0.

Available checks and build commands:

```sh
pnpm check
pnpm build
pnpm preview
```

Do not mix package managers when updating dependency lockfiles.

#### Chapter 03

```sh
git worktree add --detach ../open-wild-ch03 2c1e4ff
cd ../open-wild-ch03/games/demos/chapter-03-after-the-fall
npm ci
npm run dev
```

The chapter README specifies Node.js 22.12 or later.
The installed Node.js version must also satisfy the
declared dependency requirements.

Production build:

```sh
npm run build
```

The README mentions npm run preview, but the inspected
package.json does not declare a preview script.

A Vite preview may instead be attempted using:

```sh
npx vite preview
```

This alternative was not executed during the documentation audit.

#### Chapter 04

```sh
git worktree add --detach ../open-wild-ch04 74400b2
cd ../open-wild-ch04/games/CH04-River
npm ci
npm run dev
```

Production build:

```sh
npm run build
```

The documented production output directory is dist/.

The project declares Vite 8, Three.js and
MediaPipe Tasks Vision.

Use a compatible Node.js version.

These instructions are based on the inspected project
configurations and chapter documentation.

They are not a record of fresh installation or build execution
on 9 December 2026.

## 9. Dependency and Technical Stack Index

The following versions are declared in the inspected
package.json files.

| Project | Three.js | MediaPipe Tasks Vision | Vite |
| --- | --- | --- | --- |
| Modular Open Wild | ^0.181.0 | 1.2.3 | ^7.2.0 |
| Missed This Stop | Not declared | ^1.2.3 | ^8.3.6 |
| CH02 standalone | 0.181.0 | Not declared | 7.2.0 |
| CH03 standalone | ^0.187.0 | ^1.3.0 | ^8.4.1 |
| CH04 standalone | ^0.187.0 | ^1.3.0 | ^8.4.1 |

CH03 also declares Playwright and Sharp as development
dependencies.

Declared dependency ranges are not necessarily the exact
installed versions.

Use the corresponding lockfiles for dependency resolution.

The different development projects have different dependency
configurations and should not be assumed to share one
interchangeable build environment.

Third-party dependency licensing is addressed separately
in the project credits audit.

## 10. Source-to-Build Traceability

| Component | Development evidence | Final runtime relationship |
| --- | --- | --- |
| Parent framework | Editable files in final directory | Directly available |
| Early Canvas prototype | Editable prototype | Historical development evidence |
| Modular runner | Editable project and merged PRs | Earlier development architecture |
| Modular Open Wild | Editable engine and chapter modules | Earlier development architecture |
| CH01 | Earlier modules and updated package | Exact final editable project pending |
| CH02 | Independent source at eb3af71 | Integrated in the latest four-chapter build; exact source-to-build mapping remains unverified |
| CH03 | Independent source at 2c1e4ff | Related development source; exact build mapping pending |
| CH04 | Independent source at 74400b2 | Related development source; exact build mapping pending |

Additional development references:

- [Live ink river development](https://github.com/sd5913/Popping-Minions/commit/6fd6ef3)
- [Source integration development](https://github.com/sd5913/Popping-Minions/commit/4f22ae3)
- [Earlier Chapter 03 preview](https://github.com/sd5913/Popping-Minions/commit/f2db492)

A complete reproducibility record would additionally require:

1. The exact editable source commit for each shipped chapter.
2. The corresponding dependency lockfile.
3. The original build command and configuration.
4. The required runtime assets and their permissions.
5. A successful clean build.
6. Verification against the shipped runtime behavior.

This documentation audit establishes source availability
and navigation, not complete reproducibility.

## 11. Verification and Known Limitations

### Confirmed through repository inspection

- Final parent framework source files are present.
- Four playable chapter runtime directories are present in the latest build.
- Earlier editable game projects are present.
- Independent CH02, CH03 and CH04 source projects are accessible.
- Relevant package configurations and chapter documentation
  can be read from their development commits.
- The final chapter configuration explicitly leaves CH02
  as an illustrated transition.

### Previously recorded release evidence

- Local integrated game playback was reported successful.
- The final integration PR received teammate approval.
- The final integration PR passed its reported checks.
- GitHub Pages deployment succeeded.
- Initial public playback was verified by the team.

See [DEPLOYMENT.md](DEPLOYMENT.md) and
[PR #22](https://github.com/sd5913/Popping-Minions/pull/22).

### Remaining verification

- Exact CH01 final editable source.
- Exact CH03 and CH04 source-to-build correspondence.
- Clean dependency installation and rebuild of historical projects.
- Complete art source and runtime asset mapping.
- CH03 Blender dependency completeness and source-to-runtime mapping.
- Individual asset attribution and usage permissions.
- Broader browser and device compatibility.
- Final-release external-user acceptance testing.
- Quantified performance and tracking measurements.

The CH03 and CH04 package.json files contain default npm test
placeholder scripts that exit with an error.

These scripts are not implemented automated test suites
and are not counted as successful test evidence.

The earlier modular architecture document describes regression
testing expectations. These expectations are not treated as
verified test results without corresponding execution evidence.

## 12. Related Documentation

| Document | Purpose |
| --- | --- |
| [Project README](../README.md) | Game overview and primary navigation |
| [PROGRESS.md](PROGRESS.md) | Weekly development evidence |
| [DECISION_LOG.md](DECISION_LOG.md) | Tutor feedback and technical decisions |
| [PLAYTESTING.md](PLAYTESTING.md) | Formative evaluation and design iterations |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Build and deployment records |
| [CREDITS.md](CREDITS.md) | Contributions, tools and asset attribution |
| [Product Backlog](../scrum/product-backlog.md) | Acceptance criteria and remaining verification |
| [Sprint 1](../scrum/sprint1.md) | Initial prototype development |
| [Sprint 2](../scrum/sprint2.md) | Technical exploration and formative evaluation |
| [Sprint 3](../scrum/sprint3.md) | Final refinement and delivery retrospective |
| [GitHub Project Board](https://github.com/orgs/sd5913/projects/34) | Project management records |

This index was consolidated retrospectively after the original
submission deadline.

It documents existing development resources and known limitations.
It does not change the final game, reconstruct missing historical
source code or imply that new technical work was completed before
the original deadline.

---

## Latest Four-Chapter Runtime Delivery

The latest browser-ready build is located in
[games/open-wild-final](../games/open-wild-final/).

| Chapter | Runtime entry | Current status |
| --- | --- | --- |
| CH01 — Avenue of Right Answers | [index.html](../games/open-wild-final/chapters/ch01/index.html) | Playable |
| CH02 — Someone Else's Pace | [index.html](../games/open-wild-final/chapters/ch02/index.html) | Playable |
| CH03 — After the Fall | [index.html](../games/open-wild-final/chapters/ch03/index.html) | Playable |
| CH04 — The River Without a Course | [index.html](../games/open-wild-final/chapters/ch04/index.html) | Playable |

All four chapter URLs are configured in
[chapters.js](../games/open-wild-final/chapters.js).

CH02 uses a completion handoff implemented in
[handoff.js](../games/open-wild-final/chapters/ch02/handoff.js).
The chapter communicates completion and memory identifiers
to the parent narrative interface through postMessage.

The earlier editable CH02 development project is preserved at
[commit eb3af71](https://github.com/sd5913/Popping-Minions/tree/eb3af71/games/CH02-Countryside).

The December 10 archive is a browser-ready game build.
It is not represented as a complete editable source archive.
Exact source-to-build correspondence remains to be verified.
