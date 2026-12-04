import { GestureRecognizer } from "@mediapipe/tasks-vision";
import wasmLoaderPath from "@mediapipe/tasks-vision/vision_wasm_module_internal.js?url";
import wasmBinaryPath from "@mediapipe/tasks-vision/vision_wasm_module_internal.wasm?url";
import { HAND_CONTROL } from "./hand-control-config.js";

let recognizer;
let lastVideoTimestamp = -Infinity;

self.onmessage = async ({ data }) => {
  const { frame, time } = data;
  let stage = frame ? "recognizeForVideo" : "MediaPipe/WASM/model initialization";
  try {
    if (!frame) {
      const vision = {
        wasmLoaderPath: new URL(wasmLoaderPath, self.location.href).href,
        wasmBinaryPath: new URL(wasmBinaryPath, self.location.href).href,
      };
      recognizer = await GestureRecognizer.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: data.model,
          delegate: "CPU",
        },
        runningMode: "VIDEO",
        numHands: 1,
      });
      lastVideoTimestamp = -Infinity;
      self.postMessage({ ready: true });
      return;
    }
    if (!recognizer) throw new Error("GestureRecognizer is not initialized");
    if (!Number.isFinite(time)) throw new TypeError("Video timestamp must be a finite number in milliseconds");
    if (time <= lastVideoTimestamp) throw new RangeError("Video timestamp must increase monotonically");
    lastVideoTimestamp = time;
    const inferenceStarted = performance.now();
    const result = recognizer.recognizeForVideo(frame, time);
    const inferenceMs = performance.now() - inferenceStarted;
    const hand = result.landmarks[0];
    const gesture = result.gestures[0]?.[0];
    self.postMessage({
      x: hand ? 1 - hand[9].x : null,
      pose: gesture?.score >= HAND_CONTROL.gestureConfidence ? gesture.categoryName : "None",
      confidence: gesture?.score ?? null,
      inferenceMs,
      sampleTime: data.sampleTime,
    });
  } catch (error) {
    self.postMessage({
      error: {
        stage,
        name: error?.name ?? "Error",
        message: error?.message ?? String(error),
        stack: error?.stack ?? null,
      },
    });
  } finally {
    frame?.close();
  }
};
