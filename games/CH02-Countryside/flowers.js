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
  for (let i = 0; i < flowerCount; i++) {
    const cluster = Math.floor(i / 6);
    const side = cluster % 2 ? -1 : 1;
    const x = side * (3.55 + Math.sin(cluster * 2.1) * .18 + (i % 6) * .1);
    // Begin beyond the bridge's far bank so flowers never float over its water.
    const z = -2.3 - Math.floor(cluster / 2) * 8.2 + Math.sin(i * 2.7) * .32;
    const height = .19 + (Math.sin(i * 3.4) + 1) * .085;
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
