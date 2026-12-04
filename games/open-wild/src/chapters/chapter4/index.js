import { mountLandscape } from "./landscape.js";
import { CHAPTER, FEEDBACK, NARRATION, DIALOGUE, COPY, progressToDistance } from "./data.js";
import builders from "./builders.js";
import { createMechanics } from "./mechanics.js";

const mechanics = createMechanics(CHAPTER, progressToDistance);

let landscape = null;

export default {
  id: CHAPTER.id,
  number: CHAPTER.number,
  title: CHAPTER.title,
  series: CHAPTER.series,
  data: CHAPTER,
  copy: COPY,
  feedback: FEEDBACK,
  narration: NARRATION,
  dialogue: DIALOGUE,
  progressToDistance,
  scene: {
    model: `${import.meta.env.BASE_URL}models/chapter4-ink.glb`,
    beforeMount(runner, scene, model) {
      const distance = (p) => progressToDistance(p) * (CHAPTER.visualDistanceScale ?? 1);
      const environment = builders.buildEnvironment(scene, runner.MAT || builders.buildMaterials(), CHAPTER, distance);
      landscape = mountLandscape(runner, scene, model, environment, CHAPTER);
      mechanics.attach(runner, environment);
    },
  },
  builders,
  hooks: {
    ...mechanics,
    onUpdate(runner, dt) {
      mechanics.onUpdate(runner, dt);
      const advancing = runner.game.state === "running" && !runner.game.dialogueActive;
      landscape?.update(advancing ? dt : 0);
    },
    detach() {
      mechanics.detach();
      landscape?.dispose();
      landscape = null;
    },
  },
};
