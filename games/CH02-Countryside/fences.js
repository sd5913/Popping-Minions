import * as THREE from 'three';

export function createFieldFences() {
  const group=new THREE.Group();
  group.name='CH02 broken field boundary fences';
  const woods=[0x9b805b,0xad9066,0x806c50].map(color=>new THREE.MeshStandardMaterial({color,roughness:1}));
  function beam(w,h,d,x,y,z,index,tilt=0){
    const geometry=new THREE.BoxGeometry(w,h,d,3,1,3);
    const p=geometry.attributes.position;
    for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+Math.sin(p.getX(i)*9+p.getZ(i)*4)*.012);
    geometry.computeVertexNormals();
    const mesh=new THREE.Mesh(geometry,woods[index%3]);
    mesh.position.set(x,y,z);mesh.rotation.z=tilt;group.add(mesh);return mesh;
  }
  // Independently arranged short stretches, with broad gaps for scenery and flowers.
  const stretches=[[-1,-6,3], [1,-14,2], [-1,-29,4], [1,-42,3], [-1,-61,2], [1,-75,4]];
  for(let section=0;section<stretches.length;section++){
    const [side,start,count]=stretches[section];
    const x=side*(4.6+(section%3)*.3);
    for(let i=0;i<=count;i++){
      const z=start-i*2.1;
      const height=.88+Math.sin(i*2.8+section)*.1;
      beam(.15,height,.17,x,height/2,z,i+section,Math.sin(i+section)*.045);
      if(i===count)continue;
      for(const y of [.35,.7]){
        const rail=beam(.10,.11,2.16,x,y+Math.sin(i+section)*.025,z-1.05,i+1);
        rail.rotation.x=Math.sin(i*2+section)*.025;
      }
    }
  }
  return group;
}
