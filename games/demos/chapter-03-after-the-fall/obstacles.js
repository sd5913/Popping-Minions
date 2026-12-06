import * as T from 'three';

export function makeObstacle(kind, materials, variant=0){
  const root=new T.Group();
  const {cream,brick,edge,olive,brass}=materials;
  function mesh(geometry,material,x=0,y=0,z=0){
    const object=new T.Mesh(geometry,material);
    object.position.set(x,y,z);
    object.castShadow=object.receiveShadow=true;
    root.add(object);
    return object;
  }
  function block(x,y,z,w,h,d,material){
    return mesh(new T.BoxGeometry(w,h,d),material,x,y,z);
  }
  function disc(r,depth,material,x,y,z,sides=20){
    const part=mesh(new T.CylinderGeometry(r,r,depth,sides),material,x,y,z);
    part.rotation.x=Math.PI/2;
    return part;
  }
  if(kind==='gear'){
    const teeth=18;
    const points=Array.from({length:teeth*4},(_,i)=>{
      const angle=Math.PI*2*i/(teeth*4), radius=i%4===0||i%4===3?.79:.97;
      return new T.Vector2(radius*Math.cos(angle),radius*Math.sin(angle));
    });
    const rim=new T.Shape(points);
    const hole=new T.Path();
    hole.absarc(0,0,.60,0,Math.PI*2,true);
    rim.holes.push(hole);
    mesh(new T.ExtrudeGeometry(rim,{depth:.20,bevelSize:.038,bevelThickness:.033,bevelSegments:1,curveSegments:18}),[brass,edge],0,1.08,-.10);
    for(let i=0;i<6;i++){
      const angle=i*Math.PI/3;
      block(Math.sin(angle)*.39,1.08+Math.cos(angle)*.39,0,.135,.58,.13,brass).rotation.z=-angle;
    }
    disc(.27,.25,edge,0,1.08,0);
    disc(.19,.12,brass,0,1.08,.16,10);
    disc(.081,.10,cream,0,1.08,.23,8);
  } else if(kind==='beam'){
    const side=variant%2===0?-1:1;
    block(side*.83,.81,0,.22,1.62,.25,edge);
    block(side*.83,.10,0,.38,.20,.38,cream);
    block(0,1.21,0,2.14,.28,.30,brick);
    for(const x of [-.68,0,.68])block(x,1.21,.16,.18,.27,.03,cream).rotation.z=-.42;
  } else if(kind==='wall'){
    block(0,1.05,0,2.16,2.10,.19,brick);
    for(const x of [-.73,0,.73])block(x,1.03,.115,.62,1.75,.056,cream);
    for(const y of [.23,.86,1.7])block(0,y,.16,2.19,.12,.07,edge);
    disc(.25,.12,brass,0,1.05,.23,12);
  } else if(kind==='books'){
    for(let i=0;i<3;i++){
      const group=new T.Group();
      const bookWidth=1.48-i*.12;
      for(const [y,h,material,w,d] of [[0,.124,cream,bookWidth,.78],[.076,.027,i%2?olive:brick,bookWidth+.08,.83],[-.076,.027,edge,bookWidth+.08,.83]]){
        const part=new T.Mesh(new T.BoxGeometry(w,h,d),material);
        part.position.y=y;part.castShadow=part.receiveShadow=true;group.add(part);
      }
      group.position.set((i-1)*.07,.10+i*.18,0);group.rotation.y=(i-1)*.15;root.add(group);
    }
    for(const x of [-.26,.26])block(x,.29,.45,.048,.53,.026,brass);
  } else if(kind==='rubble'&&variant===38){
    for(let i=0;i<4;i++){
      const shape=new T.Shape([[-.40,-.20],[-.25,.25],[.10,.42],[.43,.22],[.27,-.23],[-.08,-.31]].map(p=>new T.Vector2(...p)));
      const x=(i%2-.5)*.88,y=.65+Math.floor(i/2)*.70;
      const shard=mesh(new T.ExtrudeGeometry(shape,{depth:.14,bevelSize:.027,bevelThickness:.024,bevelSegments:1}),[cream,brick],x,y,Math.sin(i)*.27);
      shard.rotation.z=i*.55-.8;
      block(x,y,.19,.038,.24,.029,edge).rotation.z=i*.55-.8;
    }
  } else {
    for(let i=0;i<5;i++){
      const r=.19+(i%3)*.10;
      const rock=mesh(new T.DodecahedronGeometry(r,0),[cream,edge,brick][i%3],(i-2)*.36,r*.76+((kind==='rubble'&&i%2)? .42:0),Math.cos(i)*.31);
      rock.scale.set(1.13,.77,.94);rock.rotation.set(i*.8,i*.7,i*.4);
    }
  }
  return root;
}
