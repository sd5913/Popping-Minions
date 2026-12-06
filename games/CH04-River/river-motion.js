import { createMotionTutorial } from './river-motion-tutorial.js';


import {
  FilesetResolver,
  PoseLandmarker
} from '@mediapipe/tasks-vision';

export function createRiverMotion({
  onPaddle,
  onPause
}) {
  let enabled = false;
  let started = false;
  let loading = false;
  let model = null;
  let stream = null;
  let generation = 0;

  let readySince = null;
  let tutorialStep = 0;
  let tutorialPassedAt = null;
  const tutorialHoldTime = 3000;
  const tutorial = createMotionTutorial({
    onKeyboard: () => stop()
  });
  let leftArmed = false;
  let rightArmed = false;
  let lastStroke = -Infinity;
  let lastVideoTime = -1;
  let lastValidTime = -Infinity;
  let lastInference = -Infinity;
  let handsRaised = false;

  const panel = document.createElement('div');

  panel.style.cssText = `
    position:fixed;
    top:82px;
    right:24px;
    left:auto;
    width:160px;
    padding:5px;
    background:rgba(25,35,55,.78);
    border:1px solid rgba(188,228,206,.35);
    border-radius:5px;
    color:#e8eee8;
    font:11px Arial,sans-serif;
    z-index:150;
    box-sizing:border-box;
  `;

  panel.innerHTML = `
    <div style="
      letter-spacing:2px;
      margin-bottom:8px
    ">MOTION CONTROL</div>

    <video autoplay playsinline muted style="
      width:100%;
      display:none;
      border-radius:7px;
      transform:scaleX(-1);
    "></video>

    <div class="motion-status" style="
      margin:8px 0;
      line-height:1.5;
      color:#bce4ce;
    ">Keyboard mode</div>

    <div class="motion-progress" style="
      height:4px;
      background:#101827;
      border-radius:4px;
      overflow:hidden;
      margin-bottom:8px;
      display:none;
    ">
      <div class="motion-fill" style="
        width:0%;
        height:100%;
        background:#bce4ce;
      "></div>
    </div>

    <button style="
      width:100%;
      padding:8px;
      border:0;
      border-radius:7px;
      background:#bce4ce;
      color:#192337;
      cursor:pointer;
    ">Enable Motion</button>
  `;

  document.body.appendChild(panel);

  const video = panel.querySelector('video');
  const status = panel.querySelector('.motion-status');
  const progress = panel.querySelector('.motion-progress');
  const fill = panel.querySelector('.motion-fill');
  const button = panel.querySelector('button');

  panel.id = 'ch04-motion-panel';

  button.id = 'ch04-motion-toggle';

  button.style.cssText = `
    position:fixed;
    top:24px;
    right:184px;
    width:132px;
    height:38px;
    padding:0 12px;
    border:1px solid rgba(235,225,210,.4);
    border-radius:5px;
    background:rgba(25,35,55,.78);
    color:#f4e7d3;
    font:13px Arial,sans-serif;
    cursor:pointer;
    z-index:160;
  `;

  document.body.appendChild(button);

  panel.firstElementChild.style.display = 'none';

  status.style.textAlign = 'center';
  status.style.margin = '4px 0';

  video.style.borderRadius = '2px';

  panel.style.display = 'none';

  function resetGesture() {
    started = false;
    readySince = null;
    tutorialStep = 0;
    tutorialPassedAt = null;
    tutorial.hide();
    leftArmed = false;
    rightArmed = false;
    handsRaised = false;
    lastStroke = -Infinity;
    lastValidTime = -Infinity;
    fill.style.width = '0%';

    if (enabled) {
      onPause(true);
      progress.style.display = 'none';
      if (!loading && stream) {
        tutorial.show(0);
      }
      status.textContent = 'Motion setup';
    }
  }

  function stop() {
    generation++;
    enabled = false;
    loading = false;
    started = false;
    handsRaised = false;

    stream?.getTracks().forEach(t => t.stop());
    stream = null;

    tutorial.hide();
    video.srcObject = null;
    video.style.display = 'none';
    panel.style.display = 'none';
    progress.style.display = 'none';

    status.textContent = 'Keyboard mode';
    button.textContent = 'Enable Motion';

    onPause(false);
  }

  async function start() {
    const token = ++generation;

    enabled = true;
    loading = true;
    panel.style.display = 'block';

    resetGesture();

    status.textContent = 'Loading motion model...';
    button.textContent = 'Use Keyboard';

    try {
      if (!model) {
        const vision =
          await FilesetResolver.forVisionTasks(
            'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm'
          );

        const loaded =
          await PoseLandmarker.createFromOptions(
            vision,
            {
              baseOptions: {
                modelAssetPath:
                  'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task',
                delegate: 'CPU'
              },
              runningMode: 'VIDEO',
              numPoses: 1,
              minPoseDetectionConfidence: 0.5,
              minPosePresenceConfidence: 0.5,
              minTrackingConfidence: 0.5
            }
          );

        if (token !== generation) {
          loaded.close();
          return;
        }

        model = loaded;
      }

      const cameraStream =
        await navigator.mediaDevices.getUserMedia({
          video: {
            width: 640,
            height: 480,
            facingMode: 'user'
          },
          audio: false
        });

      if (token !== generation) {
        cameraStream.getTracks().forEach(t => t.stop());
        return;
      }

      stream = cameraStream;
      video.srcObject = stream;

      await video.play();

      if (token !== generation) return;

      video.style.display = 'block';

      loading = false;
      tutorial.show(0);
      progress.style.display = 'none';
      lastVideoTime = -1;
      lastInference = -Infinity;

      status.textContent = 'Hold your paddle';

    } catch (error) {
      if (token !== generation) return;

      console.error(error);
      stop();

      status.textContent =
        'Camera unavailable. Keyboard mode.';
    }
  }

  button.onclick = () => {
    if (enabled) stop();
    else start();
  };

  function distance(a,b) {
    return Math.hypot(
      (a.x-b.x)*video.videoWidth,
      (a.y-b.y)*video.videoHeight
    );
  }

  function elbowAngle(a,b,c) {
    const ux = (a.x-b.x)*video.videoWidth;
    const uy = (a.y-b.y)*video.videoHeight;
    const vx = (c.x-b.x)*video.videoWidth;
    const vy = (c.y-b.y)*video.videoHeight;

    const length =
      Math.hypot(ux,uy)*Math.hypot(vx,vy);

    if (length < 0.0001) return 180;

    const cosine = Math.max(-1,Math.min(1,
      (ux*vx+uy*vy)/length
    ));

    return Math.acos(cosine)*180/Math.PI;
  }

  function lost() {
    leftArmed = false;
    rightArmed = false;
    handsRaised = false;
    readySince = null;

    if (!started) {
      fill.style.width = '0%';
      tutorialPassedAt = null;
      tutorial.update(
        0, 'Keep your upper body in frame'
      );
    }

    onPause(true);

    status.textContent =
      'Tracking lost - paused';
  }

  function processPose(pose, now) {
    const required = started
      ? [11,12]
      : [0,11,12,13,14,15,16];

    const valid = !!pose && required.every(
      i => (pose[i].visibility ?? 0) >
        (started ? 0.45 : 0.5)
    );

    if (!valid) {
      lost();
      return;
    }

    const ls = pose[11];
    const rs = pose[12];
    const lw = pose[15];
    const rw = pose[16];

    const sw = distance(ls,rs);

    if (sw < 30) {
      lost();
      return;
    }

    lastValidTime = now;

    if (!started) {
      const ratio = distance(lw,rw)/sw;

      const heightDifference =
        Math.abs(lw.y-rw.y)*video.videoHeight/sw;

      const holding =
        ratio >= 0.4 &&
        ratio <= 1.4 &&
        heightDifference <= 0.35 &&
        lw.y > ls.y &&
        rw.y > rs.y &&
        elbowAngle(ls,pose[13],lw) < 155 &&
        elbowAngle(rs,pose[14],rw) < 155;

      const leftHeight =
        (lw.y-ls.y)*video.videoHeight/sw;

      const rightHeight =
        (rw.y-rs.y)*video.videoHeight/sw;

      const inFrame =
        [0,11,12,13,14,15,16].every(i =>
          pose[i].x > 0.03 &&
          pose[i].x < 0.97 &&
          pose[i].y > 0.03 &&
          pose[i].y < 0.97
        );

      const correct = [
        inFrame,
        holding,
        leftHeight < 0.08 &&
          rightHeight > 0.16,
        rightHeight < 0.08 &&
          leftHeight > 0.16,
        leftHeight > 0.16 &&
          rightHeight > 0.16
      ][tutorialStep] && inFrame;

      if (tutorialPassedAt !== null) {
        if (now-tutorialPassedAt < 650) return;

        tutorialStep++;
        tutorialPassedAt = null;
        readySince = null;

        if (tutorialStep >= tutorial.count) {
          started = true;
          lastStroke = now;
          leftArmed = true;
          rightArmed = true;

          tutorial.hide();
          progress.style.display = 'none';

          status.textContent = 'Motion ready';
          onPause(false);
          return;
        }

        tutorial.show(tutorialStep);
        return;
      }

      if (!correct) {
        readySince = null;

        tutorial.update(
          0,
          inFrame
            ? 'Adjust your pose'
            : 'Keep your upper body in frame'
        );

        status.textContent = 'Motion setup';
        return;
      }

      if (readySince === null) {
        readySince = now;
      }

      const amount = Math.min(
        (now-readySince)/tutorialHoldTime,
        1
      );

      tutorial.update(
        amount,
        amount >= 1
          ? 'Pose confirmed'
          : 'Correct pose - hold still'
      );

      if (amount >= 1) {
        tutorialPassedAt = now;
      }

      return;
    }

    onPause(false);

    const leftHeight =
      (lw.y-ls.y)*video.videoHeight/sw;

    const rightHeight =
      (rw.y-rs.y)*video.videoHeight/sw;

    const leftVisible =
      (lw.visibility ?? 0) > 0.45;

    const leftRaised =
      leftVisible && leftHeight < 0.08;
    const rightVisible =
      (rw.visibility ?? 0) > 0.45;

    const rightRaised =
      rightVisible && rightHeight < 0.08;

    handsRaised = leftRaised || rightRaised;

    if (!leftVisible) leftArmed = false;
    else if (leftHeight > 0.16) leftArmed = true;
    if (!rightVisible) rightArmed = false;
    else if (rightHeight > 0.16) rightArmed = true;

    let direction = 0;

    if (leftRaised && rightRaised) {
      leftArmed = false;
      rightArmed = false;
    } else if (now-lastStroke >= 250) {
      if (leftRaised && leftArmed) {
        direction = -1;
      } else if (rightRaised && rightArmed) {
        direction = 1;
      }
    }

    if (direction && onPaddle(direction)) {
      if (direction < 0) leftArmed = false;
      else rightArmed = false;

      lastStroke = now;
    }

    status.textContent =
      now-lastStroke >= 1500 && !handsRaised
        ? 'G7 - Free drifting'
        : 'G6 - Paddle active';
  }

  function update(now) {
    if (!enabled || loading) return;

    if (now-lastValidTime > 500) {
      lost();
    }

    if (
      !model ||
      video.readyState < 2 ||
      video.currentTime === lastVideoTime ||
      now-lastInference < 45
    ) return;

    lastVideoTime = video.currentTime;
    lastInference = now;

    try {
      const result = model.detectForVideo(
        video,performance.now()
      );

      processPose(result.landmarks[0],now);

    } catch (error) {
      console.error(error);
      stop();
      status.textContent =
        'Motion error. Keyboard mode.';
    }
  }

  window.addEventListener('pagehide',stop);

  return {
    update,
    reset:resetGesture,
    stop,
    handsRaised:() => enabled && handsRaised
  };
}
