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
    }else if(spec.kind==='branch'){
      const wood=new THREE.MeshStandardMaterial({color:0x70523a,roughness:1});
      const branch=new THREE.Mesh(new THREE.CylinderGeometry(.065,.09,1.45,7),wood);
      branch.rotation.z=Math.PI/2+.08;branch.position.set(x,1.57,z);group.add(branch);
      const post=new THREE.Mesh(new THREE.CylinderGeometry(.06,.11,1.7,7),wood);
      post.position.set(x+.72,.8,z);group.add(post);
    }else if(spec.kind==='sheep'){
      const sheep=new THREE.Group();sheep.position.set(x,0,z);sheep.userData.spec=spec;
      const wool=new THREE.MeshStandardMaterial({color:0xe9ddbf,roughness:1});
      const dark=new THREE.MeshStandardMaterial({color:0x625744,roughness:1});
      const body=new THREE.Mesh(new THREE.SphereGeometry(.32,10,7),wool);body.scale.set(1.35,.9,.85);body.position.y=.52;sheep.add(body);
      const head=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),dark);head.position.set(.4,.6,0);sheep.add(head);
      for(const dx of [-.23,.23])for(const dz of [-.15,.15]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.3,5),dark);leg.position.set(dx,.2,dz);sheep.add(leg);}
      group.add(sheep);
    }else if(spec.kind==='rider'){
      const rider=new THREE.Group();rider.position.set(x,0,z);rider.userData.spec=spec;
      const frame=new THREE.MeshStandardMaterial({color:0x885f43,roughness:.8});
      for(const dz of [-.4,.4]){const wheel=new THREE.Mesh(new THREE.TorusGeometry(.3,.025,6,18),frame);wheel.rotation.y=Math.PI/2;wheel.position.set(0,.32,dz);rider.add(wheel);}
      const torso=new THREE.Mesh(new THREE.CylinderGeometry(.14,.11,.5,7),new THREE.MeshStandardMaterial({color:0x64745c,roughness:1}));torso.position.set(0,.95,0);torso.rotation.x=-.2;rider.add(torso);
      const head=new THREE.Mesh(new THREE.SphereGeometry(.13,9,7),new THREE.MeshStandardMaterial({color:0xc6a77b,roughness:1}));head.position.set(0,1.33,-.06);rider.add(head);group.add(rider);
    }else{
      const edge=new THREE.Mesh(new THREE.CircleGeometry(.68,18),mud);
      edge.rotation.x=-Math.PI/2;edge.scale.y=1.3;edge.position.set(x,.018,z);group.add(edge);
      const pool=new THREE.Mesh(new THREE.CircleGeometry(.53,18),water);
      pool.rotation.x=-Math.PI/2;pool.scale.y=1.25;pool.position.set(x,.023,z);group.add(pool);
    }
  }
  return group;
}
