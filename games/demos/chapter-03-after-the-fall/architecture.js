import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const profiles=[
  {width:3.4,height:8.7,depth:2.5,top:[[-1.7,8.35],[-1.15,8.35],[-1.15,8.72],[-.68,8.72],[-.58,8.28],[.15,8.28],[.2,8.56],[.71,8.56],[.78,8.22],[1.7,8.12]],windows:[[-.65,4.2,.69,1.52],[.65,4.2,.69,1.55],[-.62,6.41,.63,1.2],[.62,6.41,.63,1.2]]},
  {width:3.9,height:7.6,depth:2.85,top:[[-1.95,6.15],[-1.43,6.55],[-1.03,6.41],[.19,7.63],[.62,7.48],[.94,6.71],[1.13,6.9],[1.95,6.08]],windows:[[-.87,3.54,.87,1.68],[.83,3.54,.83,1.65],[.34,5.75,.71,1.04]]},
  {width:3.05,height:10.15,depth:2.3,top:[[-1.525,8.98],[-1.04,9.25],[-1.04,9.76],[-.64,9.76],[-.61,9.41],[.08,9.55],[.13,10.15],[.59,10.15],[.65,9.65],[1.525,9.39]],windows:[[0,3.68,.67,1.46],[0,6.05,.72,1.51],[0,8.05,.56,.99]]},
  {width:2.95,height:9.55,depth:2.1,top:[[-1.475,6.52],[-.99,6.8],[-.86,7.44],[-.51,7.71],[-.10,9.55],[.19,8.65],[.46,8.72],[.58,7.61],[.82,7.29],[1.475,6.38]],windows:[[0,4.2,.66,1.7],[0,6.43,.46,1.11]]},
  {width:4.15,height:6.9,depth:2.1,top:[[-2.075,6.87],[-1.57,6.87],[-1.2,5.96],[-.49,5.83],[-.26,4.91],[.24,4.73],[.55,4.15],[1.1,4.34],[1.47,3.52],[2.075,3.44]],windows:[[-1.12,3.87,.63,1.34],[.61,2.77,.57,1.12]]}
];

function contour(x,y,width,height){
  const half=width*.5, spring=y+height*.66;
  return [[x-half,y],[x-half,spring],[x-half*.72,spring+height*.14],[x,y+height],[x+half*.72,spring+height*.14],[x+half,spring],[x+half,y]];
}
const points=vertices=>vertices.map(([x,y])=>new T.Vector2(x,y));

export function makeArchitecture(materials){
  const models=profiles.map(({width,height,depth,top,windows},type)=>{
    const groups={wall:[],trim:[],base:[],shade:[],wear:[]};
    function add(category,geometry,x=0,y=0,z=0){
      geometry.translate(x,y,z);
      groups[category].push(geometry.index?geometry.toNonIndexed():geometry);
    }
    function box(category,x,y,z,w,h,d){
      add(category,new T.BoxGeometry(w,h,d),x,y,z);
    }
    function extrude(shape,d){
      return new T.ExtrudeGeometry(shape,{depth:d,steps:1,bevelEnabled:false});
    }
    const half=width*.5,front=depth*.5;
    const doorway=contour(0,-.015,type===3?1.27:1.52,type===3?3.46:2.72);
    const facade=new T.Shape(points([[-half,0],...doorway,[half,0],...top.slice().reverse()]));
    for(const opening of windows)facade.holes.push(new T.Path(points(contour(...opening))));
    add('wall',extrude(facade,.34),0,0,front-.34);

    // Low return walls show the true thickness from the adjacent lanes.
    for(const side of [-1,1]){
      const sideTop=[[-front,0],[front,0],[front,top[side<0?0:top.length-1][1]],[front*.2,height*.83],[-front,height*.73]];
      const wall=new T.Shape(points(sideTop));
      if(depth>2.2)wall.holes.push(new T.Path(points(contour(0,3,.54,1.38))));
      const sideMesh=extrude(wall,.31);
      sideMesh.rotateY(side*Math.PI/2);
      add('wall',sideMesh,side*(half-.31),0,0);
      box('trim',side*(half-.17),height*.33,front+.029,.29,height*.66,.23);
      box('base',side*(half-.31),.125,0,.62,.27,depth+.45);
    }
    box('shade',0,height*.31,-front+.08,width-.27,height*.62,.18);

    for(const [x,y,w,h] of [[0,0,type===3?1.27:1.52,type===3?3.46:2.72],...windows]){
      const a=contour(x,y,w+.26,h+.19),b=contour(x,y-.025,w,h);
      const frame=new T.Shape(points([...a,...b.slice().reverse()]));
      add('trim',extrude(frame,.13),0,0,front+.005);
    }
    for(const y of [2.91,5.57]){
      const left=type===4?-half+(y>4?1.2:0):-half;
      const right=type===4?(y>4?-1.03:.91):half;
      for(const [from,to] of [[left,-.82],[.82,right]]){
        if(to>from)box('trim',(from+to)*.5,y,front+.031,to-from,.125,.212);
      }
    }
    for(const side of [-1,1]){
      const x=side*half;
      for(let i=0;i<3;i++){
        const y=.38+i*(type===4?1.06:1.55);
        const inward=-side;
        const patch=new T.Shape(points([[x,y],[x+inward*.37,y+.02],[x+inward*.47,y+.27],[x+inward*.24,y+.39],[x,y+.32]]));
        add('wear',extrude(patch,.035),0,0,front+.012);
      }
    }
    const roofTop=top.map(([x,y])=>[x,y-.04]);
    for(let i=1;i<roofTop.length;i++){
      const [x0,y0]=roofTop[i-1],[x1,y1]=roofTop[i];
      if(x1-x0<.08)continue;
      const slope=new T.BoxGeometry(Math.hypot(x1-x0,y1-y0),.16,.54);
      slope.rotateZ(Math.atan2(y1-y0,x1-x0));
      add('base',slope,(x0+x1)/2,(y0+y1)/2,front-.13);
    }
    const model=new T.Group();
    for(const [part,parts] of Object.entries(groups)){
      const geometry=mergeGeometries(parts);
      const mesh=new T.Mesh(geometry,Array.isArray(materials)?materials[type][part]:materials[part]);
      mesh.castShadow=mesh.receiveShadow=true;model.add(mesh);
    }
    return {model,height};
  });
  return (type,width,height)=>{
    const template=models[type], instance=template.model.clone();
    const scale=height/template.height;
    instance.scale.set(width/profiles[type].width,scale,scale);
    return instance;
  };
}
