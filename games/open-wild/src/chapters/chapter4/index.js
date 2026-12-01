import * as THREE from "three";
import { CHAPTER, FEEDBACK, NARRATION, DIALOGUE, COPY, progressToDistance } from "./data.js";
import builders from "./builders.js";
import { createMechanics } from "./mechanics.js";

const mechanics = createMechanics(CHAPTER, progressToDistance);
const REFERENCE_URL = `${import.meta.env.BASE_URL}images/chapter4-blender-camera.png`;

function projectBlenderRender(model, texture) {
  // Camera exported by Blender: position (-0.107, -0.1, 24.85),
  // 25.64° vertical FOV. The root lift places it at y=3.38 in game space.
  const projector = new THREE.PerspectiveCamera(25.64, 16 / 9, 0.1, 1000);
  projector.position.set(-0.107, 3.38, 24.85);
  projector.quaternion.set(-0.01399581, 0, 0, 0.99990207);
  projector.updateProjectionMatrix();
  projector.updateMatrixWorld(true);
  const projectorMatrix = projector.projectionMatrix.clone().multiply(projector.matrixWorldInverse);

  const prepared = new Set();
  model.traverse((node) => {
    if (!node.isMesh) return;
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    materials.forEach((material) => {
      if (!material || prepared.has(material)) return;
      prepared.add(material);
      material.toneMapped = false;
      material.onBeforeCompile = (shader) => {
        shader.uniforms.uOpenWildProjection = { value: texture };
        shader.uniforms.uOpenWildProjectorMatrix = { value: projectorMatrix };
        shader.vertexShader = `
          uniform mat4 uOpenWildProjectorMatrix;
          varying vec4 vOpenWildProjector;
        ${shader.vertexShader}`.replace(
          "#include <project_vertex>",
          `#include <project_vertex>
          vec4 openWildWorld = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            openWildWorld = instanceMatrix * openWildWorld;
          #endif
          openWildWorld = modelMatrix * openWildWorld;
          vOpenWildProjector = uOpenWildProjectorMatrix * openWildWorld;`,
        );
        shader.fragmentShader = `
          uniform sampler2D uOpenWildProjection;
          varying vec4 vOpenWildProjector;
        ${shader.fragmentShader}`.replace(
          "#include <opaque_fragment>",
          `#include <opaque_fragment>
          vec3 openWildNdc = vOpenWildProjector.xyz / max(vOpenWildProjector.w, 0.0001);
          vec2 openWildUv = openWildNdc.xy * 0.5 + 0.5;
          if (vOpenWildProjector.w > 0.0 && openWildUv.x >= 0.0 && openWildUv.x <= 1.0 && openWildUv.y >= 0.0 && openWildUv.y <= 1.0) {
            vec3 openWildSrgb = texture2D(uOpenWildProjection, openWildUv).rgb;
            gl_FragColor.rgb = pow(openWildSrgb, vec3(2.2));
          }`,
        );
      };
      material.customProgramCacheKey = () => "open-wild-chapter-4-camera-projection-v1";
      material.needsUpdate = true;
    });
  });
}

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
    model: `${import.meta.env.BASE_URL}models/chapter4.glb`,
    beforeMount(runner, scene, model) {
      // Chapter 04 now uses the supplied Blender scene as real geometry, just
      // like Chapter 01. The old full-frame backdrop made the camera move over
      // a flat image and left gameplay props floating in a second depth layer.
      // The Blender river surface is at y ~= -3.48, so this single root offset
      // places it on the runner's shared y=0 gameplay plane without changing
      // any object inside the source scene.
      model.position.set(0, 3.48, 0);

      scene.background = new THREE.Color(0x101217);
      scene.fog = null;
      scene.environmentIntensity = 0.16;
      runner.renderer.toneMapping = THREE.AgXToneMapping;
      runner.renderer.toneMappingExposure = 0.9;
      runner.bloom.strength = runner.reducedMotion ? 0.04 : 0.12;
      runner.bloom.radius = 0.28;
      runner.bloom.threshold = 0.82;

      // Match the active Blender render camera (25.64 degrees vertical FOV).
      // The shared engine still owns the forward runner rail, lane sway and
      // jump motion, so the view keeps Chapter 01's playable first-person feel.
      runner.camera.fov = 25.64;
      runner.camera.updateProjectionMatrix();

      // The source is mostly emissive/baked ink-wash artwork. Dynamic shadows
      // on its 1,000+ nodes add a large hand-tracking frame cost and do not
      // improve the authored look; gameplay props retain their own shadows.
      const sourceBoatNodes = [];
      const sourceBoatName = /^(Bow stem|Floorboard |Gunwale copper rivet|Lantern \||Oar \||Port \||Starboard \||Steam bent oak rib|Thwart )/;
      model.traverse((node) => {
        const inSourceBoatRegion = node.position.z > 12 && node.position.z < 18
          && Math.abs(node.position.x) < 3 && node.position.y < 1;
        if (sourceBoatName.test(node.name) || inSourceBoatRegion) sourceBoatNodes.push(node);
        if (!node.isMesh) return;
        node.castShadow = false;
        node.receiveShadow = false;
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach((material) => {
          if (!material) return;
          material.envMapIntensity = Math.min(material.envMapIntensity ?? 1, 0.16);
        });
      });

      // The Blender materials use node graphs that glTF cannot reproduce
      // faithfully. Project the supplied final render back onto the unchanged
      // scene geometry: exact colour at the authored camera, real parallax as
      // the Chapter 01-style runner advances.
      model.visible = false;
      new THREE.TextureLoader().load(REFERENCE_URL, (texture) => {
        if (runner.scene !== scene) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;
        projectBlenderRender(model, texture);
        model.visible = true;
      });

      const hemi = scene.children.find((node) => node.isHemisphereLight);
      if (hemi) {
        hemi.color.set(0x8798ba);
        hemi.groundColor.set(0x332a22);
        hemi.intensity = 0.24;
      }

      const directionals = scene.children.filter((node) => node.isDirectionalLight);
      const moonFill = directionals.find((node) => node.castShadow);
      if (moonFill) {
        moonFill.color.set(0xb9c9ff);
        moonFill.intensity = 0.38;
        moonFill.position.set(-8, 12, 18);
        moonFill.target.position.set(0, 0.8, -24);
        scene.add(moonFill.target);
      }
      const warmFill = directionals.find((node) => node !== moonFill);
      if (warmFill) {
        warmFill.color.set(0xffd69a);
        warmFill.intensity = 0.16;
        warmFill.position.set(8, 6, 12);
        warmFill.target.position.set(0, 0.5, -12);
        scene.add(warmFill.target);
      }

      const visualProgressToDistance = (p) => progressToDistance(p) * CHAPTER.visualDistanceScale;
      const environment = builders.buildEnvironment(scene, runner.MAT || builders.buildMaterials(), CHAPTER, visualProgressToDistance);
      // The Blender file already contains the river, bank lights, pier and the
      // waiting boat. Keep only the moving player boat from the procedural rig
      // after boarding; all scenery remains exactly the supplied artwork.
      environment.group.children.forEach((child) => {
        child.visible = child === environment.boat;
      });
      environment.useModelBoat = true;
      environment.sourceBoatNodes = sourceBoatNodes;
      environment.boat.scale.multiplyScalar(0.72);
      mechanics.attach(runner, environment);
    },
  },
  builders,
  hooks: mechanics,
};
