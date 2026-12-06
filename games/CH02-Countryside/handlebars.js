import * as THREE from 'three';

export function createHandlebars() {
  const group=new THREE.Group();
  group.name='CH02 vintage swept handlebars';
  const steel=new THREE.MeshStandardMaterial({color:0x8e8978,metalness:.48,roughness:.58});
  const leather=new THREE.MeshStandardMaterial({color:0x694b32,roughness:.95});
  const dark=new THREE.MeshStandardMaterial({color:0x38372d,roughness:.82});
  const orange=new THREE.MeshStandardMaterial({color:0xa65e38,roughness:.8});
  function tube(points,radius,material){
    const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,28,radius,10,false),material);
    group.add(mesh);return mesh;
  }
  tube([[-.49,.01,.08],[-.35,.015,.04],[-.25,.005,-.07],[0,0,-.12],[.25,.005,-.07],[.35,.015,.04],[.49,.01,.08]],.015,steel);
  tube([[0,-.34,-.19],[0,-.15,-.16],[0,0,-.12]],.023,orange);
  const clamp=new THREE.Mesh(new THREE.BoxGeometry(.072,.047,.05),steel);
  clamp.position.set(0,0,-.12);group.add(clamp);
  for(const side of [-1,1]){
    tube([[side*.35,.015,.04],[side*.42,.012,.065],[side*.50,.01,.08]],.025,leather);
    // Fine raised leather bands, with solid capped grip ends.
    for(let i=0;i<7;i++){
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.025,.0018,5,14),dark);
      ring.rotation.y=Math.PI/2;ring.position.set(side*(.36+i*.02),.013,.043+i*.0055);group.add(ring);
    }
    tube([[side*.31,-.012,.025],[side*.37,-.035,.11],[side*.46,-.04,.14]],.007,steel);
    tube([[side*.31,-.02,.025],[side*.23,-.11,-.02],[side*.11,-.23,-.17],[side*.06,-.32,-.22]],.003,dark);
  }
  const bell=new THREE.Mesh(new THREE.SphereGeometry(.034,16,8,0,Math.PI*2,0,Math.PI/2),steel);
  bell.position.set(-.24,.035,-.07);group.add(bell);
  const trigger=new THREE.Mesh(new THREE.BoxGeometry(.032,.008,.012),dark);
  trigger.position.set(-.28,.033,-.06);group.add(trigger);
  return group;
}
