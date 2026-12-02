export const HAND_CONTROL = Object.freeze({
  cameraWidth: 320,
  cameraHeight: 240,
  cameraFrameRate: 15,
  cameraFrameRateMax: 20,
  inferenceWidth: 256,
  inferenceHeight: 192,
  sampleIntervalMs: 60,
  positionSmoothing: 0.45,
  laneEnterThreshold: 0.1,
  laneExitThreshold: 0.05,
  gestureConfidence: 0.65,
  fastGestureConfidence: 0.9,
  stableGestureFrames: 2,
  lostHandReleaseMs: 180,
  handPixelRatioCap: 1,
});

// Provisional; no physical-camera measurements have validated these changes.
// Sample cadence: 90→60 ms, below a 15 fps source's 66.7 ms frame period.
// A synthetic 15 fps stream with mocked 5 ms inference reached 11.4 results/s;
// this validates scheduling only, not MediaPipe or physical-camera performance.
// Lane: raw x→EMA alpha 0.45; enter thresholds ±0.09→±0.10 and exit ±0.045→±0.05
// to add light smoothing and hysteresis. Pose confidence stays 0.65 and the
// stable-frame count stays 2; >=0.90 can trigger an active pose after one result.
// Lost-hand release is new at 180 ms to tolerate brief occlusion without leaving
// held actions stuck. Render: variable DPR 0.75–1 / Bloom at 25 ms→fixed DPR <=1,
// Bloom and shadows off to avoid quality oscillation under CPU load.
