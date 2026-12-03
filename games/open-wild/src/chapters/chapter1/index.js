// Chapter 01 module — assembled from data and builders.
// Each chapter module must export the interface below so the engine can drive
// it generically. See ../ARCHITECTURE.md for the full spec.

import { CHAPTER, FEEDBACK, NARRATION, DIALOGUE, COPY, progressToDistance } from "./data.js";
import builders from "./builders.js";
import * as THREE from "three";

const SKY_URL = `${import.meta.env.BASE_URL}images/chapter1-sky.jpg`;

function seatTopBook(model) {
  const materials = new Set([
    "Book notes | sunlit yellow paper", "Fine paper strata",
    "Left books | honey cream pages", "Left books | warm golden cloth", "Oxblood leather edging",
  ]);
  model.traverse((mesh) => {
    const name = mesh.material?.name;
    if (!mesh.isMesh || !materials.has(name)) return;
    const original = mesh.geometry;
    mesh.geometry = original.clone();
    const vertices = mesh.geometry.attributes.position;
    const indices = original.index;
    const parent = Array.from({ length: vertices.count }, (_, i) => i);
    const welded = new Map();
    const root = (i) => {
      while (parent[i] !== i) {
        parent[i] = parent[parent[i]];
        i = parent[i];
      }
      return i;
    };
    const join = (a, b) => { parent[root(a)] = root(b); };
    for (let i = 0; i < vertices.count; i++) {
      const key = [vertices.getX(i), vertices.getY(i), vertices.getZ(i)]
        .map((value) => Math.round(value * 10000)).join(",");
      if (welded.has(key)) join(i, welded.get(key));
      else welded.set(key, i);
    }
    for (let i = 0; i < (indices?.count ?? vertices.count); i += 3) {
      const a = indices ? indices.getX(i) : i;
      join(a, indices ? indices.getX(i + 1) : i + 1);
      join(a, indices ? indices.getX(i + 2) : i + 2);
    }
    const groups = new Map();
    for (let i = 0; i < vertices.count; i++) {
      const id = root(i);
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(i);
    }
    for (const part of groups.values()) {
      const maximum = Math.max(...part.map((i) => vertices.getY(i)));
      const minimum = Math.min(...part.map((i) => vertices.getY(i)));
      // The covers are separate baked components; the lower cover sits at y=3.97.
      const lowerCover = minimum > 3.93 && maximum < 4.13 && maximum - minimum < 0.13 &&
        (name === "Oxblood leather edging" || name === "Left books | warm golden cloth");
      const upperLeafEdge = name === "Fine paper strata" && part.every((i) => {
        const x = vertices.getX(i) + 8.88, y = -vertices.getZ(i) - 8.16;
        return Math.abs(-Math.sin(-0.64) * x + Math.cos(-0.64) * y + 2.13) < 0.022;
      });
      if (maximum < 4.45 && !lowerCover && !upperLeafEdge) continue;
      for (const i of part) vertices.setY(i, vertices.getY(i) + 0.354);
    }
    vertices.needsUpdate = true;
    mesh.geometry.computeBoundingSphere();
  });
}

function clearGateWorksheet(model) {
  model.traverse((mesh) => {
    if (!mesh.isMesh || !["Warm cream", "Warm black ink"].includes(mesh.material?.name)) return;
    const position = mesh.geometry.attributes.position;
    const sheet = [];
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
      // Both the paper and its printed lines are baked into shared material meshes.
      if (x > -5.75 && x < -2.85 && y > 6.35 && y < 8.85 && z > -18.4 && z < -15.5) {
        sheet.push(i);
      }
    }
    if (!sheet.length) return;
    mesh.geometry = mesh.geometry.clone();
    const shifted = mesh.geometry.attributes.position;
    for (const i of sheet) {
      shifted.setXYZ(i, shifted.getX(i) + 1.26, shifted.getY(i) + 0.42, shifted.getZ(i) - 1.28);
    }
    shifted.needsUpdate = true;
    mesh.geometry.computeBoundingSphere();
  });
}

function addRoadsideClouds(scene) {
  const geometry = new THREE.SphereGeometry(1, 20, 14);
  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
    const swell = 1 + 0.066 * Math.sin(x * 8 + y * 4) * Math.cos(z * 7 - y * 3);
    positions.setXYZ(i, x * swell, y * swell, z * swell);
  }
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.93,
    emissive: 0xffc7b4,
    emissiveIntensity: 0.085,
  });
  const clouds = new THREE.InstancedMesh(geometry, material, 272);
  clouds.name = "Chapter 01 roadside cumulus";
  // Decorative scenery belongs to the render scene, outside the gameplay builders.
  const lobe = new THREE.Object3D();
  const colors = [0xdbc5df, 0xf5cbbb, 0xffe7ca].map((color) => new THREE.Color(color));
  let index = 0;
  for (const side of [-1, 1]) {
    for (let group = 0; group < 16; group++) {
      const radius = 1.00 + 0.23 * Math.sin(group * 2.43 + side);
      const x = side * (6.02 + 1.5 * (0.5 + 0.5 * Math.sin(group * 1.81 + side)));
      const z = -6.5 - group * 3.8 + Math.sin(group * 2.8 + side) * 1.05;
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI * 2 / 7 + group;
        const crest = i >= 5;
        const offset = i === 0 ? 0 : radius * (crest ? 0.53 : 0.87);
        const size = i === 0 ? radius : radius * (0.49 + (i % 3) * 0.13);
        const edge = Math.max(4.58 + size * 1.55, Math.abs(x + Math.cos(angle) * offset));
        lobe.position.set(side * edge, 0.35 + (i % 3) * 0.15 + (crest ? radius * 0.49 : 0), z + Math.sin(angle) * offset);
        lobe.scale.set(size * 1.47, size * 0.94, size * 1.19);
        lobe.rotation.y = angle;
        lobe.updateMatrix();
        clouds.setMatrixAt(index, lobe.matrix);
        clouds.setColorAt(index++, colors[i % colors.length]);
      }
    }
  }
  for (const [x, y, z] of [[14.7, 3.77, -14.25], [15.84, 3.92, -15.25]]) {
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI * 2 / 7;
      const offset = i ? 0.56 : 0;
      const size = i ? 0.41 + (i % 3) * 0.09 : 0.89;
      lobe.position.set(x + Math.cos(angle) * offset, y + (i % 3) * 0.16, z + Math.sin(angle) * offset);
      lobe.scale.set(size * 1.34, size * 0.78, size);
      lobe.rotation.y = angle;
      lobe.updateMatrix();
      clouds.setMatrixAt(index, lobe.matrix);
      clouds.setColorAt(index++, colors[i % colors.length]);
    }
  }
  clouds.receiveShadow = true;
  scene.add(clouds);
}

function lightGrassEdges(material) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vGrassHeight;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        vGrassHeight = (modelMatrix * vec4(transformed, 1.0)).y;`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vGrassHeight;")
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        float grassRim = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.2);
        float grassTip = smoothstep(0.065, 0.34, vGrassHeight);
        totalEmissiveRadiance += vec3(0.16, 0.16, 0.025) * grassRim * grassTip;`);
  };
}

// Filled cells from the Blender answer sheet, in row order from the near end.
const FILLED_ROWS = [
  0x188,0x485,0x188,0xa2,0x508,0x448,0x191,0x701,0x283,0x758,0x600,0x5,0x210,
  0x180,0x4c,0x49,0x415,0x450,0x16e,0x283,0x41,0x1f8,0x414,0x418,0x731,0x462,
  0x111,0x90,0x2,0x37b,0x4b,0x21,0x22a,0x6ad,0xea,0x50,0x59a,0x4c4,0x5c0,
  0xf8,0x409,0x380,0x18c,0x320,0x34b,0xcf,0x405,0xa5,0x20c,0x504,0x36,0x3,
  0x105,0x449,0x746,0x0,0x62,0x132,0x216,0x4b8,0x86,0x544,0x609,0x24e,0x321,
];

function answerSheetPrint() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 4096;
  const ink = canvas.getContext("2d");
  ink.fillStyle = "#fff";
  ink.fillRect(0, 0, canvas.width, canvas.height);
  ink.setTransform(canvas.width / 8.9, 0, 0, -canvas.height / 70, canvas.width / 2, canvas.height * 66 / 70);
  ink.fillStyle = "#435c60";
  ink.strokeStyle = "#587377";
  ink.lineWidth = 0.015;
  for (const side of [-1, 1]) {
    ink.fillRect(side * 4.06 - 0.0125, -3.9, 0.025, 69.8);
    for (let i = 0; i < 126; i++) ink.fillRect(side * 4.23 - 0.095, -3.865 + i * 0.55, 0.19, 0.33);
  }
  FILLED_ROWS.forEach((row, i) => {
    const y = -1.23 + i * 0.99;
    for (let k = 0; k < 11; k++) {
      const x = -2.92 + k * 0.62;
      if (row & (1 << k)) ink.fillRect(x - 0.19, y - 0.12, 0.38, 0.24);
      else ink.strokeRect(x - 0.181, y - 0.113, 0.362, 0.226);
    }
    if (i < 42) {
      ink.save();
      ink.translate(-3.47, y);
      ink.scale(1, -1);
      ink.font = "italic 600 0.33px Arial, sans-serif";
      ink.textAlign = "center";
      ink.textBaseline = "middle";
      ink.fillText(String(42 - i), 0, 0);
      ink.restore();
    }
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function addRoadSunlight(material, print) {
  material.addEventListener("dispose", () => print.dispose());
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uAvenuePrint = { value: print };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vAvenuePosition;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        vAvenuePosition = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vAvenuePosition;\nuniform sampler2D uAvenuePrint;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec2 printUV = vec2((vAvenuePosition.x + 4.45) / 8.9, (4.0 - vAvenuePosition.z) / 70.0);
        diffuseColor.rgb *= texture2D(uAvenuePrint, printUV).rgb;`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        float distanceToDawn = abs(vAvenuePosition.z + 62.0);
        float spill = 1.0 - smoothstep(4.0, 64.0, distanceToDawn);
        float center = 1.2 - distanceToDawn * 0.045;
        float width = 2.1 + distanceToDawn * 0.02;
        float beam = 1.0 - smoothstep(0.0, width, abs(vAvenuePosition.x - center));
        float nearRight = exp(-pow((vAvenuePosition.x - 3.62) / 0.76, 2.0));
        nearRight *= 1.0 - smoothstep(5.0, 34.0, abs(vAvenuePosition.z + 13.0));
        totalEmissiveRadiance += vec3(0.23, 0.115, 0.072) * spill * (0.24 + 0.76 * beam);
        totalEmissiveRadiance += vec3(0.29, 0.17, 0.11) * nearRight;`);
  };
}

function suppressOldRoadPrint(material) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vOldInkPosition;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        vOldInkPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vOldInkPosition;")
      .replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>
        if (abs(vOldInkPosition.x) < 4.45 && vOldInkPosition.y > 0.053 &&
          vOldInkPosition.y < 0.080 && vOldInkPosition.z > -66.0 && vOldInkPosition.z < 4.0) discard;`);
  };
}

function warmPenHighlights(material, isMetal) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uPenMetal = { value: isMetal ? 1 : 0 };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vPenPosition;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        vPenPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vPenPosition;\nuniform float uPenMetal;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        float pen = step(4.1, vPenPosition.x) * step(-8.0, vPenPosition.z);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(1.17, 1.06, 0.73), pen * uPenMetal);`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        vec3 warmDirection = normalize(mat3(viewMatrix) * vec3(-0.53, 0.39, 0.75));
        float warmGlint = pow(max(0.0, dot(normal, warmDirection)), 8.0);
        totalEmissiveRadiance += vec3(0.14, 0.078, 0.019) * warmGlint * pen;`);
  };
}

function finishPocketWatch(model, scene) {
  const center = new THREE.Vector3(-5.92, 2.60, -2.75);
  const rotation = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.055, 0.075, 0.75, "ZYX"));
  const toScene = (x, y, z) => {
    const v = new THREE.Vector3(x, y, z).applyMatrix4(rotation);
    return new THREE.Vector3(v.x, v.z, -v.y);
  };
  const across = toScene(1, 0, 0);
  const up = toScene(0, 0, 1);
  const outward = toScene(0, -1, 0);
  const widthScale = 0.91;
  const position = new THREE.Vector3();
  model.traverse((mesh) => {
    if (!mesh.isMesh || !/Blued gunmetal case|Blush enamel dial|Charcoal dial lettering|Brushed steel|Polished brass/.test(mesh.material?.name ?? "")) return;
    mesh.geometry = mesh.geometry.clone();
    const vertices = mesh.geometry.attributes.position;
    for (let i = 0; i < vertices.count; i++) {
      position.fromBufferAttribute(vertices, i);
      // The exported steel and brass batches also contain the right-side pen.
      if (position.x > -4 || position.z < -4.3) continue;
      const offset = position.sub(center).dot(across);
      position.add(center).addScaledVector(across, offset * (widthScale - 1));
      vertices.setXYZ(i, position.x, position.y, position.z);
    }
    vertices.needsUpdate = true;
    mesh.geometry.computeBoundingSphere();
  });

  // The original Blender dial numerals were text curves, omitted by the GLB export.
  const dial = document.createElement("canvas");
  dial.width = dial.height = 1024;
  const paint = dial.getContext("2d");
  paint.fillStyle = "#533527";
  paint.font = "64px Arial, sans-serif";
  paint.textAlign = "center";
  paint.textBaseline = "middle";
  for (let number = 1; number <= 12; number++) {
    const angle = number * Math.PI / 6;
    paint.fillText(number === 10 ? "20" : String(number),
      512 + Math.sin(angle) * 411, 512 - Math.cos(angle) * 411);
  }
  const texture = new THREE.CanvasTexture(dial);
  texture.colorSpace = THREE.SRGBColorSpace;
  const marks = new THREE.Mesh(
    new THREE.PlaneGeometry(3.33 * widthScale, 3.33),
    new THREE.MeshStandardMaterial({ map: texture, alphaTest: 0.16, roughness: 0.8 }),
  );
  marks.name = "Chapter 01 watch dial numerals";
  marks.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(across, up, outward));
  marks.position.copy(center).addScaledVector(outward, 0.319);
  scene.add(marks);
}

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
      new THREE.ImageLoader().load(SKY_URL, (image) => {
        if (runner.scene !== scene) {
          return;
        }
        const sky = document.createElement("canvas");
        sky.width = image.width;
        sky.height = image.height;
        const paint = sky.getContext("2d");
        paint.drawImage(image, 0, 0);
        const pixels = paint.getImageData(0, 0, sky.width, sky.height);
        for (let i = 0; i < pixels.data.length; i += 4) {
          const red = pixels.data[i], green = pixels.data[i + 1], blue = pixels.data[i + 2];
          const blueSky = Math.max(0, Math.min(1, (blue - Math.max(red, green) - 5) / 43));
          pixels.data[i] = red * (1 - blueSky * 0.28);
          pixels.data[i + 1] = green * (1 - blueSky * 0.10);
          pixels.data[i + 2] = blue + blueSky * 6;
        }
        paint.putImageData(pixels, 0, 0);
        const haze = paint.createLinearGradient(0, 0.27 * sky.height, 0, 0.59 * sky.height);
        haze.addColorStop(0, "rgba(239, 151, 183, 0)");
        haze.addColorStop(0.32, "rgba(150, 116, 192, 0.37)");
        haze.addColorStop(0.54, "rgba(186, 130, 188, 0.40)");
        haze.addColorStop(0.78, "rgba(255, 170, 147, 0.38)");
        haze.addColorStop(1, "rgba(255, 195, 151, 0.45)");
        paint.fillStyle = haze;
        paint.fillRect(0, 0, sky.width, sky.height);
        const dawn = paint.createRadialGradient(
          sky.width * 0.505, sky.height * 0.50, 0,
          sky.width * 0.505, sky.height * 0.50, sky.width * 0.23,
        );
        dawn.addColorStop(0, "rgba(255, 198, 135, 0.87)");
        dawn.addColorStop(0.30, "rgba(255, 174, 123, 0.52)");
        dawn.addColorStop(1, "rgba(255, 166, 120, 0)");
        paint.fillStyle = dawn;
        paint.fillRect(0, 0, sky.width, sky.height);
        const texture = new THREE.CanvasTexture(sky);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        scene.background = texture;
      });

      // Keep the horizon warm without bleaching the foreground. The old
      // near-white fog started at 30 m and flattened every material.
      scene.fog.color.set(0xffc6a2);
      scene.fog.near = 25;
      scene.fog.far = 95;
      scene.environmentIntensity = 0.34;
      runner.renderer.toneMappingExposure = 0.98;
      runner.bloom.strength = runner.reducedMotion ? 0.13 : 0.30;
      runner.bloom.radius = 0.46;
      runner.bloom.threshold = 0.92;

      // Match the source Blender rig: cool sky fill, a low warm sunset key,
      // a warm side bounce and a softer portal-facing rim.
      const hemi = scene.children.find((node) => node.isHemisphereLight);
      if (hemi) {
        hemi.color.set(0xffe5d1);
        hemi.groundColor.set(0xe1b394);
        hemi.intensity = 0.82;
      }
      scene.add(new THREE.AmbientLight(0xffd0ae, 0.27));

      const directionals = scene.children.filter((node) => node.isDirectionalLight);
      const sun = directionals.find((node) => node.castShadow);
      if (sun) {
        sun.color.set(0xffb85e);
        sun.intensity = 2.39;
        sun.position.set(-16, 11, -3);
        sun.target.position.set(0, 0.8, -30);
        scene.add(sun.target);
        sun.shadow.bias = -0.00035;
        sun.shadow.normalBias = 0.018;
        sun.shadow.intensity = 0.84;
        sun.shadow.radius = 2.75;
      }

      const coolFill = directionals.find((node) => node !== sun);
      if (coolFill) {
        coolFill.color.set(0xffd2b5);
        coolFill.intensity = 0.34;
        coolFill.position.set(-7, 9, 3);
        coolFill.target.position.set(0, 1.3, -24);
        scene.add(coolFill.target);
      }

      const warmBounce = new THREE.DirectionalLight(0xffc693, 0.46);
      warmBounce.position.set(10, 5, 1);
      warmBounce.target.position.set(0, 1, -22);
      scene.add(warmBounce, warmBounce.target);

      const portalRim = new THREE.DirectionalLight(0xffc689, 0.83);
      portalRim.position.set(0, 4, -58);
      portalRim.target.position.set(0, 1.4, -24);
      scene.add(portalRim, portalRim.target);
      const sunlightSpill = new THREE.PointLight(0xffb274, 1150, 61);
      sunlightSpill.position.set(0, 8.5, -51);
      scene.add(sunlightSpill);
      const foregroundSun = new THREE.SpotLight(0xffbe8f, 255, 43, 0.53, 0.72);
      foregroundSun.position.set(3.2, 6.4, 6.0);
      foregroundSun.target.position.set(8.0, 3.0, -9.0);
      scene.add(foregroundSun, foregroundSun.target);
      const watchSun = new THREE.SpotLight(0xffc57b, 175, 22, 0.39, 0.79);
      watchSun.position.set(-1.9, 6.2, 3.6);
      watchSun.target.position.set(-5.8, 2.5, -2.6);
      scene.add(watchSun, watchSun.target);
      addRoadsideClouds(scene);
      finishPocketWatch(model, scene);
      clearGateWorksheet(model);
      seatTopBook(model);

      const tuned = new Set();
      model.traverse((node) => {
        if (!node.isMesh) return;
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach((material) => {
          if (!material?.isMeshStandardMaterial || tuned.has(material)) return;
          tuned.add(material);
          material.envMapIntensity = 0.68;
          switch (material.name) {
            case "Peach sandstone":
              material.color.setRGB(0.83, 0.46, 0.115);
              material.roughness = 0.50;
              material.envMapIntensity = 0.58;
              break;
            case "Answer sheet | blush lavender paper":
              material.color.setRGB(0.965, 0.49, 0.465);
              material.roughness = 0.96;
              addRoadSunlight(material, answerSheetPrint());
              break;
            case "Warm black ink":
              material.color.setRGB(0.104, 0.060, 0.060);
              suppressOldRoadPrint(material);
              break;
            case "Meadow 0":
              material.color.lerp(new THREE.Color(0.18, 0.34, 0.055), 0.30);
              break;
            case "Meadow 1":
            case "Meadow 2":
            case "Meadow 3":
            case "Soft grass | 1":
            case "Soft grass | 2":
            case "Soft grass | 3":
              material.color.lerp(new THREE.Color(0.22, 0.45, 0.072), 0.52);
              lightGrassEdges(material);
              break;
            case "Book notes | sunlit yellow paper":
              material.color.setRGB(0.77, 0.46, 0.075);
              break;
            case "Left books | warm golden cloth":
              material.color.setRGB(0.46, 0.212, 0.049);
              break;
            case "Left books | honey cream pages":
              material.color.setRGB(0.74, 0.48, 0.20);
              break;
            case "Near right worksheet | warm yellow":
              material.color.setRGB(0.87, 0.59, 0.27);
              break;
            case "Graphite lacquer":
              material.roughness = 0.20;
              material.envMapIntensity = 0.73;
              warmPenHighlights(material, false);
              break;
            case "Polished brass":
            case "Brushed steel":
              material.envMapIntensity = 1.14;
              warmPenHighlights(material, true);
              break;
            case "Sunlit portal":
              material.emissive.set(0xffb64e);
              material.emissiveIntensity = 2.7;
              break;
          }
        });
      });
    },
  },

  // ---- three.js builders (injected with shared deps by the runner) ----
  builders,

  // ---- optional lifecycle hooks ---------------------------------------
  hooks: {},
};
