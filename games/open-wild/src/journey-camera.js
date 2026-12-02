import HandWorker from "./hand-worker.js?worker";

export function setupJourneyCamera({ video, button, status, onAction, onTracking, onLane, onReset }) {
  let worker;
  let stream;
  let timer;
  let videoFrame;
  let busy = false;
  let lastFrame = -1;
  let center = 0.5;
  let x = null;
  let zone = 0;
  let pose = "None";
  let candidate = "None";
  let stable = 0;
  let token = 0;
  let nextSample = 0;
  let sampleStarted = 0;
  let averageLatency = 0;

  function stop(message = "Camera off") {
    token += 1;
    clearTimeout(timer);
    if (video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(videoFrame);
    worker?.terminate();
    worker = null;
    stream?.getTracks().forEach((track) => track.stop());
    stream = null;
    video.srcObject = null;
    video.hidden = true;
    button.disabled = false;
    button.textContent = "Play with hand controls";
    status.textContent = message;
    busy = false;
    lastFrame = -1;
    nextSample = 0;
    averageLatency = 0;
    x = null;
    zone = 0;
    pose = candidate = "None";
    stable = 0;
    onTracking(null);
    onReset();
  }

  async function start() {
    const current = ++token;
    lastFrame = -1;
    button.disabled = true;
    status.textContent = "Waiting for camera permission…";
    try {
      const camera = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { width: { ideal: 320 }, height: { ideal: 240 }, frameRate: { ideal: 15, max: 20 }, facingMode: "user" },
      });
      if (current !== token) {
        camera.getTracks().forEach((track) => track.stop());
        return;
      }
      stream = camera;
      stream.getVideoTracks()[0].addEventListener("ended", () => stop("Camera disconnected"), { once: true });
      video.srcObject = stream;
      video.hidden = false;
      await video.play();
      if (current !== token) return;
      status.textContent = "Preparing hand recognition…";
      worker = new HandWorker();
      worker.onerror = () => stop("Hand recognition could not start. Retry or use keyboard.");
      worker.onmessage = ({ data }) => {
        busy = false;
        if (data.error) {
          console.error("Hand recognition failed", data.error);
          stop("Hand recognition failed. Retry or use keyboard.");
          return;
        }
        if (data.ready) {
          button.disabled = false;
          button.textContent = "Turn camera off";
          if (status.textContent !== "Show one hand in the frame") status.textContent = "Show one hand in the frame";
          scheduleSample();
          return;
        }
        const latency = performance.now() - sampleStarted;
        averageLatency = averageLatency ? averageLatency * 0.8 + latency * 0.2 : latency;
        nextSample = Math.max(nextSample, performance.now() + Math.min(120, averageLatency * 0.6));
        scheduleSample();
        x = data.x;
        onTracking(x);
        if (x === null) {
          zone = 0;
          if (pose === "Closed_Fist") onAction("interact", false);
          if (pose === "Victory") onAction("duck", false);
          pose = candidate = "None";
          stable = 0;
          if (status.textContent !== "Show one hand in the frame") status.textContent = "Show one hand in the frame";
          return;
        }
        if (status.textContent !== "Hand detected") status.textContent = "Hand detected";
        const offset = x - center;
        const nextZone = offset < -0.09 ? -1 : offset > 0.09 ? 1 : Math.abs(offset) < 0.045 ? 0 : zone;
        if (nextZone !== zone && nextZone !== 0) onAction(nextZone < 0 ? "left" : "right", true);
        zone = nextZone;
        onLane(zone + 1);

        stable = data.pose === candidate ? stable + 1 : 1;
        candidate = data.pose;
        if (stable < 2 || pose === candidate) return;
        if (pose === "Closed_Fist") onAction("interact", false);
        if (pose === "Victory") onAction("duck", false);
        pose = candidate;
        if (pose === "Open_Palm") onAction("jump", true);
        if (pose === "Closed_Fist") onAction("interact", true);
        if (pose === "Victory") onAction("duck", true);
      };
      worker.postMessage({ model: new URL(`${import.meta.env.BASE_URL}hand/gesture_recognizer.task`, location.href).href });
    } catch (error) {
      if (current === token) stop(error.name === "NotAllowedError" ? "Camera permission denied. Retry or use keyboard." : "Camera unavailable. Retry or use keyboard.");
    }
  }

  function scheduleSample() {
    const remaining = nextSample - performance.now();
    if (remaining > 2) {
      timer = setTimeout(scheduleSample, remaining);
      return;
    }
    if (video.requestVideoFrameCallback) {
      videoFrame = video.requestVideoFrameCallback(() => {
        if (!sample()) scheduleSample();
      });
    } else {
      timer = setTimeout(() => {
        if (!sample()) scheduleSample();
      }, 50);
    }
  }

  function sample() {
    if (busy || document.hidden || video.readyState < 2 || video.currentTime === lastFrame) return false;
    const time = performance.now();
    if (time < nextSample) return false;
    nextSample = time + 90;
    sampleStarted = time;
    lastFrame = video.currentTime;
    busy = true;
    void transferFrame(token, time);
    return true;
  }

  async function transferFrame(current, time) {
    try {
      const frame = await createImageBitmap(video, { resizeWidth: 256, resizeHeight: 192 });
      if (current !== token) {
        frame.close();
        return;
      }
      worker.postMessage({ frame, time }, [frame]);
    } catch {
      if (current === token) stop("Camera frame unavailable. Retry or use keyboard.");
    }
  }

  button.addEventListener("click", () => worker || stream ? stop() : start());
  return {
    get active() { return Boolean(stream); },
    calibrate() {
      if (x === null) return false;
      center = Math.min(0.72, Math.max(0.28, x));
      zone = 0;
      return true;
    },
    stop,
  };
}
