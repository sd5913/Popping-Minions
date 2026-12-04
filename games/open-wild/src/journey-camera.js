import HandWorker from "./hand-worker.js?worker";
import { HAND_CONTROL } from "./hand-control-config.js";
import { handDebug } from "./hand-debug.js";

export function setupJourneyCamera({ video, button, status, onAction, onTracking, onLane, onReset }) {
  let worker;
  let stream;
  let timer;
  let cameraPoll;
  let busy = false;
  let lastFrame = -1;
  let center = 0.5;
  let x = null;
  let smoothX = null;
  let zone = 0;
  let pose = "None";
  let candidate = "None";
  let stable = 0;
  let lostAt = null;
  let token = 0;
  let nextSample = 0;
  let lastDecodedFrames = null;
  let lastDecodedAt = 0;

  function emitAction(action, pressed, sampleTime, record = true) {
    onAction(action, pressed);
    if (record) handDebug.recordAction(`${action} ${pressed ? "on" : "off"}`, sampleTime);
  }

  function releasePose(sampleTime) {
    if (pose === "Closed_Fist") emitAction("interact", false, sampleTime);
    if (pose === "Victory") emitAction("duck", false, sampleTime);
    pose = "None";
    candidate = "None";
    stable = 0;
  }

  function updateCameraStats() {
    if (!handDebug.enabled || !stream) return;
    const track = stream.getVideoTracks()[0];
    const settings = track?.getSettings?.() ?? {};
    const quality = video.getVideoPlaybackQuality?.();
    const now = performance.now();
    const frames = quality?.totalVideoFrames;
    const decodedFps = Number.isFinite(frames) && lastDecodedFrames != null
      ? Number(((frames - lastDecodedFrames) * 1000 / (now - lastDecodedAt)).toFixed(1))
      : null;
    lastDecodedFrames = Number.isFinite(frames) ? frames : null;
    lastDecodedAt = now;
    handDebug.updateCamera({
      status: status.textContent,
      requestedFps: HAND_CONTROL.cameraFrameRate,
      actualFps: Number.isFinite(settings.frameRate) ? Number(settings.frameRate.toFixed(1)) : null,
      decodedFps,
      resolution: settings.width && settings.height ? `${settings.width}×${settings.height}` : null,
    });
  }

  function stop(message = "Camera off") {
    token += 1;
    clearTimeout(timer);
    clearInterval(cameraPoll);
    worker?.terminate();
    worker = null;
    const activeStream = stream;
    stream = null;
    activeStream?.getTracks().forEach((track) => track.stop());
    video.srcObject = null;
    video.hidden = true;
    button.disabled = false;
    button.textContent = "Play with hand controls";
    status.textContent = message;
    busy = false;
    lastFrame = -1;
    nextSample = 0;
    lastDecodedFrames = null;
    lastDecodedAt = 0;
    x = null;
    smoothX = null;
    zone = 0;
    pose = candidate = "None";
    stable = 0;
    lostAt = null;
    handDebug.updateCamera({ status: message, requestedFps: null, actualFps: null, decodedFps: null, resolution: null });
    handDebug.updateTracking({ pose: "None", x: null, center, zone: 0 });
    onTracking(null);
    onReset();
  }

  async function start() {
    const current = ++token;
    lastFrame = -1;
    button.disabled = true;
    status.textContent = "Waiting for camera permission…";
    handDebug.updateCamera({ status: status.textContent });
    try {
      const camera = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          width: { ideal: HAND_CONTROL.cameraWidth },
          height: { ideal: HAND_CONTROL.cameraHeight },
          frameRate: { ideal: HAND_CONTROL.cameraFrameRate, max: HAND_CONTROL.cameraFrameRateMax },
          facingMode: "user",
        },
      });
      if (current !== token) {
        camera.getTracks().forEach((track) => track.stop());
        return;
      }
      stream = camera;
      const videoTrack = stream.getVideoTracks()[0];
      videoTrack.addEventListener("ended", () => {
        if (stream !== camera) return;
        console.error("Camera video track ended unexpectedly", {
          readyState: videoTrack.readyState,
          settings: videoTrack.getSettings?.(),
        });
        stop("Camera disconnected");
      }, { once: true });
      if (videoTrack.readyState === "ended") {
        stop("Camera disconnected");
        return;
      }
      video.srcObject = stream;
      video.hidden = false;
      await video.play();
      if (current !== token) return;
      status.textContent = "Preparing hand recognition…";
      updateCameraStats();
      cameraPoll = setInterval(updateCameraStats, 1000);
      const sessionWorker = new HandWorker();
      worker = sessionWorker;
      sessionWorker.onerror = (event) => {
        if (current !== token || worker !== sessionWorker) return;
        console.error("Hand recognition worker crashed", {
          message: event.message,
          filename: event.filename,
          line: event.lineno,
          column: event.colno,
          error: event.error,
        });
        stop("Hand recognition could not start. Retry or use keyboard.");
      };
      sessionWorker.onmessageerror = (event) => {
        if (current !== token || worker !== sessionWorker) return;
        console.error("Hand recognition worker message could not be decoded", event);
        stop("Hand recognition could not start. Retry or use keyboard.");
      };
      sessionWorker.onmessage = ({ data }) => {
        if (current !== token || worker !== sessionWorker) return;
        busy = false;
        if (data.error) {
          console.error("Hand recognition failed", data.error);
          stop("Hand recognition failed. Retry or use keyboard.");
          return;
        }
        if (data.ready) {
          button.disabled = false;
          button.textContent = "Turn camera off";
          nextSample = 0;
          if (status.textContent !== "Show one hand in the frame") status.textContent = "Show one hand in the frame";
          updateCameraStats();
          scheduleSample();
          return;
        }
        const receivedAt = performance.now();
        const sampleTime = data.sampleTime;
        nextSample = Math.max(sampleTime + HAND_CONTROL.sampleIntervalMs, receivedAt);
        scheduleSample();
        x = data.x;
        const confidence = Number.isFinite(data.confidence) ? data.confidence : null;
        if (handDebug.enabled) {
          handDebug.recordRecognition(data.inferenceMs ?? 0, sampleTime, {
            confidence: confidence == null ? null : Number(confidence.toFixed(2)),
            pose: data.pose ?? "None",
            x: x == null ? null : Number(x.toFixed(3)),
            center: Number(center.toFixed(3)),
            zone,
          });
        }
        if (x === null) {
          if (lostAt === null) lostAt = receivedAt;
          if (receivedAt - lostAt >= HAND_CONTROL.lostHandReleaseMs) {
            if (pose !== "None" || candidate !== "None") releasePose(sampleTime);
            zone = 0;
            smoothX = null;
            status.textContent = "Show one hand in the frame";
          } else {
            status.textContent = "Hand briefly lost · hold still";
          }
          if (handDebug.enabled) {
            handDebug.updateTracking({
              pose,
              x: null,
              center: Number(center.toFixed(3)),
              zone,
            });
          }
          updateCameraStats();
          onTracking(null);
          return;
        }
        lostAt = null;
        smoothX = smoothX == null
          ? x
          : smoothX + (x - smoothX) * HAND_CONTROL.positionSmoothing;
        x = smoothX;
        onTracking(x);
        if (status.textContent !== "Hand detected") status.textContent = "Hand detected";
        const offset = x - center;
        const nextZone = offset < -HAND_CONTROL.laneEnterThreshold
          ? -1
          : offset > HAND_CONTROL.laneEnterThreshold
            ? 1
            : Math.abs(offset) < HAND_CONTROL.laneExitThreshold ? 0 : zone;
        const laneChanged = nextZone !== zone && nextZone !== 0;
        const laneAction = nextZone < 0 ? "left" : "right";
        if (laneChanged) {
          emitAction(laneAction, true, sampleTime, false);
        }
        zone = nextZone;
        const laneApplied = onLane(zone + 1);
        if (laneChanged && laneApplied) handDebug.recordAction(laneAction, sampleTime);

        const nextPose = confidence != null && confidence >= HAND_CONTROL.gestureConfidence
          ? data.pose
          : "None";
        if (nextPose === pose) {
          candidate = nextPose;
          stable = 0;
        } else {
          stable = nextPose === candidate ? stable + 1 : 1;
          candidate = nextPose;
          const fastTrigger = nextPose !== "None"
            && confidence >= HAND_CONTROL.fastGestureConfidence;
          if (fastTrigger || stable >= HAND_CONTROL.stableGestureFrames) {
            if (pose === "Closed_Fist") emitAction("interact", false, sampleTime);
            if (pose === "Victory") emitAction("duck", false, sampleTime);
            pose = nextPose;
            if (pose === "Open_Palm") emitAction("jump", true, sampleTime);
            if (pose === "Closed_Fist") emitAction("interact", true, sampleTime);
            if (pose === "Victory") emitAction("duck", true, sampleTime);
          }
        }
        if (handDebug.enabled) {
          handDebug.updateTracking({
            pose,
            x: Number(x.toFixed(3)),
            center: Number(center.toFixed(3)),
            zone,
          });
        }
        updateCameraStats();
      };
      sessionWorker.postMessage({ model: new URL(`${import.meta.env.BASE_URL}hand/gesture_recognizer.task`, location.href).href });
    } catch (error) {
      console.error("Could not start hand camera or recognition", error);
      if (current === token) stop(error.name === "NotAllowedError" ? "Camera permission denied. Retry or use keyboard." : "Camera unavailable. Retry or use keyboard.");
    }
  }

  function scheduleSample() {
    const delay = Math.max(50, nextSample - performance.now());
    timer = setTimeout(() => {
      if (!sample()) scheduleSample();
    }, delay);
  }

  function sample() {
    if (busy || document.hidden || video.readyState < 2 || video.currentTime === lastFrame) return false;
    const time = performance.now();
    if (time < nextSample) return false;
    nextSample = time + HAND_CONTROL.sampleIntervalMs;
    lastFrame = video.currentTime;
    busy = true;
    void transferFrame(token, time);
    return true;
  }

  async function transferFrame(current, time) {
    let frame;
    try {
      frame = await createImageBitmap(video, {
        resizeWidth: HAND_CONTROL.inferenceWidth,
        resizeHeight: HAND_CONTROL.inferenceHeight,
      });
      if (current !== token) {
        frame.close();
        frame = null;
        return;
      }
      worker.postMessage({ frame, time, sampleTime: time }, [frame]);
      frame = null;
    } catch (error) {
      frame?.close();
      if (current === token) {
        console.error("Could not create or transfer camera frame to hand worker", {
          error,
          timestampMs: time,
          videoReadyState: video.readyState,
          videoTime: video.currentTime,
          videoSize: `${video.videoWidth}×${video.videoHeight}`,
        });
        stop("Camera frame unavailable. Retry or use keyboard.");
      }
    }
  }

  button.addEventListener("click", () => worker || stream ? stop() : start());
  return {
    get active() { return Boolean(stream); },
    calibrate() {
      if (x === null) return false;
      center = Math.min(0.72, Math.max(0.28, x));
      zone = 0;
      handDebug.updateTracking({ center: Number(center.toFixed(3)), zone });
      return true;
    },
    stop,
  };
}
