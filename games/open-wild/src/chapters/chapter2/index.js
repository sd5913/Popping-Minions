import { CHAPTER, FEEDBACK, NARRATION, DIALOGUE, COPY, progressToDistance } from "./data.js";
import builders from "./builders.js";
import * as THREE from "three";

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
    model: `${import.meta.env.BASE_URL}models/chapter2.glb`,
    async beforeMount(runner, scene, model) {
      scene.background.set(0xbaaa9e);
      scene.fog.color.set(0xbaaa9e);
      scene.fog.near = 60;
      scene.fog.far = 155;
      scene.environmentIntensity = 0.3;
      runner.renderer.toneMapping = THREE.AgXToneMapping;
      runner.renderer.toneMappingExposure = 1.03;
      runner.bloom.strength = 0.04;
      runner.camera.fov = 49.43;
      runner.camera.updateProjectionMatrix();

      const sun = scene.children.find((light) => light.isDirectionalLight && light.castShadow);
      sun.color.setRGB(1, 0.74, 0.49);
      sun.intensity = 1.8;
      sun.position.set(31.5, 19.5, 2.1);
      sun.target.position.set(0, 0, -13);
      scene.add(sun.target);
      sun.shadow.camera.left = -35;
      sun.shadow.camera.right = 35;
      sun.shadow.camera.top = 28;
      sun.shadow.camera.bottom = -28;
      sun.shadow.camera.far = 90;
      sun.shadow.bias = -0.001;
      sun.shadow.normalBias = 0.08;
      sun.shadow.camera.updateProjectionMatrix();
      const calibratedMaterials = new Set();
      model.traverse((node) => {
        if (!node.isMesh) return;
        node.castShadow = /roof|gable|trunk|canopy|haystack/i.test(node.name);
        for (const material of [node.material].flat()) {
          if (!material || calibratedMaterials.has(material)) continue;
          calibratedMaterials.add(material);
          if (material.name === "Honey-colored dirt") {
            material.onBeforeCompile = (shader) => {
              shader.fragmentShader = shader.fragmentShader.replace(
                "#include <map_fragment>",
                "#include <map_fragment>\n diffuseColor.rgb = mix(vec3(0.46, 0.30, 0.18), diffuseColor.rgb, 0.28);",
              );
            };
          }
          if (!material?.normalMap) continue;
          material.normalScale.setScalar(/dirt|meadow|ground cover/i.test(material.name) ? 0.12 : 0.35);
        }
      });

      const texture = await new THREE.TextureLoader().loadAsync(`${import.meta.env.BASE_URL}images/chapter2-live-sky.jpg`).catch(() => null);
      if (!texture) return;
      if (runner.scene !== scene) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      scene.background = texture;
    },
  },
  builders,
  hooks: {
    onUpdate(runner) {
      if (runner.dustPoints) runner.dustPoints.visible = false;
      if (runner.portalGlow) runner.portalGlow.visible = false;
    },
  },
};
