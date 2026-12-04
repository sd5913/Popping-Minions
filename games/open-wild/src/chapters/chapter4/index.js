import * as THREE from "three";
import { CHAPTER, FEEDBACK, NARRATION, DIALOGUE, COPY, progressToDistance } from "./data.js";
import builders from "./builders.js";
import { createMechanics } from "./mechanics.js";

const mechanics = createMechanics(CHAPTER, progressToDistance);
const REFERENCE_URL = `${import.meta.env.BASE_URL}images/chapter4-blender-camera.png`;

function projectBlenderRender(model, texture, chapter, sourceBoatNodes) {
  // Camera exported by Blender: position (-0.107, -0.1, 24.85),
  // 25.64° vertical FOV. The root lift places it at y=3.38 in game space.
  const projector = new THREE.PerspectiveCamera(25.64, 16 / 9, 0.1, 1000);
  projector.position.set(-0.107, 3.38, 24.85);
  projector.quaternion.set(-0.01399581, 0, 0, 0.99990207);
  projector.updateProjectionMatrix();
  projector.updateMatrixWorld(true);
  const projectorMatrix = projector.projectionMatrix.clone().multiply(projector.matrixWorldInverse);
  const channelEnd = chapter.startZ - chapter.length * chapter.visualDistanceScale - 8;
  const channelStart = chapter.startZ + chapter.cameraTrailZ + 1;
  const boatNodes = new Set(sourceBoatNodes);
  const prepared = new Set();
  const meshes = [];
  model.traverse((node) => { if (node.isMesh) meshes.push(node); });
  sourceBoatNodes.forEach((node) => { if (node.isMesh && !meshes.includes(node)) meshes.push(node); });
  meshes.forEach((node) => {
    if (!node.isMesh) return;
    const isBoat = boatNodes.has(node);
    if (isBoat) {
      node.material = Array.isArray(node.material)
        ? node.material.map((material) => material?.clone())
        : node.material?.clone();
    }
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    materials.forEach((material) => {
      if (!material) return;
      if (prepared.has(material)) return;
      prepared.add(material);
      material.toneMapped = false;
      material.onBeforeCompile = (shader) => {
        shader.uniforms.uOpenWildProjection = { value: texture };
        shader.uniforms.uOpenWildProjectorMatrix = { value: projectorMatrix };
        shader.uniforms.uOpenWildChannel = { value: new THREE.Vector3(3.54, channelEnd, channelStart) };
        shader.uniforms.uOpenWildBoat = { value: isBoat ? 1 : 0 };
        shader.vertexShader = `
          ${isBoat ? "attribute vec3 riverBoatReference;" : ""}
          uniform mat4 uOpenWildProjectorMatrix;
          varying vec4 vOpenWildProjector;
          varying vec3 vOpenWildWorld;
        ${shader.vertexShader}`.replace(
          "#include <project_vertex>",
          `#include <project_vertex>
          vec4 openWildWorld = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            openWildWorld = instanceMatrix * openWildWorld;
          #endif
          openWildWorld = modelMatrix * openWildWorld;
          vOpenWildWorld = ${isBoat ? "riverBoatReference" : "openWildWorld.xyz"};
          vOpenWildProjector = uOpenWildProjectorMatrix * vec4(vOpenWildWorld, 1.0);`,
        );
        shader.fragmentShader = `
          uniform sampler2D uOpenWildProjection;
          uniform vec3 uOpenWildChannel;
          uniform float uOpenWildBoat;
          varying vec4 vOpenWildProjector;
          varying vec3 vOpenWildWorld;
        ${shader.fragmentShader}`.replace(
          "#include <opaque_fragment>",
          `#include <opaque_fragment>
          float clearWidth = mix(4.62, uOpenWildChannel.x, smoothstep(0.06, 0.52, vOpenWildWorld.y));
          if (uOpenWildBoat < 0.5 && vOpenWildWorld.y > 0.036 && abs(vOpenWildWorld.x) < clearWidth
              && vOpenWildWorld.z > uOpenWildChannel.y && vOpenWildWorld.z < uOpenWildChannel.z) discard;
          float shade = clamp(dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
          if (uOpenWildBoat < 0.5) {
            gl_FragColor.rgb = mix(vec3(0.009, 0.015, 0.022), vec3(0.104, 0.142, 0.169), shade);
          }
          vec3 openWildNdc = vOpenWildProjector.xyz / max(vOpenWildProjector.w, 0.0001);
          vec2 openWildUv = openWildNdc.xy * 0.5 + 0.5;
          vec2 openWildMargin = min(openWildUv, 1.0 - openWildUv);
          if (vOpenWildProjector.w > 0.0 && abs(openWildNdc.z) <= 1.0
              && min(openWildMargin.x, openWildMargin.y) >= 0.0) {
            float edge = smoothstep(0.0, 0.065, min(openWildMargin.x, openWildMargin.y));
            vec3 openWildSrgb = texture2D(uOpenWildProjection, openWildUv).rgb;
            gl_FragColor.rgb = mix(gl_FragColor.rgb, pow(openWildSrgb, vec3(2.2)), edge);
          }`,
        );
      };
      material.customProgramCacheKey = () => `open-wild-chapter-4-camera-projection-v3-${isBoat ? "boat" : "scenery"}`;
      material.needsUpdate = true;
    });
  });
}

function prepareSourceBoatGeometry(model, sourceBoatNodes) {
  const referencePosition = new THREE.Vector3();
  model.updateWorldMatrix(true, true);
  sourceBoatNodes.forEach((node) => {
    if (!node.isMesh || !node.geometry?.getAttribute("position")) return;
    const positions = node.geometry.getAttribute("position");
    const reference = new Float32Array(positions.count * 3);
    for (let index = 0; index < positions.count; index += 1) {
      referencePosition.fromBufferAttribute(positions, index).applyMatrix4(node.matrixWorld);
      referencePosition.toArray(reference, index * 3);
    }
    node.geometry = node.geometry.clone();
    node.geometry.setAttribute("riverBoatReference", new THREE.BufferAttribute(reference, 3));
  });
}

function mountSourceBoat(model, environment, sourceBoatNodes, chapter) {
  const bounds = new THREE.Box3();
  model.updateWorldMatrix(true, true);
  for (const node of sourceBoatNodes) {
    const name = node.userData.name ?? node.name;
    if (!/^(Lantern|Oar)/.test(name)) bounds.expandByObject(node);
  }
  if (bounds.isEmpty()) return;

  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  if (size.x <= 0 || size.z <= 0) return;

  environment.boat.position.copy(center);
  environment.boat.updateMatrixWorld(true);
  for (const node of sourceBoatNodes) environment.boat.attach(node);
  environment.boat.scale.setScalar(Math.min(3.65 / size.z, 1.5 / size.x));
  environment.fallbackHull.visible = false;
  environment.boatStartPosition = environment.boat.position.clone();
  environment.useModelBoat = true;
  environment.sourceBoatNodes = sourceBoatNodes;
  environment.boat.position.y += Math.max(0, chapter.groundY + 0.047 - bounds.min.y);
  environment.boatStartPosition.copy(environment.boat.position);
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

      // Use the Chapter 04 gameplay camera values from the supplied V6 runtime.
      runner.camera.fov = CHAPTER.cameraFov;
      runner.camera.updateProjectionMatrix();

      // The source is mostly emissive/baked ink-wash artwork. Dynamic shadows
      // on its 1,000+ nodes add a large hand-tracking frame cost and do not
      // improve the authored look; gameplay props retain their own shadows.
      const sourceBoatNodes = [];
      const sourceBoatName = /^(Bow stem|Floorboard |Gunwale copper rivet|Lantern \||Oar \||Port \||Starboard \||Steam bent oak rib|Thwart )/;
      model.traverse((node) => {
        if (sourceBoatName.test(node.userData.name ?? node.name)) sourceBoatNodes.push(node);
        if (!node.isMesh) return;
        node.castShadow = false;
        node.receiveShadow = false;
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach((material) => {
          if (!material) return;
          material.envMapIntensity = Math.min(material.envMapIntensity ?? 1, 0.16);
        });
        prepareSourceBoatGeometry(model, sourceBoatNodes);
      });

      // The Blender materials use node graphs that glTF cannot reproduce
      // faithfully. Project the supplied final render back onto the unchanged
      // scene geometry: exact colour at the authored camera, real parallax as
      // the Chapter 01-style runner advances.
      model.visible = true;
      new THREE.TextureLoader().load(REFERENCE_URL, (texture) => {
        if (runner.scene !== scene) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;
        projectBlenderRender(model, texture, CHAPTER, sourceBoatNodes);
        model.visible = true;
      }, undefined, (error) => {
        console.error("[Chapter 04] Reference image failed to load; using GLB materials.", error);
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
      mountSourceBoat(model, environment, sourceBoatNodes, CHAPTER);
      // The Blender file already contains the river, bank lights, pier and the
      // waiting boat. Keep only the moving player boat from the procedural rig
      // after boarding; all scenery remains exactly the supplied artwork.
      const visibleEnvironment = new Set([
        environment.water,
        environment.boat,
        environment.watchLight,
        environment.coolLight,
        environment.pier,
        ...environment.streaks,
        ...environment.bankPosts,
      ]);
      environment.group.children.forEach((child) => {
        child.visible = visibleEnvironment.has(child);
      });
      mechanics.attach(runner, environment);
    },
  },
  builders,
  hooks: mechanics,
};
