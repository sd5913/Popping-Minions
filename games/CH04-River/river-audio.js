// CH04 River Audio System

export function createRiverAudio() {
  const bgm = new Audio(
    import.meta.env.BASE_URL + 'audio/bgm/river-bgm.mp3'
  );

  const ambience = new Audio(
    import.meta.env.BASE_URL + 'audio/ambience/river-flow.mp3'
  );

  bgm.loop = true;
  ambience.loop = true;

  bgm.volume = 0.25;
  ambience.volume = 0.04;

  bgm.preload = 'auto';
  ambience.preload = 'auto';

  const drift = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/boat-drift.mp3'
  );

  const paddle = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/paddle.mp3'
  );

  const flowerSingle = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/flower-single.mp3'
  );

  const flowerCluster = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/flower-cluster.mp3'
  );

  flowerSingle.preload = 'auto';
  flowerCluster.preload = 'auto';

  drift.preload = 'auto';
  paddle.preload = 'auto';

  let nextDriftTime = 0;
  let enabled = false;
  let busy = false;
  let wantsSound = true;

  const button = document.createElement('button');

  button.textContent = 'Sound On';

  button.style.cssText = `
    position:fixed;
    top:24px;
    right:64px;
    z-index:160;
    width:110px;
    height:38px;
    padding:0 12px;
    border:1px solid rgba(235,225,210,.35);
    border-radius:5px;
    background:rgba(25,35,55,.65);
    color:#f4e7d3;
    font-family:Arial,sans-serif;
    font-size:13px;
    letter-spacing:0;
    cursor:pointer;
    backdrop-filter:blur(8px);
  `;

  document.body.appendChild(button);

  async function start() {
    if (busy || enabled || endingActive || !wantsSound) return;
    busy = true;

    try {
      await Promise.all([
        bgm.play(),
        ambience.play()
      ]);

      enabled = true;
      button.textContent = 'Sound On';

    } catch (error) {
      bgm.pause();
      ambience.pause();
      enabled = false;
      button.textContent = wantsSound
        ? 'Sound On' : 'Sound Off';
      console.warn('CH04 audio:', error);

    } finally {
      busy = false;
    }
  }

  const endingSound = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/ending.mp3'
  );

  endingSound.preload = 'auto';

  let endingActive = false;

  function playEnding() {
    if (endingActive) return;

    endingActive = true;

    stopMemorySounds();
    stopFoxSounds();
    stopWaterInteractions();
    stopObstacleSounds();

    flowerSingle.pause();
    flowerCluster.pause();
    drift.pause();
    paddle.pause();

    playEffect(endingSound, 0.45);
  }

  function updateEnding(age) {
    if (!endingActive) return;

    const bgmFade =
      Math.max(0, 1 - age / 4);

    const ambienceFade =
      Math.max(0, 1 - age / 6);

    bgm.volume = 0.25 * bgmFade;
    ambience.volume = 0.04 * ambienceFade;

    if (age >= 4) bgm.pause();
    if (age >= 6) ambience.pause();
    if (age >= 8) endingSound.pause();
  }

  function resetEnding() {
    endingActive = false;

    endingSound.pause();
    endingSound.currentTime = 0;

    bgm.volume = 0.25;
    ambience.volume = 0.04;

    bgm.currentTime = 0;
    ambience.currentTime = 0;

    nextDriftTime = performance.now() + 2000;

    if (enabled) {
      Promise.all([
        bgm.play(),
        ambience.play()
      ]).catch(error => {
        console.warn('CH04 audio reset:', error);
      });
    }
  }

  function playEffect(audio, volume) {
    if (!enabled) return;

    audio.pause();
    audio.currentTime = 0;
    audio.volume = volume;

    audio.play().catch(error => {
      console.warn('CH04 SFX:', error);
    });
  }

  const obstacleSounds = {
    rock: new Audio(
      import.meta.env.BASE_URL + 'audio/sfx/rock-hit-v5.mp3'
    ),
    wood: new Audio(
      import.meta.env.BASE_URL + 'audio/sfx/wood-hit.mp3'
    ),
    protected: new Audio(
      import.meta.env.BASE_URL + 'audio/sfx/protected.mp3'
    )
  };

  Object.values(obstacleSounds).forEach(sound => {
    sound.preload = 'auto';
  });

  function stopObstacleSounds() {
    Object.values(obstacleSounds).forEach(sound => {
      sound.pause();
    });
  }

  const vortexSound = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/vortex.mp3'
  );

  const currentSound = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/current.mp3'
  );

  vortexSound.preload = 'auto';
  currentSound.preload = 'auto';

  function stopWaterInteractions() {
    vortexSound.pause();
    currentSound.pause();
  }

  const foxArrivalSound = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/fox-arrival.mp3'
  );

  const dialogueNextSound = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/dialogue-next.mp3'
  );

  const foxFarewellSound = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/fox-farewell.mp3'
  );

  const foxSounds = [
    foxArrivalSound,
    dialogueNextSound,
    foxFarewellSound
  ];

  foxSounds.forEach(sound => {
    sound.preload = 'auto';
  });

  function stopFoxSounds() {
    foxSounds.forEach(sound => sound.pause());
  }

  const memory07Sound = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/memory-07.mp3'
  );

  const memory08Sound = new Audio(
    import.meta.env.BASE_URL + 'audio/sfx/memory-08.mp3'
  );

  memory07Sound.preload = 'auto';
  memory08Sound.preload = 'auto';

  function stopMemorySounds() {
    memory07Sound.pause();
    memory08Sound.pause();
  }

  function playMemory(id) {
    if (!enabled) return;

    stopMemorySounds();
    stopFoxSounds();

    if (id === 'M07') {
      playEffect(memory07Sound, 0.40);
    } else if (id === 'M08') {
      playEffect(memory08Sound, 0.45);
    }

    console.log('CH04 memory sound:', id);
  }


  const foxVoices = [1, 2, 3, 4].map(i => {
    const audio = new Audio(
      import.meta.env.BASE_URL +
      'audio/voice/fox-voice-0' + i + '.mp3'
    );
    audio.preload = 'auto';
    audio.volume = 0.85;
    return audio;
  });

  const playerVoices = [1, 2].map(i => {
    const audio = new Audio(
      import.meta.env.BASE_URL +
      'audio/voice/player-voice-0' + i + '.mp3'
    );
    audio.preload = 'auto';
    audio.volume = 0.85;
    return audio;
  });

  let activeFoxVoice = null;

  function stopFoxVoice() {
    foxVoiceSuspended = false;
    [...foxVoices, ...playerVoices].forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
    activeFoxVoice = null;
  }

  function playFoxVoice(index) {
    stopFoxVoice();
    if (!enabled) return;
    const audio = foxVoices[index - 1];
    if (!audio) return;
    dialogueNextSound.pause();
    activeFoxVoice = audio;
    playEffect(audio, 0.85);
    console.log('CH04 fox voice:', index);
  }


  function playPlayerVoice(index) {
    stopFoxVoice();
    if (!enabled) return;

    const audio = playerVoices[index - 1];
    if (!audio) return;

    dialogueNextSound.pause();
    activeFoxVoice = audio;

    playEffect(audio, 0.85);

    console.log('CH04 player voice:', index);
  }

  let foxVoiceSuspended = false;

  function updateFoxVoice(paused, finished) {
    if (!enabled || finished) {
      stopFoxVoice();
      foxVoiceSuspended = false;
      return;
    }

    if (paused) {
      if (activeFoxVoice &&
          !activeFoxVoice.paused &&
          !activeFoxVoice.ended) {
        activeFoxVoice.pause();
        foxVoiceSuspended = true;
      }
    } else if (foxVoiceSuspended) {
      foxVoiceSuspended = false;

      if (activeFoxVoice &&
          !activeFoxVoice.ended) {
        activeFoxVoice.play().catch(console.warn);
      }
    }

    if (endingActive) return;

    const speaking = activeFoxVoice &&
      !activeFoxVoice.ended &&
      (!activeFoxVoice.paused || foxVoiceSuspended);

    const targetBGM = speaking ? 0.10 : 0.25;
    const targetAmbience = speaking ? 0.02 : 0.04;

    bgm.volume +=
      (targetBGM - bgm.volume) * 0.08;

    ambience.volume +=
      (targetAmbience - ambience.volume) * 0.08;
  }

  function playFoxArrival() {
    playEffect(foxArrivalSound, 0.25);
  }

  function playDialogueNext() {
    playEffect(dialogueNextSound, 0.15);
  }

  function playFoxFarewell() {
    dialogueNextSound.pause();
    playEffect(foxFarewellSound, 0.30);
  }

  function playVortex() {
    if (!enabled) return;
    stopWaterInteractions();
    playEffect(vortexSound, 0.40);
    console.log('CH04 sound: vortex');
  }

  function playCurrent() {
    if (!enabled) return;
    stopWaterInteractions();
    playEffect(currentSound, 0.35);
    console.log('CH04 sound: cross current');
  }

  function playObstacle(kind) {
    if (!enabled || !obstacleSounds[kind]) return;

    stopObstacleSounds();

    const volumes = {
      rock: 0.20,
      wood: 1.00,
      protected: 0.40
    };

    console.log('CH04 obstacle sound:', kind);
    playEffect(obstacleSounds[kind], volumes[kind]);
  }

  function playFlower(flowering) {
    if (!enabled) return;

    flowerSingle.pause();
    flowerCluster.pause();

    playEffect(
      flowering ? flowerCluster : flowerSingle,
      flowering ? 0.20 : 0.25
    );
  }

  function playPaddle() {
    drift.pause();
    playEffect(paddle, 0.45);
    nextDriftTime = performance.now() + 3000;
  }

  function update(paused, finished) {
    updateFoxVoice(paused, finished);
    if (!enabled || paused || finished) {
      stopMemorySounds();
      stopFoxSounds();
      stopWaterInteractions();
      stopObstacleSounds();
      flowerSingle.pause();
      flowerCluster.pause();
      drift.pause();
      paddle.pause();
      nextDriftTime = performance.now() + 2000;
      return;
    }

    const now = performance.now();

    if (now >= nextDriftTime) {
      if (paddle.paused && drift.paused) {
        playEffect(drift, 0.01 + Math.random() * 0.01);
      }

      nextDriftTime =
        now + 3000 + Math.random() * 2000;
    }
  }

  function stop() {
    stopFoxVoice();
    endingSound.pause();
    stopMemorySounds();
    stopFoxSounds();
    stopWaterInteractions();
    stopObstacleSounds();
    flowerSingle.pause();
    flowerCluster.pause();
    drift.pause();
    paddle.pause();
    bgm.pause();
    ambience.pause();
    enabled = false;
    wantsSound = false;
    button.textContent = 'Sound Off';
  }

  button.id = 'ch04-sound-toggle';

  button.addEventListener('click', () => {
    if (busy) return;

    if (enabled) {
      stop();
    } else {
      wantsSound = true;
      button.textContent = 'Sound On';
      start();
    }
  });

  function unlockAudio(event) {
    if (event.target === button) return;
    if (wantsSound && !enabled && !busy) {
      start();
    }
  }

  window.addEventListener(
    'pointerdown', unlockAudio, true
  );

  window.addEventListener(
    'keydown', unlockAudio, true
  );

  queueMicrotask(() => start());

  window.addEventListener('pagehide', stop);

  return {
    start,
    stop,
    bgm,
    ambience,
    playPaddle,
    playFlower,
    playObstacle,
    playVortex,
    playCurrent,
    playFoxArrival,
    playFoxVoice,
    playPlayerVoice,
    stopFoxVoice,
    playDialogueNext,
    playFoxFarewell,
    stopFoxSounds,
    playMemory,
    stopMemorySounds,
    playEnding,
    updateEnding,
    resetEnding,
    update,
    isEnabled: () => enabled
  };
}
