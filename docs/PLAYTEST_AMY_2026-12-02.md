# Open Wild V6.1 Final Edition - Playtest Record

**Date:** 2 December 2026
**Build under review:** `fix/amy-v6-hand-control` working tree
**Browser target:** Local Vite development server

## Previous real-camera baseline

The following V6 hand-control scores were supplied from a real-camera MacBook Air test before the V6.1 optimization:

| Check | Result |
| --- | ---: |
| Hand detection | 9/10 |
| Left movement | 5/10 |
| Right movement | 6/10 |
| Jump | 7/10 |
| Duck | 4/10 |
| Tracking recovery | 4/10 |
| False-trigger prevention | 6/10 |
| Total | 41/70 (58.6%) |

The reported issue was slowdown with delayed jumping and unstable movement/recovery.

## Previously reported real-camera observation

The contributor later reported one Chapter 03 performance snapshot after the V6.1 camera/MediaPipe fixes:

| Metric | Reported snapshot |
| --- | ---: |
| Game FPS | 60 |
| Frame time | 16.7 ms |
| Camera track FPS | 15 |
| Hand results | 12/s |
| Inference time | 26.3 ms |
| Sample-to-result | 26.8 ms |
| Sample-to-action | 22.9 ms |

This is a single screenshot from before the Chapter 04 integration. It is not an average, and it is not a measurement of the final integrated build.

## Automated and browser checks performed

| Check | Result |
| --- | --- |
| Production build (`npm run build`) | Passed |
| Relative-base build (`npm run build -- --base ./`) | Passed |
| Whitespace/error check (`git diff --check`) | Passed |
| Direct Chapter 04 browser route | Loaded the Chapter 04 intro and gameplay |
| 10% boarding state | Central `Board the paper boat` prompt and countdown observed |
| E-key boarding | Transitioned to the paper-boat/river sequence |
| Click and automatic boarding | Exercised in a prior browser/runtime harness |
| Closed_Fist boarding | Exercised with a simulated runner gesture only; not MediaPipe |
| Integrated Chapter 04 Console/request smoke check | No Console errors or failed requests observed |
| Chapters 01-03 and full-game completion | Not completed in this final integration pass |

The runtime-package page showed the expected Chapter 04 waiting state. Visual snapshots were captured during browser inspection, but the images were not saved as repository files and were not captured at an exactly matched progress/control state. Visual parity is therefore not certified.

## Pending Manual Verification

- Run the final integrated build with a real webcam and verify camera permission, MediaPipe/WASM/model initialization, calibration, detection and camera restart.
- Repeat hand-detection, left/right, jump, duck, recovery and false-trigger scoring on the final integrated build.
- Verify Closed_Fist boarding with real MediaPipe, including release/loss safety and no duplicate boarding.
- Play all four chapters with keyboard and hand controls, including transitions, pause/restart, failure/recovery and the ending.
- Compare the supplied runner and integrated Chapter 04 at the same viewport, progress, boarding state and control mode; save before/after screenshots.
- Review the visuals and game flow with a teammate before changing the Draft PR to ready.

No final-build FPS, response-latency, hand-control success-rate or human completion result is claimed here.
