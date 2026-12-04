import * as THREE from 'three';

// A distant, spatial village silhouette, independent of the playable roadway.
export function createHillVillage() {
  const village = new THREE.Group();
  village.name = 'CH02 hillside village';
  const plaster = [0xd8c398,0xcab68e,0xe2cfaa].map(color=>new THREE.MeshStandardMaterial({color,roughness:1}));
  const tiles = new THREE.MeshStandardMaterial({color:0x996844,roughness:1});
  const window = new THREE.MeshStandardMaterial({color:0x5b6150,roughness:1});
  const hillMat = new THREE.MeshStandardMaterial({color:0x8a9463,roughness:1});
  const leaves = new THREE.MeshStandardMaterial({color:0x4b6553,roughness:1});
  function mesh(geometry,material,x,y,z) {
    const o=new THREE.Mesh(geometry,material);o.position.set(x,y,z);village.add(o);return o;
  }
  // Keep the hill entirely left of the three travel lanes.
  const hill=mesh(new THREE.SphereGeometry(1,32,16),hillMat,-31,-1,-108);
  hill.scale.set(27,14,24);
  function surface(x,z) {
    return -1+14*Math.sqrt(Math.max(0,1-((x+31)/27)**2-((z+108)/24)**2));
  }
  const roofShape=new THREE.Shape();
  roofShape.moveTo(-1.25,0);roofShape.lineTo(0,.85);roofShape.lineTo(1.25,0);roofShape.closePath();
  for(let i=0;i<23;i++) {
    const angle=i*2.39996;
    const radius=4+Math.sqrt(i/23)*15;
    const x=-31+Math.cos(angle)*radius;
    const z=-108+Math.sin(angle)*radius*.8;
    const y=surface(x,z),height=1.7+(i%4)*.28;
    const house=mesh(new THREE.BoxGeometry(2.25,height,2.6),plaster[i%3],x,y+height/2,z);
    const roof=mesh(new THREE.ExtrudeGeometry(roofShape,{depth:2.9,bevelEnabled:false}),tiles,x,y+height,z-1.45);
    house.rotation.y=roof.rotation.y=Math.sin(i*2)*.15;
    for(const dx of [-.53,.53])mesh(new THREE.BoxGeometry(.32,.55,.035),window,x+dx,y+height*.62,z+1.32);
  }
  const towerX=-29,towerZ=-110,towerY=surface(towerX,towerZ);
  mesh(new THREE.BoxGeometry(2.2,8,2.2),plaster[2],towerX,towerY+4,towerZ);
  mesh(new THREE.ConeGeometry(1.85,1.7,4),tiles,towerX,towerY+8.85,towerZ).rotation.y=Math.PI/4;
  mesh(new THREE.BoxGeometry(.58,1,.035),window,towerX,towerY+6.4,towerZ+1.12);
  for(let i=0;i<9;i++){
    const x=-48+i*4.1,z=-107+Math.sin(i)*12,y=surface(x,z);
    mesh(new THREE.ConeGeometry(.65,5.5,7),leaves,x,y+2.75,z);
  }
  return village;
}
