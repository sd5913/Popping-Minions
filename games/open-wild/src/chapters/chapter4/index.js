import * as THREE from "three";
import { CHAPTER, FEEDBACK, NARRATION, DIALOGUE, COPY, progressToDistance } from "./data.js";
import builders from "./builders.js";
import { createMechanics } from "./mechanics.js";

const mechanics = createMechanics(CHAPTER, progressToDistance);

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
    backdrop: `${import.meta.env.BASE_URL}images/chapter4-blender-camera.png`,
    beforeMount(runner, scene, texture) {
      texture.colorSpace = THREE.SRGBColorSpace;
      scene.background = texture;
      scene.fog = null;
      runner.camera.fov = 43;
      runner.camera.updateProjectionMatrix();

      const environment = builders.buildEnvironment(scene, runner.MAT || builders.buildMaterials(), CHAPTER, progressToDistance);
      environment.water.visible = false;
      environment.streaks.forEach((streak) => { streak.visible = false; });
      environment.bankLights.forEach((lamp) => { lamp.parent.visible = false; });
      // The reference already includes the boat. Keep its gameplay state only.
      environment.boat.traverse((node) => node.layers.set(1));
      mechanics.attach(runner, environment);
    },
  },
  builders,
  hooks: mechanics,
};
