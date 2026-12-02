import { GestureRecognizer } from "@mediapipe/tasks-vision";
import wasmLoaderPath from "@mediapipe/tasks-vision/vision_wasm_internal.js?url";
import wasmBinaryPath from "@mediapipe/tasks-vision/vision_wasm_internal.wasm?url";

let recognizer;
self.onmessage = async ({ data }) => {
  const { frame, time } = data;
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
      self.postMessage({ ready: true });
      return;
    }
    const result = recognizer.recognizeForVideo(frame, time);
    const hand = result.landmarks[0];
    const gesture = result.gestures[0]?.[0];
    self.postMessage({
      x: hand ? 1 - hand[9].x : null,
      pose: gesture?.score >= 0.65 ? gesture.categoryName : "None",
    });
  } catch (error) {
    self.postMessage({ error: error.message });
  } finally {
    frame?.close();
  }
};
