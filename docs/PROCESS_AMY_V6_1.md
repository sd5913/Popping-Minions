# Open Wild V6.1 Final Edition - Development Process

**Project:** The Next Stop: The Open Wild
**Contributor:** Yan Yan (Amy)
**Date:** 2 December 2026

## Scope

This work preserves the existing Chapters 01-03 and the V6.1 camera and hand-control work while integrating the supplied latest Chapter 04 browser package into the editable Vite project. The public V6 build remains unchanged until the team reviews and publishes a release.

## Hand-control problem and evidence

The original V6.1 playtest reported a hand-control success rate of 41/70 (58.6%): detection 9/10, left 5/10, right 6/10, jump 7/10, duck 4/10, tracking recovery 4/10, and false-trigger prevention 6/10. The primary complaint was game slowdown and delayed or unstable input.

Subsequent real-camera testing by the contributor identified and fixed a MediaPipe module-WASM initialization regression. The contributor later reported normal camera and hand recognition, with a Chapter 03 performance snapshot of 60 FPS, 16.7 ms frame time, 15 camera-track FPS, 12 hand results/s, 26.3 ms inference, 26.8 ms sample-to-result and 22.9 ms sample-to-action. These are one-time pre-final-integration observations, not measurements of this final integrated build.

## V6.1 work preserved

- Kept the module Worker and MediaPipe module-WASM loader, including the module JavaScript and WASM files.
- Kept single-in-flight inference, lightweight timer sampling, duplicate-frame and monotonic-timestamp guards, and Worker lifecycle/error diagnostics.
- Kept camera restart and loss recovery, hand-position smoothing, calibration, safe release, and the existing gesture mapping: horizontal position for lanes, Open_Palm for jump, Victory for duck and Closed_Fist for interaction.
- Kept the low-load hand-control rendering mode, keyboard fallback, camera preview, and hand feedback.
- Kept the performance overlay hidden in normal play while retaining the development query mode, close control and F8 toggle.

## Chapter 04 integration

The supplied Chapter 04 Runner is a compiled browser package rather than editable Vite source. Its bundle, styles, runtime assets and diagnostic reports were inspected; no original `src` tree, `package.json` or source map was present. Chapter 04 behavior was therefore reconstructed in the existing source modules, not copied from unavailable original source. Shared engine changes were limited to hooks needed for the boarding lifecycle and gesture interaction. Chapters 01-03 and deployment configuration were not intentionally changed.

The reconstructed interaction holds the route at the configured 10% boarding point, shows a central boarding prompt with a six-second countdown, and funnels click, E, Closed_Fist and timeout through one guarded transition. Pausing preserves the remaining countdown. The boat then resumes the river sequence and existing collision and completion flow.

## Contributor and AI assistance

Yan Yan (Amy) supplied the real-camera playtest feedback, identified the hand-control regression, directed the V6.1 fixes and requested the Chapter 04 compatibility integration. Implementation and documentation were developed with AI assistance; the contributor remains responsible for review, testing and accurate attribution of the team's existing work. The Chapter 04 Blender assets and original game design remain credited to their existing contributors.

## Validation and limitations

The Vite production build and relative-base build passed, and `git diff --check` passed. Browser checks exercised the Chapter 04 entry, 10% waiting prompt and E-key boarding transition. A separate runtime harness previously exercised click, E, timeout and a simulated Closed_Fist input; the simulated gesture is not a real MediaPipe test. The browser smoke check observed no Console errors or failed requests on the integrated Chapter 04 route.

The supplied runtime and integrated page were visually inspected, but a saved, frame-matched comparison at identical progress and control state has not been produced. Real webcam/MediaPipe verification of this final integrated tree, human control scoring, cross-browser testing, and a human four-chapter completion remain pending.
