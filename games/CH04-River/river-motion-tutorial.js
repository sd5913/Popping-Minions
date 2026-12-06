export function createMotionTutorial({ onKeyboard }) {
  const steps = [
    {
      title: 'Position yourself',
      description: 'Sit approximately 1–1.5 metres away from your camera. Keep your upper body and both hands fully in view.'
    },
    {
      title: 'Hold your paddle',
      description: 'Hold both hands level in front of your body, below shoulder height. Maintain this pose for 3 seconds.'
    },
    {
      title: 'Raise your left hand',
      description: 'Raise your left hand to shoulder height. Keep your right hand in its original position. Hold for 3 seconds.'
    },
    {
      title: 'Raise your right hand',
      description: 'Raise your right hand to shoulder height. Keep your left hand in its original position. Hold for 3 seconds.'
    },
    {
      title: 'Return to neutral',
      description: 'Bring both hands back to the same horizontal level. Hold for 3 seconds to drift forward.'
    }
  ];

  const modal = document.createElement('div');

  modal.id = 'ch04-motion-tutorial';

  modal.style.cssText = `
    position:fixed;
    left:50%;
    top:50%;
    transform:translate(-50%,-50%);
    width:min(540px,calc(100vw - 40px));
    max-height:90vh;
    overflow:auto;
    box-sizing:border-box;
    padding:26px;
    background:rgba(25,35,55,.97);
    border:1px solid #c8b895;
    border-radius:6px;
    color:#fff1d5;
    box-shadow:0 20px 70px #0005;
    font:15px Arial,sans-serif;
    z-index:180;
    display:none;
  `;

  modal.innerHTML = `
    <div class="mt-step" style="
      color:#e4c58c;
      font-size:12px;
      letter-spacing:3px;
      margin-bottom:12px">
    </div>

    <div class="mt-segments" style="
      display:flex;
      gap:5px;
      margin-bottom:20px">
    </div>

    <div class="mt-title" style="
      font:30px Georgia,serif;
      margin-bottom:14px">
    </div>

    <div class="mt-description" style="
      color:#d8dfed;
      line-height:1.6;
      min-height:48px">
    </div>

    <div class="mt-icon" style="
      height:clamp(180px,30vh,260px);
      background:#101a2c;
      border:1px solid #62718a;
      border-radius:4px;
      margin:16px 0;
      display:flex;
      align-items:center;
      justify-content:center">
    </div>

    <div style="
      display:flex;
      justify-content:space-between;
      gap:12px;
      font-size:12px;
      margin-bottom:12px">

      <span class="mt-status">
        Waiting for correct pose...
      </span>

      <span class="mt-time" style="
        white-space:nowrap">
        0.0 / 3.0 s
      </span>
    </div>

    <div style="
      height:8px;
      background:#465269;
      border-radius:6px;
      overflow:hidden">

      <div class="mt-fill" style="
        height:100%;
        width:0%;
        background:#e4c58c;
        transition:width .08s linear">
      </div>
    </div>

    <div style="
      margin-top:16px;
      padding:10px 12px;
      border-left:2px solid #bce4ce;
      background:#bce4ce0a;
      color:#bce4ce;
      font-size:12px;
      line-height:1.5">
      Keep both hands visible in the camera frame at all times.
    </div>

    <button class="mt-keyboard" style="
      margin-top:24px;
      padding:10px 18px;
      background:#ffffff08;
      color:#fff1d5;
      border:1px solid #8c97aa;
      border-radius:4px;
      cursor:pointer">
      Use Keyboard
    </button>
  `;

  document.body.appendChild(modal);

  const get = name =>
    modal.querySelector('.mt-' + name);

  get('keyboard').onclick = onKeyboard;

  function illustration(step) {
    const images = [
      'camera-setup.png',
      'hold-paddle.png',
      'raise-left.png',
      'raise-right.png',
      'neutral-pose.png'
    ];

    return `
      <img
        src="${import.meta.env.BASE_URL}textures/tutorial/${images[step]}"
        alt="${steps[step].title}"
        style="
          display:block;
          width:100%;
          height:100%;
          object-fit:contain;
          box-sizing:border-box;
          padding:8px;
        "
      />
    `;
  }

  function update(amount, message) {
    amount = Math.max(0, Math.min(1, amount));

    get('fill').style.width =
      amount * 100 + '%';

    get('fill').style.background =
      amount >= 1 ? '#bce4ce' : '#e4c58c';

    get('status').textContent = message;

    get('status').style.color =
      amount >= 1 ? '#bce4ce' : '#fff1d5';

    get('time').textContent =
      (amount * 3).toFixed(1) + ' / 3.0 s';
  }

  function show(step) {
    const item = steps[step];
    if (!item) return;

    modal.style.display = 'block';

    get('step').textContent =
      'MOTION SETUP · 0' + (step + 1) + ' / 05';

    get('title').textContent = item.title;

    get('description').textContent =
      item.description;

    get('icon').innerHTML =
      illustration(step);

    get('segments').innerHTML =
      steps.map((_, i) => `
        <div style="
          flex:1;
          height:3px;
          border-radius:3px;
          background:${i < step
            ? '#bce4ce'
            : i === step
            ? '#e4c58c'
            : '#465269'}">
        </div>
      `).join('');

    update(0, 'Waiting for correct pose...');
  }

  function hide() {
    modal.style.display = 'none';
  }

  return {
    show,
    hide,
    update,
    count: steps.length
  };
}
