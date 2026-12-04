// The kit contains the original Cycles ink washes on the displaced Blender meshes.
import * as THREE from "three";
import { glowSprite } from "./builders.js";
import { makeRiver } from "./river.js";

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function skyTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const wash = ctx.createLinearGradient(0, 0, 0, 1024);
  [[0, "#141b31"], [.30, "#253653"], [.435, "#576883"], [.493, "#bab5ad"],
    [.54, "#948f93"], [1, "#697a86"]].forEach(([stop, color]) => wash.addColorStop(stop, color));
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 2048, 1024);
  const random = seededRandom(374);
  // Fine, uneven horizontal strokes let the blue-hour sky retain the paper grain.
  for (let i = 0; i < 8700; i++) {
    ctx.fillStyle = random() < .47 ? "rgba(240,225,201,.045)" : "rgba(22,38,67,.053)";
    ctx.fillRect(random() * 2048, random() * 560, 2 + random() ** 3 * 44, .35 + random() * .85);
  }
  for (let i = 0; i < 115; i++) {
    const x = random() * 2048, y = 310 + random() * 177;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const w = 12 + random() * 140;
    ctx.bezierCurveTo(x + w * .2, y - 2, x + w * .65, y - 3.5, x + w, y - 1);
    ctx.lineTo(x + w * .35, y + .8);
    ctx.fillStyle = "rgba(237,213,183,.12)";
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function paintedMoon() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const halo = ctx.createRadialGradient(128, 128, 48, 128, 128, 127);
  halo.addColorStop(0, "rgba(255,207,128,.32)");
  halo.addColorStop(.62, "rgba(255,207,128,.06)");
  halo.addColorStop(1, "rgba(255,207,128,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);
  ctx.beginPath(); ctx.arc(128, 128, 47, 0, Math.PI * 2); ctx.clip();
  const disc = ctx.createLinearGradient(118, 82, 140, 174);
  disc.addColorStop(0, "#fff3b8");
  disc.addColorStop(1, "#eeb46c");
  ctx.fillStyle = disc;
  ctx.fillRect(77, 77, 102, 102);
  const random = seededRandom(29);
  for (let i = 0; i < 4300; i++) {
    ctx.fillStyle = "rgba(155,115,97,.075)";
    ctx.fillRect(80 + random() * 96, 80 + random() * 96, random() * 3 + .6, 1);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texture, transparent: true, fog: false, depthWrite: false, toneMapped: false,
  }));
  moon.scale.setScalar(33);
  return moon;
}

function placeBanks(model, start, travel) {
  const random = seededRandom(491);
  const templates = new Map(model.children.map((node) => [node.name, node]));
  const batches = new Map();
  const transform = new THREE.Object3D();
  function place(name, x, y, z, w, h, d, angle = 0, tint = 0xffffff) {
    const node = templates.get(name);
    const geom = node.geometry;
    if (!geom.boundingBox) geom.computeBoundingBox();
    const size = geom.boundingBox.getSize(new THREE.Vector3());
    transform.position.set(x, y, start - z);
    transform.scale.set(w / size.x, h / size.y, size.z > .001 ? d / size.z : 1);
    transform.rotation.y = angle;
    transform.updateMatrix();
    const key = name + "-" + Math.floor(z / 32);
    if (!batches.has(key)) batches.set(key, { node, poses: [] });
    batches.get(key).poses.push([transform.matrix.clone(), new THREE.Color(tint)]);
  }
  for (const side of [-1, 1]) {
    for (let station = side === -1 ? -5 : 3, i = 0; station < travel + 71; station += 12.5, i++) {
      const d = station + random() * 5;
      const bankX = side * (10 + random() * 2.4);
      place("Ridge", bankX, -1.35, d, 10.8, 2.8 + random() * 1.5, 17, random() * .4,
        i % 3 === 1 ? 0x718781 : 0x889490);
      place("Shingle", side * (6.7 + random() * 1.5), -.56, d + 2, 3.9, 1.3 + random() * .8, 5.1, random() * 1.1, 0x959e94);
      place("Pine", bankX - side * 1.2, -.66, d + 1.6, 6.4, 6 + random() * 3.0, 1, side * .12);
      if (i % 3 !== 1) {
        place("Pine", bankX + side * 1.5, -.54, d + 3.6, 5.4, 5.7, 1, -side * .15, 0xb3bdac);
      }
      if (i % 2 === 0) {
        place("Mist", side * 15, .45, d + 5.2, 18, 3.2 + random() * 2.4, 1, side * .15);
      }
      const peak = ["Pillar", "Needle", "Ridge"][(i + (side > 0 ? 1 : 0)) % 3];
      place(peak, side * (16 + random() * 5.8), -.65, d + 2,
        9 + random() * 6, 7 + random() * 10, 10 + random() * 6, random() * 1.4,
        i % 2 ? 0x9bafd0 : 0xb4c3de);
      if (i % 2 === 0) place("FarPeak", side * (28 + random() * 7), -1, d + 10,
        20, 13 + random() * 11, 19, random() * 1.8, 0xb5c5de);
    }
  }
  for (const [side, d, width] of [[1, 24, 6.4], [-1, travel * .50 + 12, 5.7], [1, travel + 14, 6.8]]) {
    place("Shingle", side * 10, -.65, d, 9, 2.2, 8, .4, 0xc8c7ac);
    place("Pavilion", side * 10, .89, d, width, width * .66, width, side * .24);
  }
  // The suspended scrolls frame the pass, with the final ridgeline beyond the finish.
  for (const [side, d, y, h] of [[-1, 26, 6, 16], [1, travel * .52 + 26, 7, 22], [-1, travel + 40, 11, 24]]) {
    place("Scroll", side * 15, y - 1, d, 6.2, h, 4.8, -side * .29, 0xece1ca);
  }
  const ridgeline = Math.max(118, travel + 54);
  [-24, -12, 0, 13, 28].forEach((x, i) => {
    const width = 16 + random() * 12;
    const height = (x === 0 || x === 13 ? 7 : 12) + random() * 6;
    place(i % 2 ? "Needle" : "Pillar", x, -1, ridgeline + Math.abs(x) * .5,
      width, height, 22, random() * 2, 0xb6c8dc);
  });
  model.clear();
  for (const { node, poses } of batches.values()) {
    if (node.name === "Mist" && node.material.map) {
      node.material.alphaMap = node.material.map;
      node.material.map = null;
      node.material.color.set(0xd3dced);
      node.material.transparent = true;
      node.material.depthWrite = false;
      node.material.opacity = .38;
      node.material.side = THREE.DoubleSide;
    }
    const mesh = new THREE.InstancedMesh(node.geometry, node.material, poses.length);
    mesh.name = node.name + " on bank";
    poses.forEach(([matrix, color], i) => { mesh.setMatrixAt(i, matrix); mesh.setColorAt(i, color); });
    mesh.computeBoundingSphere();
    model.add(mesh);
  }
  return templates.get("Skiff");
}

export function mountLandscape(runner, scene, model, environment, chapter) {
  const travel = chapter.length * (chapter.visualDistanceScale ?? 1);
  scene.background = skyTexture();
  scene.fog = new THREE.FogExp2(0x8b99ae, .0135);
  scene.environmentIntensity = .37;
  runner.camera.fov = chapter.cameraFov ?? 48;
  runner.camera.updateProjectionMatrix();
  const skiff = placeBanks(model, chapter.startZ, travel);
  // The two runner versions rotate the carrier differently. Its authored bow faces -Z.
  const size = new THREE.Box3().setFromObject(skiff).getSize(new THREE.Vector3());
  skiff.scale.setScalar(Math.min(4.1 / size.z, 1.85 / size.x));
  skiff.rotation.y = chapter.visualDistanceScale ? 0 : Math.PI;
  // Use the existing carrier and wake so lane changes, boarding and resets share a transform.
  environment.boat.add(skiff);
  environment.useModelBoat = true;
  environment.fallbackHull.visible = false;
  environment.boatStartPosition = environment.boat.position.clone();
  environment.sourceBoatNodes = [skiff];
  // The baked brass frame surrounds amber glass. A soft halo follows that exact mount.
  const lamp = glowSprite(0xffac52, .59, .34);
  lamp.position.set(-.42, .64, -.30);
  const lampMount = new THREE.Group();
  lampMount.rotation.y = skiff.rotation.y;
  lampMount.add(lamp);
  environment.boat.add(lampMount);
  const moon = paintedMoon();
  scene.add(moon);
  // Reflect only authored banks, the skiff, moon and shore lights. HUD warning
  // sprites and collectible markers read cleanly once, above the surface.
  model.traverse((node) => {
    if (node.isMesh && !node.name.startsWith("Mist")) node.layers.enable(1);
  });
  environment.group.traverse((node) => { node.layers.enable(1); });
  scene.children.forEach((node) => { if (node.isLight) node.layers.enable(1); });
  moon.layers.enable(1);
  const river = makeRiver(runner, chapter, travel);
  scene.add(river.water);
  return {
    update(dt) {
      // Frame the skiff from the chapter's authored trailing distance while
      // leaving its hull, pickups and obstacle coordinates in simulation space.
      runner.camera.position.z = chapter.startZ - runner.game.distance * chapter.visualDistanceScale + chapter.cameraTrailZ;
      moon.position.set(runner.camera.position.x + 12, 17, runner.camera.position.z - 115);
      river.update(dt, environment.boat, environment.wake);
    },
    dispose() {
      // Instance matrices and colors are owned by InstancedMesh, separately
      // from the shared geometries/materials the chapter switch already frees.
      model.traverse((node) => { if (node.isInstancedMesh) node.dispose(); });
      environment.group.traverse((node) => { if (node.isInstancedMesh) node.dispose(); });
      river.dispose();
    },
  };
}
