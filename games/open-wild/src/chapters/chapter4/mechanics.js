// Chapter 04 boarding and river flow, driven through shared Runner hooks.

export function createMechanics(CHAPTER, progressToDistance) {
  let environment = null;
  let runner = null;
  let prompt = null;
  let label = null;
  let hint = null;
  let fill = null;
  const boardingDistance = progressToDistance(CHAPTER.signature.boarding.start);
  const boardingWait = CHAPTER.signature.boarding.autoAfter * 1000;
  let phase = "approach";
  let waitDeadline = null;
  let waitRemaining = boardingWait;
  let hideAt = 0;
  let time = 0;
  let drifting = false;
  let idle = 0;
  let lastLane = 1;
  let route = null;

  function remainingWait() {
    return waitDeadline === null ? waitRemaining : Math.max(0, waitDeadline - performance.now());
  }

  function updatePrompt() {
    if (!prompt) return;
    const running = runner?.game.state === "running";
    const boarded = phase === "boarded";
    prompt.hidden = !running || (phase !== "waiting" && !hideAt);
    prompt.disabled = phase !== "waiting";
    prompt.classList.toggle("is-complete", boarded);
    if (prompt.hidden) return;

    const title = boarded ? "The current takes it from here" : "Board the paper boat";
    const countdown = `Leaves in ${Math.max(1, Math.ceil(remainingWait() / 1000))} s`;
    const controls = runner.handRenderBudget
      ? "Click, press E, or make a fist"
      : "Click or press E";
    const instructions = boarded ? "" : `${controls} · ${countdown}`;
    if (label.textContent !== title) label.textContent = title;
    if (hint.textContent !== instructions) hint.textContent = instructions;
    hint.hidden = boarded;
    fill.style.transform = `scaleX(${boarded ? 1 : 1 - remainingWait() / boardingWait})`;
  }

  function board(run, announce = true) {
    if (phase !== "waiting" || run.game.state !== "running") return false;
    phase = "boarded";
    waitDeadline = null;
    waitRemaining = 0;
    hideAt = announce ? performance.now() + 1200 : 0;
    idle = 0;
    lastLane = run.game.lane;
    if (environment) environment.boarded = true;
    environment.boat.visible = true;
    updatePrompt();
    if (announce) {
      run._showToast("The paper boat takes your weight", "You sit low on the water. The current is already moving.", "#d3b279");
      run._showSubtitle("Hold a course — or let the river pick one.", 2800);
    }
    return true;
  }

  function endDrift(run) {
    if (!drifting) return;
    drifting = false;
    idle = 0;
    run.game.motionLabel = "Rowing the river";
  }

  return {
    detach() {
      if (prompt) prompt.hidden = true;
      environment = null;
      runner = null;
      phase = "approach";
      waitDeadline = null;
      waitRemaining = boardingWait;
    },

    attach(activeRunner, sceneEnvironment) {
      runner = activeRunner;
      environment = sceneEnvironment;
      resetBoat();
      if (prompt) return;

      prompt = document.createElement("button");
      prompt.id = "chapter-4-interaction";
      prompt.className = "chapter-interaction";
      prompt.type = "button";
      prompt.hidden = true;
      prompt.setAttribute("aria-labelledby", "chapter-4-boarding-label");
      prompt.setAttribute("aria-describedby", "chapter-4-boarding-hint");
      prompt.innerHTML = '<span class="interaction-label" id="chapter-4-boarding-label"></span><span class="boarding-hint" id="chapter-4-boarding-hint"></span><i class="interaction-track" aria-hidden="true"><b></b></i>';
      label = prompt.querySelector(".interaction-label");
      hint = prompt.querySelector(".boarding-hint");
      fill = prompt.querySelector(".interaction-track b");
      prompt.addEventListener("keydown", (event) => {
        if (event.code === "Space" || event.code === "Enter") {
          event.stopPropagation();
          if (event.repeat) event.preventDefault();
        }
      });
      prompt.addEventListener("click", () => {
        if (phase === "waiting" && runner) board(runner);
      });
      document.body.appendChild(prompt);
    },

    onStart(activeRunner) {
      runner = activeRunner;
      phase = "approach";
      waitDeadline = null;
      waitRemaining = boardingWait;
      hideAt = 0;
      drifting = false;
      idle = 0;
      route = null;
      lastLane = activeRunner.game.lane;
      activeRunner.game.motionLabel = "Walking the bank";
      resetBoat();
      updatePrompt();
    },

    onStateChange(activeRunner) {
      if (activeRunner.game.state !== "running") {
        waitRemaining = remainingWait();
        waitDeadline = null;
        hideAt = 0;
      } else if (phase === "waiting" && waitDeadline === null) {
        waitDeadline = performance.now() + waitRemaining;
      }
      updatePrompt();
    },

    onKeyDown(activeRunner, event) {
      if (event.code === "KeyE") {
        if (phase === "waiting" && activeRunner.game.state === "running") {
          board(activeRunner);
          event.preventDefault();
          return true;
        }
        return false;
      }
      if (["KeyA", "KeyD", "ArrowLeft", "ArrowRight"].includes(event.code)) {
        idle = 0;
        if (phase === "boarded") endDrift(activeRunner);
      }
      return false;
    },

    onInteractChange(activeRunner) {
      if (phase === "waiting" && activeRunner.handInteractHeld) board(activeRunner);
    },

    movementLimit() {
      return environment && phase !== "boarded" ? boardingDistance : Infinity;
    },

    updateBoarding(activeRunner, dt) {
      if (!environment || phase === "boarded" || activeRunner.game.distance < boardingDistance) return false;
      if (phase === "approach") {
        phase = "waiting";
        waitDeadline = performance.now() + boardingWait;
      }
      activeRunner.game.motionLabel = "Waiting to board";
      activeRunner.game.distance = boardingDistance;
      activeRunner.game.prevDistance = boardingDistance;
      activeRunner.game.lastSpeed = 0;
      activeRunner.game.jumpY = 0;
      activeRunner.game.jumpV = 0;

      if (remainingWait() <= 0) board(activeRunner);
      updatePrompt();
      activeRunner._updateCamera(dt);
      return true;
    },

    onTeleport(activeRunner, percent) {
      if (percent > CHAPTER.signature.boarding.start + 1 && phase !== "boarded") {
        phase = "waiting";
        board(activeRunner, false);
      }
    },

    speedMultiplier() {
      return drifting ? 1.06 : 1;
    },

    onUpdate(activeRunner, dt) {
      if (!environment) return;
      time += dt;
      const { boat, wake, streaks, bankLights } = environment;
      const boatBaseY = environment.boatStartPosition?.y ?? CHAPTER.groundY;
      const advancing = activeRunner.game.state === "running" && !activeRunner.game.dialogueActive;
      if (advancing) {
        if (environment.surfaceTime) environment.surfaceTime.value += dt;
        for (const streak of streaks) {
          streak.position.z -= streak.userData.speed * dt;
          if (streak.position.z < environment.endZ) {
            streak.position.z += environment.startZ - environment.endZ;
          }
        }
      }
      bankLights.forEach((light, index) => {
        light.material.opacity = 0.65 + Math.sin(time * 1.4 + index * 0.8) * 0.1;
      });
      boat.position.y = boatBaseY + Math.sin(time * 1.6) * 0.035;

      if (hideAt && performance.now() >= hideAt) {
        hideAt = 0;
        updatePrompt();
      }
      if (!advancing || phase !== "boarded") return;

      const game = activeRunner.game;
      const percent = (game.distance / CHAPTER.length) * 100;
      game.cameraOffsetY = 0.72;
      boat.visible = true;
      boat.position.set(
        game.playerX,
        boatBaseY + game.jumpY + Math.sin(time * 2.1) * 0.035,
        CHAPTER.startZ - activeRunner._visualDistance(game.distance),
      );
      boat.rotation.y = 0;
      const sidewaysSpeed = (game.playerX - (boat.userData.lastX ?? game.playerX)) / Math.max(dt, 0.001);
      boat.rotation.z = Math.max(-0.2, Math.min(0.2, -sidewaysSpeed * 0.05)) + Math.sin(time * 1.3) * 0.015;
      boat.userData.lastX = game.playerX;
      wake.visible = game.jumpY < 0.15;

      if (game.lane !== lastLane) {
        lastLane = game.lane;
        idle = 0;
        endDrift(activeRunner);
      }
      if (percent < CHAPTER.signature.fork.p - 0.5) {
        idle += dt;
        if (idle >= CHAPTER.signature.drift.idle && !drifting) {
          drifting = true;
          activeRunner._showToast("Drift Mode", "No stroke for a moment. The river keeps the course.", "#8fa39c");
          activeRunner._showSubtitle("You stop paddling. The water does not.", 2600);
        }
      }

      game.motionLabel = drifting ? "Drifting on the current" : "Rowing the river";
      if (route || percent < CHAPTER.signature.fork.p) return;
      route = drifting ? "drift" : "rowed";
      if (drifting) {
        activeRunner._showToast("The current finds the quiet channel", "You let the river choose. It chooses the far bank.", "#8fa39c");
        activeRunner._showSubtitle("You were not drifting away. You were arriving.", 2800);
      } else {
        activeRunner._showToast("You keep rowing", "Every stroke is yours. The bank comes anyway.", "#d3b279");
        activeRunner._showSubtitle("The far bank does not care how you got there.", 2800);
      }
    },

    onComplete() {
      hideAt = 0;
      if (prompt) prompt.hidden = true;
    },

    snapshot() {
      return {
        phase,
        boarded: phase === "boarded",
        boardingCountdown: phase === "waiting" ? Number((remainingWait() / 1000).toFixed(2)) : null,
        drifting,
        idle: Number(idle.toFixed(2)),
        forkResolved: route !== null,
        route,
      };
    },
  };

  function resetBoat() {
    if (!environment) return;
    environment.boarded = false;
    environment.boat.visible = true;
    environment.fallbackHull.visible = !environment.useModelBoat;
    if (environment.boatStartPosition) environment.boat.position.copy(environment.boatStartPosition);
    else {
      environment.boat.position.set(
        0,
        CHAPTER.groundY,
        CHAPTER.startZ - boardingDistance * CHAPTER.visualDistanceScale,
      );
    }
    environment.boat.rotation.set(0, 0, 0);
    environment.wake.visible = false;
    environment.sourceBoatNodes?.forEach((node) => { node.visible = true; });
  }
}
