import * as THREE from 'three';

import { obstacleSpecs } from './obstacle-data.js';

export function createObstacles(length,laneWidth) {
  const group=new THREE.Group();
  group.name='CH02 gravel and puddles';
  const stone=new THREE.MeshStandardMaterial({color:0x8d8a77,roughness:1});
  const mud=new THREE.MeshStandardMaterial({color:0x716850,roughness:.82});
  const water=new THREE.MeshStandardMaterial({color:0x899c8e,roughness:.38,metalness:.03});
  for(const spec of obstacleSpecs){
    const x=spec.lane*laneWidth,z=14-spec.progress/100*length;
    if(spec.kind==='gravel'){
      for(let i=0;i<13;i++){
        const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.08+(i%3)*.025,0),stone);
        rock.position.set(x+Math.sin(i*2.4)*.55,.06,z+Math.cos(i*1.8)*.48);
        rock.scale.set(1.3,.6,1);rock.rotation.y=i;group.add(rock);
      }
    }else{
      const edge=new THREE.Mesh(new THREE.CircleGeometry(.68,18),mud);
      edge.rotation.x=-Math.PI/2;edge.scale.y=1.3;edge.position.set(x,.018,z);group.add(edge);
      const pool=new THREE.Mesh(new THREE.CircleGeometry(.53,18),water);
      pool.rotation.x=-Math.PI/2;pool.scale.y=1.25;pool.position.set(x,.023,z);group.add(pool);
    }
  }
  return group;
}
