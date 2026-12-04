const enabled = import.meta.env.DEV
  && new URLSearchParams(window.location.search).get("handDebug") === "1";

const metrics = {
  game: { fps: null, frameTimeMs: null, state: "loading", chapter: null, pixelRatio: null, bloom: null, cooldowns: null },
  camera: { status: "off", requestedFps: null, actualFps: null, decodedFps: null, resolution: null },
  recognition: { resultsPerSecond: null, inferenceMs: null, endToEndMs: null, confidence: null, pose: "None", x: null, center: 0.5, zone: 0 },
  action: { name: null, delayMs: null },
};

let panel;
let panelContent;
let panelVisible = true;
let lastPaint = 0;
let gameFrames = 0;
let gameWindowStarted = performance.now();
let recognitionCount = 0;
let recognitionWindowStarted = performance.now();

function render() {
  if (!enabled || !panelVisible) return;
  const now = performance.now();
  if (now - lastPaint < 200) return;
  lastPaint = now;
  if (!panel) {
    panel = document.createElement("section");
    panel.id = "hand-performance-debug";
    panel.setAttribute("aria-label", "Development performance diagnostics");
    panel.style.cssText = "position:fixed;right:8px;top:8px;z-index:10000;max-width:min(440px,90vw);max-height:45vh;overflow:auto;margin:0;padding:10px;background:#10151ee8;color:#d9f4d0;border:1px solid #8da78a;border-radius:6px;font:11px/1.45 ui-monospace,monospace;pointer-events:none";
    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Hide performance panel");
    closeButton.textContent = "×";
    closeButton.style.cssText = "position:absolute;top:2px;right:4px;padding:0 4px;border:0;background:transparent;color:inherit;font:16px/1 ui-monospace,monospace;cursor:pointer;pointer-events:auto";
    closeButton.addEventListener("click", () => setPanelVisible(false));
    panelContent = document.createElement("pre");
    panelContent.style.cssText = "margin:0;padding-top:10px;white-space:pre-wrap";
    panel.append(closeButton, panelContent);
    document.body.append(panel);
  }
  panelContent.textContent = [
    "OPEN WILD · DEV PERFORMANCE (?handDebug=1)",
    `Game: ${metrics.game.fps ?? "--"} FPS · ${metrics.game.frameTimeMs ?? "--"} ms · ${metrics.game.state} · Ch ${metrics.game.chapter ?? "--"}`,
    `Render: DPR ${metrics.game.pixelRatio ?? "--"} · Bloom ${metrics.game.bloom ?? "--"}`,
    `Cooldowns: ${metrics.game.cooldowns ?? "--"}`,
    `Camera: ${metrics.camera.status} · requested ${metrics.camera.requestedFps ?? "--"} FPS · track ${metrics.camera.actualFps ?? "--"} FPS · decoded ${metrics.camera.decodedFps ?? "--"} FPS · ${metrics.camera.resolution ?? "--"}`,
    `Hand results: ${metrics.recognition.resultsPerSecond ?? "--"}/s · inference ${metrics.recognition.inferenceMs ?? "--"} ms · sample→result ${metrics.recognition.endToEndMs ?? "--"} ms`,
    `Pose: ${metrics.recognition.pose} · confidence ${metrics.recognition.confidence ?? "--"} · x ${metrics.recognition.x ?? "--"} · centre ${metrics.recognition.center} · zone ${metrics.recognition.zone}`,
    `Last action: ${metrics.action.name ?? "--"} · sample→action ${metrics.action.delayMs ?? "--"} ms`,
  ].join("\n");
}

function setPanelVisible(visible) {
  panelVisible = visible;
  if (panel) panel.hidden = !visible;
  if (visible) {
    lastPaint = 0;
    render();
  }
}

if (enabled) {
  window.addEventListener("keydown", (event) => {
    if (event.code !== "F8" || event.repeat) return;
    event.preventDefault();
    setPanelVisible(!panelVisible);
  });
  render();
}

function update(section, values) {
  if (!enabled) return;
  Object.assign(metrics[section], values);
  window.__OPENWILD_PERF__ = metrics;
  render();
}

export const handDebug = {
  enabled,
  updateCamera(values) {
    update("camera", values);
  },
  updateTracking(values) {
    update("recognition", values);
  },
  recordAction(name, sampleTime) {
    if (!enabled) return;
    update("action", {
      name,
      delayMs: sampleTime == null ? null : Number((performance.now() - sampleTime).toFixed(1)),
    });
  },
  recordRecognition(inferenceMs, sampleTime, values) {
    if (!enabled) return;
    recognitionCount += 1;
    const now = performance.now();
    const elapsed = now - recognitionWindowStarted;
    if (elapsed >= 1000) {
      values.resultsPerSecond = Number((recognitionCount * 1000 / elapsed).toFixed(1));
      recognitionCount = 0;
      recognitionWindowStarted = now;
    }
    update("recognition", {
      ...values,
      inferenceMs: Number(inferenceMs.toFixed(1)),
      endToEndMs: Number((now - sampleTime).toFixed(1)),
    });
  },
  recordGameFrame(frameMs, runner) {
    if (!enabled) return;
    gameFrames += 1;
    const now = performance.now();
    const elapsed = now - gameWindowStarted;
    if (elapsed >= 1000) {
      metrics.game.fps = Number((gameFrames * 1000 / elapsed).toFixed(1));
      gameFrames = 0;
      gameWindowStarted = now;
    }
    metrics.game.frameTimeMs = Number(frameMs.toFixed(1));
    metrics.game.state = runner.game.state;
    metrics.game.chapter = runner.CHAPTER.number;
    metrics.game.pixelRatio = runner.renderer.getPixelRatio();
    metrics.game.bloom = runner.bloom.enabled;
    metrics.game.cooldowns = `lane ${runner.game.laneCooldown.toFixed(2)} · jump ${runner.game.jumpCooldown.toFixed(2)} · duck ${runner.game.duckCooldown.toFixed(2)}`;
    window.__OPENWILD_PERF__ = metrics;
    render();
  },
};
