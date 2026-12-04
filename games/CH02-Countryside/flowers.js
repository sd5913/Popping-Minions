import * as THREE from 'three';

// Independent, deterministic roadside clumps. Keep all three travel lanes clear.
export function createWildflowers() {
  const group = new THREE.Group();
  group.name = 'CH02 roadside ivory wildflowers';
  const flowerCount = 144;
  const petals = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 7, 4),
    new THREE.MeshStandardMaterial({ color: 0xf4e9c9, roughness: 1 }), flowerCount * 5);
  const centers = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 7, 4),
    new THREE.MeshStandardMaterial({ color: 0xb9943d, roughness: 1 }), flowerCount);
  const stems = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(.009, .012, 1, 4),
    new THREE.MeshStandardMaterial({ color: 0x6d7948, roughness: 1 }), flowerCount);
  const dummy = new THREE.Object3D();
  function place(mesh, index, x, y, z, sx, sy, sz, tilt = 0) {
    dummy.position.set(x,y,z); dummy.scale.set(sx,sy,sz);
    dummy.rotation.set(0,0,tilt); dummy.updateMatrix();
    mesh.setMatrixAt(index,dummy.matrix);
  }
  // Seeded scatter: stable across reloads, without mirrored pairs or fixed spacing.
  let seed = 240204;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  let remaining = 0, anchorX = 0, anchorZ = 0, spread = 0;
  for (let i = 0; i < flowerCount; i++) {
    if (remaining === 0) {
      remaining = 2 + Math.floor(random() * 10);
      const side = random() < .5 ? -1 : 1;
      anchorX = side * (3.7 + random() * 1.05);
      anchorZ = -3.2 - random() * 96;
      spread = .2 + random() * .65;
    }
    remaining--;
    const angle = random() * Math.PI * 2;
    const radius = Math.sqrt(random()) * spread;
    // Clamp only the road-side edge, leaving the usable lanes completely clear.
    const rawX = anchorX + Math.cos(angle) * radius;
    const x = Math.sign(anchorX) * Math.max(3.25, Math.abs(rawX));
    const z = Math.min(-1.8, anchorZ + Math.sin(angle) * radius * 1.8);
    const height = .17 + random() * .19;
    place(stems, i, x, height / 2, z, 1, height, 1);
    place(centers, i, x, height, z, .035, .019, .035);
    for (let petal = 0; petal < 5; petal++) {
      const angle = petal * Math.PI * 2 / 5 + i;
      place(petals, i * 5 + petal, x + Math.cos(angle) * .047,
        height - .005, z + Math.sin(angle) * .047, .047, .014, .027, Math.sin(i) * .1);
    }
  }
  for (const mesh of [petals,centers,stems]) {
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
  }
  return group;
}
