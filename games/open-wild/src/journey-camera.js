import HandWorker from "./hand-worker.js?worker";

export function setupJourneyCamera({ video, button, status, onAction, onTracking, onReset }) {
  let worker;
  let stream;
  let timer;
  let busy = false;
  let lastFrame = -1;
  let center = 0.5;
  let x = null;
  let zone = 0;
  let pose = "None";
  let candidate = "None";
  let stable = 0;
  let token = 0;

  function stop(message = "Camera off") {
    token += 1;
    clearInterval(timer);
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
          timer = setInterval(sample, 75);
          return;
        }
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
        const nextZone = offset < -0.13 ? -1 : offset > 0.13 ? 1 : Math.abs(offset) < 0.065 ? 0 : zone;
        if (nextZone !== zone && nextZone !== 0) onAction(nextZone < 0 ? "left" : "right", true);
        zone = nextZone;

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

  async function sample() {
    if (busy || document.hidden || video.readyState < 2 || video.currentTime === lastFrame) return;
    lastFrame = video.currentTime;
    busy = true;
    const current = token;
    const time = performance.now();
    try {
      const frame = await createImageBitmap(video, { resizeWidth: 320, resizeHeight: 240 });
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
    calibrate() {
      if (x === null) return false;
      center = Math.min(0.72, Math.max(0.28, x));
      zone = 0;
      return true;
    },
    stop,
  };
}
