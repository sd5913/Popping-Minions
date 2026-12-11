import * as T from 'three';
import {roadSurface} from './road.js';
import {makeObstacle} from './obstacles.js';
import {makeArchitecture} from './architecture.js';
import {makeReliefFacade} from './relief.js';
const rasterTextures=new Set(['sky','reference','paper','masonry']);
export const asset=(name)=>import.meta.env.BASE_URL+'art/'+name+(rasterTextures.has(name)?'.webp':'.png');
export const events=[{p:27,l:1,k:'books'},{p:30,l:-1,k:'beam'},{p:32,l:0,k:'gap'},{p:35,l:1,k:'gear'},{p:38,l:-1,k:'rubble'},{p:38,l:1,k:'gap'},{p:44,l:0,k:'wall'},{p:50,l:-1,k:'gap'},{p:50,l:1,k:'rubble'},{p:53,l:0,k:'books'},{p:54,l:1,k:'beam'},{p:61,l:-1,k:'stones'},{p:84,l:1,k:'gear'},{p:86,l:-1,k:'rubble'},{p:90,l:0,k:'stones'},{p:93,l:1,k:'books'}];
export const length=3;
const drop=(p)=>p<15?0:p<25?-12*((p-15)/10)**2.1:-12;
export const FALL_START=15,FALL_END=25,FALL_SECONDS=1.48;
export const FOX_POSITION=57+1.6/length;
export const FOX_TRIGGER=FOX_POSITION-6.25/length;
export const REPAIR_FOX_Z=-197,REPAIR_TRIGGER=(-REPAIR_FOX_Z-6)/length;
const PORTAL_Z=-286.8;
export const PORTAL_PROGRESS=-PORTAL_Z/length,PORTAL_HALF_WIDTH=1.04;
const route=(p,l)=>l*2.35+(l===-1&&p>65&&p<80?-4*Math.sin((p-65)/15*Math.PI):0);
export async function makeScene(host){
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(54,1,.1,420);
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'default'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));
  renderer.setClearColor(0x48231e,0);
  let contextLost=false;
  renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();contextLost=true;host.classList.add('graphics-lost')});
  renderer.domElement.addEventListener('webglcontextrestored',()=>{contextLost=false;host.classList.remove('graphics-lost')});
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.18;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  host.append(renderer.domElement);
  scene.fog=new T.FogExp2(0x80594b,.013);
  const pngs=['towerClean','houseClean','highClean','spireClean','ruinClean','foldCream','foldRusset','foldOlive','foldShard'];
  const keys=[...pngs,'masonry','sheet','fly','curl','leaves','sparks','portal','foxWork','foxIdle','foxCheer','sky','arch','clock0','clock1','clock2','fox','gate','paper'];
  const textures=Object.fromEntries(await Promise.all(keys.map(async key=>{
    const t=await new T.TextureLoader().loadAsync(asset(key));t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return [key,t];
  })));
  const seed=(i)=>{const a=Math.sin(i*78.233+11.7)*43758.5453;return a-Math.floor(a)};
  textures.paper.wrapS=textures.paper.wrapT=T.RepeatWrapping;
  const paper=document.createElement('canvas');paper.width=paper.height=256;
  const pc=paper.getContext('2d');const pixels=pc.createImageData(256,256);
  for(let i=0;i<65536;i++){const value=211+seed(i)*35;pixels.data.set([value,value,value,255],i*4)}
  pc.putImageData(pixels,0,0);
  for(let i=0;i<900;i++){pc.fillStyle=i%2?'#ffffff30':'#37201325';pc.fillRect(seed(i)*256,seed(i+633)*256,1+seed(i+88)*4,1)}
  const grain=new T.CanvasTexture(paper);grain.colorSpace=T.SRGBColorSpace;grain.anisotropy=8;
  const mat=(color)=>new T.MeshStandardMaterial({color,map:textures.paper,bumpMap:grain,bumpScale:.035,roughness:.95});
  const whitebox=new URLSearchParams(location.search).get('whitebox')==='1';
  const untextured=new T.MeshStandardMaterial({color:0xd9d4c7,roughness:.92});
  const dress=(color)=>whitebox?untextured:mat(color);
  const stone=[0xe9b478,0xc1895b,0xe4b481,0xc8a275,0xf3c894].map(mat);
  const road=roadSurface(textures.masonry.image,seed);
  const bark=mat(0x773b28),gold=mat(0xf4b95d),red=mat(0xae3425);
  const hemi=new T.HemisphereLight(0xffe6c6,0xb17e65,2.35);scene.add(hemi);
  const sun=new T.DirectionalLight(0xffce97,3.0);sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-22,right:22,top:25,bottom:-25,near:1,far:90});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;
  scene.add(sun,sun.target);
  const geometry=new T.BoxGeometry();
  function box(x,y,z,w,h,d,m,parent=scene){
    const mesh=new T.Mesh(geometry,m);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;
  }
  function card(key,x,y,z,h,w,lit=false){
    const t=textures[key];const material=lit?new T.MeshStandardMaterial({map:t,alphaTest:.32,side:T.DoubleSide,roughness:1}):new T.MeshBasicMaterial({map:t,alphaTest:.22,side:T.DoubleSide,toneMapped:false});
    const mesh=new T.Mesh(new T.PlaneGeometry(w??h*t.image.width/t.image.height,h),material);
    mesh.position.set(x,y,z);scene.add(mesh);return mesh;
  }
  const sky=card('sky',0,0,-200,1,1);
  sky.material.fog=false;
  sky.material.color.setHex(0xe4c6b8);
  const clock=card('clock0',6.15,9.1,-24,8);
  const entrance=card('arch',0,3.12,-13,6.3,7.3);
  entrance.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:textures.arch,alphaTest:.32,side:T.DoubleSide});entrance.castShadow=true;
  const architecture=['towerClean','houseClean','highClean','spireClean','ruinClean'];
  const reliefEdge=new T.MeshStandardMaterial({color:whitebox?0xd9d4c7:0x79513d,roughness:.98,side:T.DoubleSide});
  const detailedFacades=architecture.map(key=>{
    const texture=textures[key];
    const face=new T.MeshStandardMaterial({color:whitebox?0xd9d4c7:0xf2dcc4,map:whitebox?null:texture,alphaTest:whitebox?0:.40,side:T.DoubleSide,roughness:.96});
    const building=makeReliefFacade(texture,face,reliefEdge);
    if(!whitebox)building.children[0].customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:texture,alphaTest:.40,side:T.DoubleSide});
    return building;
  });
  const footing=dress(0x9c7052);
  const sidePaving=dress(0xc89368);
  const foundationCaps=[0xae8569,0x966b54,0xb39678,0x947d61,0xa47a62].map(dress);
  function seatBuilding(building,x,platformTop,z,angle,width,depth,step,material){
    // Keep the cap above the terrace and sink the walls slightly into the cap.
    const capHeight=.28+step;
    const top=platformTop+step;
    const foundation=box(x,top-capHeight/2,z,width,capHeight,depth,material);
    foundation.rotation.y=angle;
    foundation.castShadow=false;
    building.position.set(x,top-.025,z);
    building.rotation.y=angle;
    scene.add(building);
  }
  const masonry=document.createElement('canvas');
  masonry.width=masonry.height=512;
  const mc=masonry.getContext('2d');
  mc.fillStyle='#bc8b67';mc.fillRect(0,0,512,512);
  mc.globalAlpha=.27;mc.drawImage(textures.masonry.image,0,0,512,512);mc.globalAlpha=1;
  for(let row=0;row<8;row++){
    for(let col=-1;col<5;col++){
      const left=col*128+(row%2)*64;
      mc.fillStyle=seed(row*25+col)>.47?'#ffcd9c2a':'#562a1b27';
      mc.fillRect(left+2,row*64+2,126,60);
      mc.fillStyle='#46271b6a';mc.fillRect(left,row*64,128,2);mc.fillRect(left,row*64,2,64);
    }
  }
  for(let i=0;i<24500;i++){
    mc.fillStyle=seed(i+77)>.48?'#ffe3bd24':'#54281b23';
    mc.fillRect(seed(i*2+10)*512,seed(i*2+11)*512,1+seed(i+38)*3,1+seed(i+46)*2);
  }
  const brickMap=new T.CanvasTexture(masonry);
  brickMap.colorSpace=T.SRGBColorSpace;
  brickMap.wrapS=brickMap.wrapT=T.RepeatWrapping;
  brickMap.repeat.set(.48,.48);brickMap.anisotropy=8;
  const masonryMaterial=(color)=>whitebox?untextured:new T.MeshStandardMaterial({color,map:brickMap,bumpMap:brickMap,bumpScale:.043,roughness:.96});
  const facade=makeArchitecture({wall:masonryMaterial(0xdfb393),trim:masonryMaterial(0xe5bd92),base:dress(0x94684e),shade:masonryMaterial(0x875843),wear:masonryMaterial(0xbc7c61)});
  const lowVariants=[0xd0a17b,0xb9775c,0xccaa86,0xa88365,0xb58a6e].map((color,id)=>{
    const sheet=document.createElement('canvas');sheet.width=sheet.height=512;
    const ctx=sheet.getContext('2d');
    ctx.fillStyle='#bc8b67';ctx.fillRect(0,0,512,512);
    ctx.globalAlpha=.35;ctx.drawImage(textures.masonry.image,0,0,512,512);ctx.globalAlpha=1;
    const [course,block]=[[52,152],[42,102],[72,182],[46,210],[62,119]][id];
    for(let row=0;row*course<512;row++){
      for(let col=-1;col*block<512;col++){
        const left=col*block+(row%2)*block*.5,top=row*course;
        ctx.fillStyle=seed(id*83+row*13+col)>.47?'#ffd3a43a':'#63362232';
        ctx.fillRect(left+2,top+2,block-2,course-2);
      }
    }
    for(let i=0;i<42;i++){
      const left=seed(id*211+i)*512,top=seed(id*97+i+51)*512;
      ctx.fillStyle=i%3?'#5c322320':'#f5d4aa32';
      ctx.beginPath();ctx.moveTo(left,top);ctx.lineTo(left+4+seed(i)*27,top+3);ctx.lineTo(left+11,top+12);ctx.lineTo(left-6,top+7);ctx.fill();
    }
    const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(.48,.48);map.anisotropy=8;
    const material=(shade)=>whitebox?untextured:new T.MeshStandardMaterial({color:shade,map,bumpMap:map,bumpScale:.035,roughness:.98});
    return {wall:material(color),trim:material(0xe4b993),base:material(0x986a52),shade:material(0x78523e),wear:material(0xc89775)};
  });
  const lowFacade=makeArchitecture(lowVariants);
  const distantMaterials=[0x80584a,0x975e49,0x946454].map(dress);
  const distantBlocks=new Map();
  function distantBox(x,y,z,w,h,d,m){
    if(!distantBlocks.has(m))distantBlocks.set(m,[]);
    distantBlocks.get(m).push(new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));
  }
  for(const side of [-1,1]){
    for(const [from,to] of [[-2,15],[25,65],[80,100]]){
      const size=(to-from)*length;
      // Extend the terrace under the road edge, below the walking surface.
      const curb=box(side*5.80,drop(from)-.50,-(from+to)*length/2,4.64,.64,size,sidePaving);
      curb.castShadow=false;
      const cornice=box(side*5.82,drop(from)-.78,-(from+to)*length/2,4.52,.12,size,footing);
      cornice.castShadow=false;
      for(let j=from*length+3;j<to*length-1;j+=8){
        const y=drop(from);
        box(side*9.15,y-2.37,-j,2.1,4.45,7.88,footing).castShadow=false;
        box(side*10.4,y-4.1,-j,4.45,4.1,7.78,sidePaving).castShadow=false;
      }
      for(let j=from*length;j<to*length-2;j+=6){
        box(side*5.82,drop(from)-3.30,-j-2.6,4.16,4.95,4.5,footing).castShadow=false;
      }
    }
    // A low third tier extends the street into the painted skyline.
    for(let row=0;row<2;row++){
      for(let i=0;i<25;i++){
        const p=1+i*4.8+seed(i+240)*2;
        if(p>10&&p<31)continue;
        const x=side*(27+row*13+seed(i+275)*6),z=-p*length-5-row*10;
        const floor=drop(p)-8-row*3;
        const w=4+seed(i+391)*5,h=5+seed(i+394)*11;
        const material=distantMaterials[(i+row)%3];
        distantBox(x,floor-2.1,z,w+1,4,8.5,material);
        distantBox(x,floor+h*.5,z,w,h,4.4,material);
        for(let top=0;top<3;top++)distantBox(x+(top-1)*w*.31,floor+h+.32,z,w*.17,.65,4.25,material);
        if(!row){
          distantBox(x-side*w*.27,floor+h*.63,z+2.23,.48,1.3,.09,gold);
          distantBox(x+side*w*.24,floor+h*.63,z+2.23,.48,1.3,.09,gold);
        }
      }
    }
    for(let i=0;i<24;i++){
      const p=3+i*4.05+seed(i+side)*1.25;
      if(p>12.2&&p<27)continue;
      const level=drop(p),z=-p*length;
      if(p>=62&&p<81)continue;
      for(let tier=0;tier<2;tier++){
        const key=architecture[(i*3+tier*2+(side===1?1:0))%5];
        const h=7+seed(i+8+tier*55)*6+tier*4;
        const x=side*(6.65+tier*9+seed(i+33)*1.3);
        const zz=z-1.6-tier*11+(side===1?1.1:-1.1);
        const angle=side*(.20+seed(i+30)*.22);
        const style=architecture.indexOf(key);
        if(tier===0){
          const tall=detailedFacades[style].clone();
          const tallWidth=3.95+seed(i+300)*.8;
          const ground=level-.18;
          const tallX=x-side*(.25+seed(i+100)*.36);
          tall.scale.set(tallWidth,h,.18);
          seatBuilding(tall,tallX,ground,zz+.55,angle*.60,tallWidth*1.04,1.42,.09,foundationCaps[style]);
          const annexX=x+side*(.42+seed(i+109)*.94);
          const annexZ=Math.max(-(p<15?15:p<65?65:100)*length+1.8,zz-4.4-seed(i+74)*2.5);
          const annexWidth=3.35+seed(i+19)*.70;
          const annexStyle=(i*2+(side===1?2:0))%5;
          const annex=lowFacade(annexStyle,annexWidth,3.4+seed(i+92)*1.65);
          seatBuilding(annex,annexX,ground,annexZ,angle*.35,annexWidth+.34,2.15,.06,foundationCaps[annexStyle]);
          if((i+(side===1?1:0))%3===0&&p<94){
            const cornerStyle=(annexStyle+2)%5;
            const corner=lowFacade(cornerStyle,2.7,2.8+seed(i+162)*.55);
            const cornerX=side*5.48,cornerZ=zz+3.45;
            corner.traverse(child=>{child.castShadow=false;});
            seatBuilding(corner,cornerX,ground,cornerZ,-angle*.38,3.02,1.9,.04,foundationCaps[cornerStyle]);
          }
        }else{
          box(x,level-.81,zz,8.45,.78,3.8,footing).castShadow=false;
          box(x,level-3.45,zz,6.6,5.6,4.1,footing).castShadow=false;
          const building=facade(style,5.75,h*.70);
          building.position.set(x,level-.48,zz);
          building.rotation.y=angle;
          building.traverse(child=>{child.castShadow=false;});
          scene.add(building);
        }
      }
      const debris=card(i%2?'sheet':'leaves',side*(2.45+seed(i+35)*.6),level+.025,z+2,.84,1.15);
      debris.rotation.set(-Math.PI/2,0,seed(i+23)*2);
    }
  }
  for(const [material,transforms] of distantBlocks){
    const skyline=new T.InstancedMesh(geometry,material,transforms.length);
    transforms.forEach((transform,i)=>skyline.setMatrixAt(i,transform));
    scene.add(skyline);
  }
  const bridge=[];
  const solid=(i,lane)=>{const p=(i+.5)/length;return !(p>=15&&p<25)&&!events.some(o=>o.k==='gap'&&o.l===lane&&Math.abs(o.p-p)<.66)};
  for(const lane of [-1,0,1]){
    for(let i=-5;i<300;){
      const p=(i+.5)/length;
      if(!solid(i,lane)){i++;continue}
      const isBridge=p>=65&&p<80&&lane!==-1;
      const curve=p>=65&&p<80&&lane===-1;
      const max=isBridge||curve?1:2+Math.floor(seed(i*7+lane)*4);
      let count=1;
      while(count<max&&i+count<300&&solid(i+count,lane)&&((i+count+.5)/length<65)===(p<65)&&((i+count+.5)/length<80)===(p<80))count++;
      const at=(i+count*.5)/length,y=drop(at),x=route(at,lane);
      const top=road[(p<15||p>=80?0:3)+Math.floor(seed(i+lane*89)*3)];
      const tile=box(x,y-.15,-i-count*.5,2.325,.30,count-.035,whitebox?untextured:[footing,footing,top,footing,footing,footing]);
      tile.castShadow=false;
      if(isBridge)bridge.push({tile,lane,p,y});
      i+=count;
    }
  }
  for(let i=-5;i<300;i++){
    const p=(i+.5)/length,y=drop(p),z=-i-.5;
    if(p>=15&&p<25)continue;
    for(const lane of [-1,0,1]){
      const x=route(p,lane),isBridge=p>=65&&p<80&&lane!==-1;
      if(!solid(i,lane))continue;
      if(i%5===0&&lane!==0){
        const edge=x+Math.sign(lane)*1.13;
        box(edge,y+.27,z,.13,.8,.15,bark);box(edge,y+.71,z,.18,.12,.19,gold);
        if(!isBridge&&i+5<300&&!(p<15&&p+5/length>=15)){ const edgeNext=route(p+5/length,lane)+Math.sign(lane)*1.13;const a=new T.Vector3(edge,y+.6,z), b=new T.Vector3(edgeNext,drop(p+5/length)+.6,z-5);const curve=new T.QuadraticBezierCurve3(a,a.clone().lerp(b,.5).add(new T.Vector3(0,-.44,0)),b);scene.add(new T.Mesh(new T.TubeGeometry(curve,6,.026,4,false),bark)); }
        if(i%10===0)box(edge,y-.03,z+.3,.035,.67,.67,red).rotation.x=.13;
        if(!isBridge&&i%10===0)box(edge,y-2.7,z,.6,5.3,.7,bark);
      }
    }
  }
  for(const o of events.filter(o=>o.k==='gap')){
    const edgeX=route(o.p,o.l);
    for(const direction of [-1,1]){
      const z=-o.p*length+direction*2;
      for(let i=0;i<5;i++){
        const shape=new T.DodecahedronGeometry(.21+seed(i+o.p)*.13,0);
        const rock=new T.Mesh(shape,whitebox?untextured:stone[(i+2)%5]);
        rock.position.set(edgeX+(i-2)*.48,-12.20-seed(i+7)*.15,z+direction*.10);
        rock.scale.set(1.09,.86,1.3);
        rock.rotation.set(i*.3,i*.61,i*.41);
        rock.castShadow=rock.receiveShadow=true;scene.add(rock);
      }
    }
  }
  const fox=card('foxIdle',.95,-10.9,-FOX_POSITION*length,2.15);
  const repairFox=card('foxWork',3.32,-10.9,REPAIR_FOX_Z,2.1); repairFox.rotation.y=-.23;
  card('gate',0,-8.8,-286,6.8,8.2);
  const portal=card('portal',0,-9.61,PORTAL_Z,5.1,5.1);
  Object.assign(portal.material,{transparent:true,alphaTest:0,depthWrite:false,blending:T.AdditiveBlending,fog:false,opacity:.87});
  const exitLight=new T.PointLight(0xffbd6f,105,24);exitLight.position.set(0,-10,-286);scene.add(exitLight);
  const glow=card('sparks',0,-10.5,-286.6,4.5,4.5);
  Object.assign(glow.material,{transparent:true,alphaTest:0,depthWrite:false,blending:T.AdditiveBlending,fog:false,opacity:.55});
  const fall=[];
  const scatter=['foldCream','foldRusset','foldOlive','foldShard','fly','curl'];
  for(let i=0;i<27;i++){
    const p=15.8+seed(i+305)*9,x=(i%2?1:-1)*(2.6+seed(i+331)*10);
    const y=drop(p)+seed(i+492)*6-3;
    const mesh=i%4===0?new T.Mesh(new T.DodecahedronGeometry(.39+seed(i+81)*.27,0),stone[i%5]):card(scatter[i%6],x,y,-p*length,.30+seed(i+81)*.82,undefined,true);
    mesh.position.set(x,y,-p*length);scene.add(mesh);fall.push({mesh,x,y,i});
  }
  const routeFill=new T.DirectionalLight(0xffdfbd,.71);
  routeFill.position.set(1,5,8);scene.add(routeFill);
  const obstacleMaterials={cream:dress(0xd8ae7e),brick:dress(0xa34b36),edge:dress(0x634133),olive:dress(0x575843),brass:dress(0xe5a65d)};
  const hazards=events.filter(o=>o.k!=='gap').map(o=>{
    const mesh=makeObstacle(o.k,obstacleMaterials,o.p);
    mesh.position.set(route(o.p,o.l),-12,-o.p*length);
    scene.add(mesh);
    return {o,mesh};
  });
  const flakes=[];
  const foil=[0xffdfad,0xcd8a60,0xe4ae75].map(color=>new T.MeshStandardMaterial({color,map:grain,roughness:.88,emissive:color,emissiveIntensity:.13}));
  for(let i=0;i<85;i++){
    const f=i<24?card(i%3===0?'curl':'fly',0,0,0,.15+seed(i)*.3,.16+seed(i)*.3):box(0,0,0,.03+seed(i)*.14,.04+seed(i+8)*.10,.009,foil[i%3]);f.castShadow=false;flakes.push(f);
  }
  function resize(){const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/Math.max(h,1);camera.updateProjectionMatrix();renderer.setSize(w,h,false)}
  window.addEventListener('resize',resize);resize();
  function render(s,t){
    if(contextLost)return;
    const p=s.p,base=drop(p),z=-p*length;
    const idle=s.mode==='intro'||s.mode==='preview';
    const x=idle?Math.sin(t*.45)*.38:s.x;
    const inFall=p>=FALL_START&&p<FALL_END;
    const fallProgress=inFall?(p-FALL_START)/(FALL_END-FALL_START):0;
    const landed=s.landing||0;
    const rock=s.mode==='run'?.047*Math.sin(t*15)-Math.sin(landed*Math.PI)*.24:0;
    const fov=54+Math.sin(fallProgress*Math.PI)*10;
    if(Math.abs(camera.fov-fov)>.01){camera.fov=fov;camera.updateProjectionMatrix()}
    const shake=(s.damage||0)*.20;
    fox.material.map=textures[s.mode==='repair'?'foxWork':s.repaired?'foxCheer':s.mode==='npc'||s.mode==='talk'?'fox':'foxIdle'];
    repairFox.visible=p>=60;
    repairFox.material.map=textures[s.repaired?'foxCheer':'foxWork'];
    portal.material.opacity=.75+Math.sin(t*3)*.10;glow.material.opacity=.30+Math.sin(t*2.1)*.09;
    camera.position.set(x+Math.sin(t*93)*shake,base+1.62+s.jump-s.duck+rock-(s.fallOffset||0)+Math.cos(t*79)*shake,z);
    camera.rotation.set(inFall?-.08-Math.sin(fallProgress*Math.PI)*.34:idle?.023:-.045, idle?Math.sin(t*.42)*.009:0, Math.sin(t*69)*shake*.13);
    sky.position.set(0,camera.position.y-4,z-195);
    sky.quaternion.copy(camera.quaternion);sky.position.copy(camera.position).add(new T.Vector3(0,0,-195).applyQuaternion(camera.quaternion));
    const height=2*195*Math.tan(T.MathUtils.degToRad(camera.fov/2));
    sky.scale.set(height*Math.max(camera.aspect,1.79)*1.14,height*Math.max(1,camera.aspect/1.79)*1.14,1);
    sun.position.set(x-4,base+13,z-28);sun.target.position.set(x,base,z);
    clock.material.map=textures[p<8?'clock0':p<15?'clock1':'clock2'];clock.position.y=9.1+Math.sin(t*.7)*.4;clock.rotation.z=Math.sin(t*.5)*.055;
    entrance.visible=p<16;
    for(const {tile,lane,p:at,y} of bridge){
      const built=s.repairRoute===lane&&s.repaired;
      tile.visible=built||at<66||at>78||Math.floor(at*3)%4<2;
      tile.position.y=y-.15+(built?0:Math.sin(at*7)*.21-.11);
      tile.rotation.x=built?0:Math.sin(at*3.4)*.13;
      if(s.mode==='preview')tile.visible=true;
    }
    for(const {mesh,o} of hazards){
      mesh.visible=o.p-p<46&&o.p-p> -4;
      if(o.k==='wall')mesh.rotation.y=s.wall*Math.PI*.5;
      if(o.k==='rubble')mesh.position.y=-12+Math.sin(t*2.1+o.p)*.16;
      if(o.k==='gear'){
        const angle=t*1.8;mesh.rotation.z=angle;
        mesh.position.set(route(o.p,o.l)+1.08*Math.sin(angle),-12+1.08*(1-Math.cos(angle)),-o.p*length);
      }
    }
    for(const {mesh,x,y,i} of fall){
      mesh.visible=p>9&&p<28;
      mesh.position.x=x+Math.sin(t*1.1+i)*.75;mesh.position.y=y+Math.sin(t*.85+i)*.65;
      mesh.rotation.set(t*.37+i,t*.55+i,t*.24+i);
    }
    for(let i=0;i<flakes.length;i++){
      const f=flakes[i];f.position.set((seed(i+6)-.5)*29+Math.sin(t*.5+i)*2,base-3+(seed(i+41)*11+t*(.16+seed(i)*.42))%11,z-2-(seed(i+66)*62+t*.7)%62);
      f.rotation.set(t*.6+i,t*.4+i,t*.23+i);
    }
    renderer.render(scene,camera);
  }
  return {render,route,isContextLost:()=>contextLost};
}
