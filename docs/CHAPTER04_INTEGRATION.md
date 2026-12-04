# Chapter 04 Runtime-Package Integration

## Source package and method

The supplied `The-Open-Wild-v6-Chapter4-Runner` folder contains a browser-ready compiled game package, not the original editable Vite project. Inspection found the runtime HTML, bundled JavaScript/CSS, game assets and diagnostic reports, but no original `src` directory, `package.json` or source map. The Chapter 04 implementation in this repository is a maintainable compatibility reconstruction based on the compiled runtime and observed behavior; it is not claimed to be copied original source.

The Chapter 04 GLB and `chapter4-blender-camera.png` were checked against the repository assets in the previous package investigation and were identical. They were not replaced. The reconstruction uses the existing chapter source, shared engine hooks and styles rather than replacing the game directory or importing the compiled bundle.

## Reconstructed behavior

- Chapter 04 uses the runtime-observed camera/path configuration, gray-blue animated water, visible river environment and hazard markers.
- At 10% progress the player enters `Waiting to board`; movement and elapsed gameplay time stop at the boarding point.
- A central `Board the paper boat` prompt displays a six-second departure countdown.
- Mouse click, E, Closed_Fist and the timeout invoke the same guarded boarding transition.
- The timer pauses with the game and resumes with its remaining time. The prompt is hidden outside the active state.
- After boarding, the paper boat follows the player through the river route; the existing obstacle, recovery, route and completion systems continue to run.
- Keyboard and mouse input remain available regardless of camera control.

The six-second timeout and 10% trigger are taken from the supplied compiled runtime evidence. Other values remain in the existing Chapter 04 data module and were not inferred from screenshots.

## Files changed for the integration

- `games/open-wild/src/chapters/chapter4/data.js`
- `games/open-wild/src/chapters/chapter4/mechanics.js`
- `games/open-wild/src/chapters/chapter4/builders.js`
- `games/open-wild/src/chapters/chapter4/index.js`
- `games/open-wild/src/engine/index.js`
- `games/open-wild/src/style.css`

The shared engine additions expose chapter-specific movement/boarding/state hooks and a held-interaction edge for Closed_Fist. Existing Chapter 01-03 behavior uses the hook defaults. Existing hand-control and camera lifecycle code was preserved.

## Verification

`npm run build`, `npm run build -- --base ./`, and `git diff --check` passed. Browser smoke testing confirmed the Chapter 04 intro/gameplay route, the 10% waiting card and countdown, and continuation after E. The integrated Chapter 04 browser check observed no Console errors or failed network requests. Click, automatic timeout and simulated Closed_Fist behavior were exercised by a prior runtime harness; simulated gestures do not verify MediaPipe.

The compiled reference and integrated scene were visually inspected. No frame-matched screenshot pair was saved, so precise visual parity, final-build real-camera compatibility and full human gameplay remain pending. The compiled package's diagnostics are evidence for intended behavior, not proof that all runtime defects in that package should be copied.

## Remaining review

- Confirm river composition, boat scale/projection, props and hazard timing against the reference at identical progress and viewport.
- Verify mouse, E and real Closed_Fist input on the final build.
- Verify collisions, failure/recovery, pause/restart, completion and chapter transitions in a human playthrough.
- Keep the public V6 link unchanged until the team approves a release built from the reviewed editable source.
