// Chapter 01 module — assembled from data and builders.
// Each chapter module must export the interface below so the engine can drive
// it generically. See ../ARCHITECTURE.md for the full spec.

import { CHAPTER, FEEDBACK, NARRATION, DIALOGUE, COPY, progressToDistance } from "./data.js";
import builders from "./builders.js";
import * as THREE from "three";

const SKY_URL = `${import.meta.env.BASE_URL}images/chapter1-sky.jpg`;

export default {
  // ---- identity --------------------------------------------------------
  id: CHAPTER.id,
  number: CHAPTER.number,
  title: CHAPTER.title,
  series: CHAPTER.series,

  // ---- data (plain JSON-friendly objects) ------------------------------
  data: CHAPTER,
  copy: COPY,
  feedback: FEEDBACK,
  narration: NARRATION,
  dialogue: DIALOGUE,
  progressToDistance,

  // ---- scene hooks -----------------------------------------------------
  scene: {
    model: `${import.meta.env.BASE_URL}models/chapter1.glb`,
    transform: (x, y, z) => [x, z, -y], // Blender → Three
    beforeMount(runner, scene, model) {
      // Rebuild the Blender reference's blue-to-peach sky from a lightweight
      // render of the supplied source scene. The texture is background-only,
      // so the playable GLB keeps its normal depth, shadows and collision view.
      scene.background.set(0x75a5d7);
      new THREE.TextureLoader().load(SKY_URL, (texture) => {
        if (runner.scene !== scene) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        scene.background = texture;
      });

      // Keep the horizon warm without bleaching the foreground. The old
      // near-white fog started at 30 m and flattened every material.
      scene.fog.color.set(0xf2bba9);
      scene.fog.near = 62;
      scene.fog.far = 128;
      scene.environmentIntensity = 0.24;
      runner.renderer.toneMappingExposure = 0.94;
      runner.bloom.strength = runner.reducedMotion ? 0.08 : 0.18;
      runner.bloom.radius = 0.32;
      runner.bloom.threshold = 0.78;

      // Match the source Blender rig: cool sky fill, a low warm sunset key,
      // a warm side bounce and a softer portal-facing rim.
      const hemi = scene.children.find((node) => node.isHemisphereLight);
      if (hemi) {
        hemi.color.set(0x91bff0);
        hemi.groundColor.set(0x5b351d);
        hemi.intensity = 0.58;
      }

      const directionals = scene.children.filter((node) => node.isDirectionalLight);
      const sun = directionals.find((node) => node.castShadow);
      if (sun) {
        sun.color.set(0xffa43f);
        sun.intensity = 2.15;
        sun.position.set(-11, 8.5, 6);
        sun.target.position.set(0, 0.8, -30);
        scene.add(sun.target);
        sun.shadow.bias = -0.00035;
        sun.shadow.normalBias = 0.018;
      }

      const coolFill = directionals.find((node) => node !== sun);
      if (coolFill) {
        coolFill.color.set(0xa6c8ef);
        coolFill.intensity = 0.36;
        coolFill.position.set(-7, 9, 3);
        coolFill.target.position.set(0, 1.3, -24);
        scene.add(coolFill.target);
      }

      const warmBounce = new THREE.DirectionalLight(0xff7a2f, 0.72);
      warmBounce.position.set(10, 5, 1);
      warmBounce.target.position.set(0, 1, -22);
      scene.add(warmBounce, warmBounce.target);

      const portalRim = new THREE.DirectionalLight(0xffc06a, 0.34);
      portalRim.position.set(0, 4, -58);
      portalRim.target.position.set(0, 1.4, -24);
      scene.add(portalRim, portalRim.target);

      model.traverse((node) => {
        if (!node.isMesh) return;
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach((material) => {
          if (!material) return;
          material.envMapIntensity = Math.min(material.envMapIntensity ?? 1, 0.28);
        });
      });
    },
  },

  // ---- three.js builders (injected with shared deps by the runner) ----
  builders,

  // ---- optional lifecycle hooks ---------------------------------------
  hooks: {},
};
