import { createObstacles } from './obstacles.js';
import { createHandlebars } from './handlebars.js';
import { createFieldFences } from './fences.js';
import { createHillVillage } from './village.js';
import { createWildflowers } from './flowers.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export function createScene(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  container.append(renderer.domElement);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xd1d5bd, 100, 300);
  const camera = new THREE.PerspectiveCamera(44.5, 1, 0.1, 950);
  scene.add(camera);
  const handlebars=createHandlebars();
  camera.add(handlebars);handlebars.visible=false;
  const splash=new THREE.Group();camera.add(splash);
  const splashMaterial=new THREE.MeshBasicMaterial({color:0xb8c9b5,transparent:true,opacity:.6});
  for(let i=0;i<9;i++){
    const drop=new THREE.Mesh(new THREE.SphereGeometry(.009+(i%3)*.003,6,4),splashMaterial);
    drop.position.set(Math.sin(i*2.4)*.25,-.25+(i%3)*.04,-.6);drop.scale.y=1.6;splash.add(drop);
  }

  const bikePickup=new THREE.Group();
  bikePickup.position.set(1.7,0,.8);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.38,.035,8,32),new THREE.MeshBasicMaterial({color:0xe5bb63}));
  ring.position.y=.8;bikePickup.add(ring);
  const signCanvas=document.createElement('canvas');signCanvas.width=512;signCanvas.height=128;
  const ctx=signCanvas.getContext('2d');ctx.fillStyle='#fff0c9';ctx.fillRect(0,0,512,128);ctx.fillStyle='#57472f';ctx.font='bold 32px sans-serif';ctx.textAlign='center';ctx.fillText('自行车 · 右路按 E 获取',256,76);
  const sign=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(signCanvas),depthTest:true}));
  sign.position.y=1.55;sign.scale.set(2.4,.6,1);bikePickup.add(sign);scene.add(bikePickup);


  scene.add(new THREE.HemisphereLight(0xffefd0, 0x78815d, 2));
  const sun = new THREE.DirectionalLight(0xffdb9b, 2.1);
  sun.position.set(-30, 40, 20);
  scene.add(sun);

  // A real sky dome and independent hill silhouettes, never a complete scene image.
  const sky = new THREE.Mesh(new THREE.SphereGeometry(700, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vDirection; void main(){vDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 vDirection;
      float noise(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float smoothNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(noise(i),noise(i+vec2(1,0)),f.x),mix(noise(i+vec2(0,1)),noise(i+vec2(1,1)),f.x),f.y);}
      float wash(vec2 p){return smoothNoise(p)*.56+smoothNoise(p*2.03)*.28+smoothNoise(p*4.1)*.16;}
      void main(){vec3 d=normalize(vDirection);float h=clamp(d.y*1.6,0.,1.);
      vec3 c=mix(vec3(.98,.83,.59),vec3(.63,.75,.79),smoothstep(0.,.75,h));
      float cloud=wash(vec2(d.x*5.+d.z*2.,d.y*10.+d.z));
      c=mix(c,vec3(1.,.91,.72),smoothstep(.40,.74,cloud)*.53);
      c+=(noise(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`
  }));
  sky.frustumCulled = false;
  scene.add(sky);
  const hills = new THREE.Group();
  const colors = [0xa9bdba, 0x8fa8a2, 0x7e9988];
  for (let layer = 0; layer < 3; layer++) {
    const shape = new THREE.Shape();
    shape.moveTo(-420, -20);
    for (let i = 0; i <= 90; i++) {
      const x = -420 + i * 840 / 90;
      const y = 24 + layer * 2 + Math.sin(i * .21 + layer) * 11 + Math.sin(i * .57 + layer * 2) * 6;
      shape.lineTo(x, y);
    }
    shape.lineTo(420, -20); shape.closePath();
    const hill = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: colors[layer], fog: false }));
    hill.position.set(0, -8, -410 + layer * 55);
    hills.add(hill);
  }
  scene.add(hills);
  scene.add(createHillVillage());
  // Separate 3D bridge parts keep perspective and parallax during lane changes.
  const bridge = new THREE.Group();
  bridge.name = 'CH02 entrance timber bridge';
  // Procedural grain runs along each beam's longest local axis.
  const timber = [0xb39470,0x937754,0xc4a07a,0x80684f].map(color => {
    const m=new THREE.MeshStandardMaterial({color,roughness:1});
    m.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 woodP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n woodP=position;');
      shader.fragmentShader='varying vec3 woodP;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        float axis=woodP.x;
        float crossAxis=woodP.z;
        float grain=sin(crossAxis*120.+sin(axis*2.4)*2.+sin(axis*7.)*.35);
        float split=pow(max(0.,sin(crossAxis*68.+sin(axis*1.2))),28.);
        diffuseColor.rgb*= .83 + .12*grain - .24*split;
      `);
    };return m;
  });
  function beam(w,h,d,x,y,z,material,tilt=0) {
    const g=new THREE.BoxGeometry(w,h,d,5,1,3);
    const pos=g.attributes.position;
    for(let i=0;i<pos.count;i++){
      const px=pos.getX(i),py=pos.getY(i),pz=pos.getZ(i);
      pos.setXYZ(i,px+Math.sin(px*8+pz*3)*.018,py+Math.sin(px*3+pz*5)*.014,pz+Math.sin(px*4+pz)*.015);
    }
    g.computeVertexNormals();
    const mesh=new THREE.Mesh(g,material);mesh.position.set(x,y,z);mesh.rotation.z=tilt;bridge.add(mesh);return mesh;
  }
  for(let i=0;i<22;i++){
    const z=12-i*.62;
    const plank=beam(6.35+Math.sin(i*3)*.12,.11,.57,Math.sin(i)*.035,.005,z,timber[i%4],Math.sin(i*2.1)*.004);
    plank.rotation.y=Math.sin(i*4)*.006;
  }
  for(const side of [-1,1]){
    const x=side*3.28;
    for(let i=0;i<6;i++){
      const z=12.2-i*2.65;
      beam(.24,1.08+Math.sin(i)*.12,.25,x,.49,z,timber[(i+1)%4],side*Math.sin(i*1.7)*.055);
    }
    for(let i=0;i<5;i++)for(const y of [.38,.83]){
      const rail=beam(.13,.17,2.72,x,y+Math.sin(i)*.04,10.875-i*2.65,timber[(i+2)%4]);
      rail.rotation.x=Math.sin(i*2)*.028;
    }
  }
  const waterTime = { value: 0 };
  const waterClock = new THREE.Clock();
  const waterMaterial = new THREE.MeshStandardMaterial({color:0x72928d,roughness:.72,metalness:.03});
  waterMaterial.onBeforeCompile=shader=>{
    shader.uniforms.waterTime=waterTime;
    shader.vertexShader='varying vec2 riverUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n riverUV=uv;');
    shader.fragmentShader='uniform float waterTime; varying vec2 riverUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float flow=sin(riverUV.x*95.+riverUV.y*15.-waterTime*.42);
      float wash=sin(riverUV.y*42.+sin(riverUV.x*22.)*.7+waterTime*.25);
      float shimmer=smoothstep(.88,1.,flow)*smoothstep(.25,.85,wash);
      diffuseColor.rgb*=.94+.065*wash;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.65,.67,.45),shimmer*.23);
    `);
  };
  const water=new THREE.Mesh(new THREE.PlaneGeometry(35,15),waterMaterial);
  water.rotation.x=-Math.PI/2;water.position.set(0,-.32,5.5);scene.add(water);
  const rippleMaterial=new THREE.MeshBasicMaterial({color:0xc4d5bd,transparent:true,opacity:.28});
  for(let i=0;i<48;i++){
    const side=i%2?-1:1;const ripple=new THREE.Mesh(new THREE.PlaneGeometry(.25+(i%5)*.21,.018),rippleMaterial);
    ripple.rotation.x=-Math.PI/2;ripple.position.set(side*(3.6+(i%11)*.36),-.305,-.7+(i*1.37)%12.7);scene.add(ripple);
  }
  const bankStoneMaterials=[0x9c977f,0xaca28a,0x858c7d].map(color=>new THREE.MeshStandardMaterial({color,roughness:1}));
  for(let i=0;i<26;i++){
    const side=i%2?-1:1;
    const x=side*(3.65+(Math.sin(i*2.4)+1)*.34);
    const z=(i%3===0?11.6:-.85)+Math.sin(i*1.6)*.28;
    const stone=new THREE.Mesh(new THREE.DodecahedronGeometry(.17+(i%4)*.045,0),bankStoneMaterials[i%3]);
    stone.position.set(x,-.12,z);stone.scale.set(1.4,.65,1);stone.rotation.set(i*.4,i*.7,i*.1);scene.add(stone);
  }
  scene.add(bridge);
  for(const [x,z,w,d] of [[-7,5,7.4,6],[6.4,5.25,3.8,3.5]]){
    const bank=new THREE.Mesh(new THREE.BoxGeometry(w,.32,d),new THREE.MeshStandardMaterial({color:0x969365,roughness:1}));
    bank.position.set(x,-.17,z);scene.add(bank);
  }

  // Extend the near bank behind the bridge so the new start never sees past the terrain.
  for (const [width, color, height] of [[60,0x9a9a64,-.06],[6.35,0xc3a069,-.025]]) {
    const approach = new THREE.Mesh(new THREE.PlaneGeometry(width,24),new THREE.MeshStandardMaterial({color,roughness:1}));
    approach.rotation.x=-Math.PI/2;approach.position.set(0,height,24.5);scene.add(approach);
  }

  scene.add(createWildflowers());
  scene.add(createFieldFences());
  const encounters=createObstacles(110,1.7);scene.add(encounters);

  function resize() {
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    // Keep at least an 84-degree horizontal view in narrow split-screen windows.
    const horizontalFov = 84 * Math.PI / 180;
    camera.fov = Math.max(44.5, 2 * Math.atan(Math.tan(horizontalFov / 2) / camera.aspect) * 180 / Math.PI);
    camera.updateProjectionMatrix();
    const halfHeight=.8*Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
    handlebars.position.set(0,-halfHeight*.72,-.8);
    handlebars.scale.setScalar(Math.min(1.3,Math.max(.45,halfHeight*camera.aspect*1.25)));
  }
  window.addEventListener('resize', resize); resize();
  return {
    async load() {
      const gltf = await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}models/chapter2.glb`);
      // Recompose the entrance using actual world bounds, not mesh origins.
      gltf.scene.updateMatrixWorld(true);
      const box = new THREE.Box3(), center = new THREE.Vector3();
      const edits=[];
      gltf.scene.traverse(node=>{
        if(!node.isMesh)return;
        box.setFromObject(node);box.getCenter(center);
        if(/^Lantern/i.test(node.name)){edits.push([node,.3,2]);return;}
        const plant=/canopy|trunk|branch|cypress|grass|meadow|blade/i.test(node.name);
        const ground=/surface|ground|terrain|lane/i.test(node.name);
        if(!plant && !ground && center.x < -3.1 && center.x > -11 && center.z > -4 && center.z < 4.5 && box.max.y < 7){
          edits.push([node,.8,5]);
        }
        // Remove near-bank planting from the actual water channel, not from the land.
        if(plant && Math.abs(center.x)>3.3 && Math.abs(center.x)<18 && center.z>-1.5 && center.z<12.3)node.visible=false;
      });
      for(const [node,dx,dz] of edits){node.position.x+=dx;node.position.z+=dz;}
      gltf.scene.updateMatrixWorld(true);
      // Only soften the dirt layer; keep all original geometry and other materials.
      const treated = new Set();
      gltf.scene.traverse(node => {
        if (!node.isMesh) return;
        for (const material of [node.material].flat()) {
          if (!material || treated.has(material) || !/honey.*dirt/i.test(material.name)) continue;
          treated.add(material);
          if(material.normalMap) material.normalScale.setScalar(.12);
          material.onBeforeCompile = shader => {
            shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>',
              '#include <map_fragment>\n diffuseColor.rgb = mix(vec3(0.60,0.40,0.21), diffuseColor.rgb, 0.10);');
          };
          material.needsUpdate = true;
        }
      });
      // House finishes: broad aged pigment instead of high-frequency camouflage.
      const houseMaterials = new Set();
      gltf.scene.traverse(node => {
        if (!node.isMesh) return;
        for (const material of [node.material].flat()) {
          if (!material || houseMaterials.has(material)) continue;
          const plaster = /^Lime plaster/.test(material.name);
          const roof = /^Terracotta/.test(material.name);
          const shutter = material.name === 'Sage shutters';
          if (!plaster && !roof && !shutter) continue;
          houseMaterials.add(material);
          material.roughness = 1;
          material.metalness = 0;
          if (material.normalMap) material.normalScale.setScalar(plaster ? .07 : .18);
          const previous = material.onBeforeCompile;
          material.onBeforeCompile = shader => {
            previous.call(material, shader);
            shader.vertexShader = 'varying vec3 houseWorld;\n' + shader.vertexShader.replace('#include <begin_vertex>',
              '#include <begin_vertex>\n houseWorld=(modelMatrix*vec4(position,1.)).xyz;');
            shader.fragmentShader = 'varying vec3 houseWorld;\n' + shader.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
              float wash = sin(houseWorld.x*2.1+sin(houseWorld.y*2.))*sin(houseWorld.z*1.7+houseWorld.y*.8);
              ${plaster ? `
                vec3 cream = vec3(.80,.68,.48);
                float damp = (1.-smoothstep(.15,1.15,houseWorld.y))*.16;
                diffuseColor.rgb = mix(cream, diffuseColor.rgb, .12);
                diffuseColor.rgb *= 1.+wash*.055-damp;
              ` : roof ? `
                diffuseColor.rgb = mix(vec3(.48,.22,.105), diffuseColor.rgb, .28);
                diffuseColor.rgb *= 1.+wash*.07;
              ` : `
                diffuseColor.rgb = mix(vec3(.29,.34,.23), diffuseColor.rgb, .3);
                diffuseColor.rgb *= 1.+wash*.07;
              `}
            `);
          };
          material.needsUpdate = true;
        }
      });
      // The slender upright plants are cypress crowns, not broadleaf trunks.
      // Split their shared source materials before applying semantic palettes.
      const cypressMaterials = new Map();
      const barkMaterials = new Map();
      gltf.scene.traverse(node => {
        if (!node.isMesh) return;
        const cypress = /cypress/i.test(node.name);
        const bark = /gnarled.*trunk|forked.*branch/i.test(node.name);
        if (!cypress && !bark) return;
        const remap = material => {
          const cache = cypress ? cypressMaterials : barkMaterials;
          if (!cache.has(material)) {
            const copy = material.clone();
            copy.name = (cypress ? 'Cypress foliage ' : 'Bark timber ') + material.name;
            if (bark) {
              copy.color.set(0x977249);
              if(copy.normalMap)copy.normalScale.setScalar(.16);
            }
            cache.set(material, copy);
          }
          return cache.get(material);
        };
        node.material = Array.isArray(node.material) ? node.material.map(remap) : remap(node.material);
      });
      const plantMaterials = new Set();
      const foliagePalette = [[.26,.32,.12],[.34,.39,.18],[.40,.43,.23],[.30,.38,.24],[.45,.46,.25]];
      gltf.scene.traverse(node => {
        if (!node.isMesh) return;
        for (const material of [node.material].flat()) {
          if (!material || plantMaterials.has(material)) continue;
          const cypress = /^Cypress foliage/.test(material.name);
          const leaf = /^Foliage/.test(material.name);
          const meadow = /^Meadow/.test(material.name);
          const blade = /^Ground cover/.test(material.name);
          if (!leaf && !cypress && !meadow && !blade) continue;
          plantMaterials.add(material);
          const index = Number(material.name.match(/\d+/)?.[0] || 0) % 5;
          const color = cypress ? [.16,.26,.23] : leaf ? foliagePalette[index] : meadow ? [.35,.38,.17] : [.45,.46,.22];
          material.roughness=1;
          material.metalness=0;
          if(material.normalMap)material.normalScale.setScalar(.07);
          const previous=material.onBeforeCompile;
          material.onBeforeCompile=shader=>{
            previous.call(material,shader);
            shader.vertexShader='varying vec3 plantWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>',
              '#include <begin_vertex>\n plantWorld=(modelMatrix*vec4(position,1.)).xyz;');
            shader.fragmentShader='varying vec3 plantWorld;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
              float pigment=sin(plantWorld.x*3.+sin(plantWorld.z*2.))*sin(plantWorld.y*4.+plantWorld.z);
              vec3 olive=vec3(${color.join(',')});
              diffuseColor.rgb=mix(olive,diffuseColor.rgb,${leaf || cypress ? '.09' : '.18'});
              diffuseColor.rgb*=1.+pigment*.10;
            `);
          };
          material.needsUpdate=true;
        }
      });
      // Isolate the lantern finishes so bicycle iron and tree timber stay intact.
      const lanternMaterials = new Map();
      gltf.scene.traverse(node => {
        if (!node.isMesh || !/^Lantern/i.test(node.name)) return;
        const remap = source => {
          const glass = /glass/i.test(node.name);
          const copper = /copper cap/i.test(node.name);
          const wood = /^Timber/.test(source.name);
          const key = `${source.uuid}:${glass}:${copper}:${wood}`;
          if (!lanternMaterials.has(key)) {
            const material = source.clone();
            material.name = `Lantern finish ${glass ? 'glass' : copper ? 'cap' : wood ? 'wood' : 'iron'} ${source.name}`;
            material.roughness = glass ? .65 : .95;
            material.metalness = glass || wood ? 0 : .15;
            if (material.normalMap) material.normalScale.setScalar(.12);
            if (glass) {
              material.color.set(0xe4b86a);
              material.emissive.set(0xd8a34d);
              material.emissiveIntensity = .18;
              material.transparent = false;
              material.opacity = 1;
            }
            const pigment = glass ? [.73,.49,.22] : copper ? [.26,.16,.085] : wood ? [.34,.23,.13] : [.12,.095,.065];
            material.onBeforeCompile = shader => {
              shader.vertexShader='varying vec3 lanternWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>',
                '#include <begin_vertex>\n lanternWorld=(modelMatrix*vec4(position,1.)).xyz;');
              shader.fragmentShader='varying vec3 lanternWorld;\n'+shader.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
                float aged=sin(lanternWorld.y*7.+sin(lanternWorld.x*6.))*sin(lanternWorld.z*5.);
                diffuseColor.rgb=mix(vec3(${pigment.join(',')}),diffuseColor.rgb,${glass ? '.12' : '.25'});
                diffuseColor.rgb*=1.+aged*.12;
              `);
            };
            lanternMaterials.set(key,material);
          }
          return lanternMaterials.get(key);
        };
        node.material=Array.isArray(node.material)?node.material.map(remap):remap(node.material);
      });
      // Cut the river channel through the source ground/grass at runtime.
      // Source GLB remains intact; bank ends bound this short entrance crossing.
      const riverMaterials=new Set();
      gltf.scene.traverse(node=>{
        if(!node.isMesh)return;
        for(const material of [node.material].flat()){
          if(!material||riverMaterials.has(material))continue;
          riverMaterials.add(material);
          const prior=material.onBeforeCompile;
          material.onBeforeCompile=shader=>{
            prior.call(material,shader);
            shader.vertexShader='varying vec3 riverWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n riverWorld=(modelMatrix*vec4(position,1.)).xyz;');
            shader.fragmentShader='varying vec3 riverWorld;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
              if(riverWorld.y<.38 && abs(riverWorld.x)<18. && riverWorld.z> -1. && riverWorld.z<12. && !(riverWorld.x < -3.3 && riverWorld.z>2. && riverWorld.z<8.) && !(riverWorld.x>4.5 && riverWorld.z>3.5 && riverWorld.z<7.)) discard;`);
          };
          // Wrapped shader functions share source text but contain different closures.
          // Distinguish material programs so plaster cannot overwrite roof/foliage.
          material.customProgramCacheKey = () => `ch02-river-house-v2:${material.name}`;
          material.needsUpdate=true;
        }
      });
      scene.add(gltf.scene);
    },
    update(state) {
      encounters.children.forEach(node=>{
        const spec=node.userData.spec;if(!spec)return;
        if(spec.kind==='sheep' && state.hit.has(spec.id))node.position.x=spec.lane*1.7+(2.4-state.waitTime)*2.8;
        else if(spec.kind==='sheep')node.position.x=spec.lane*1.7;
        if(spec.kind==='rider')node.position.z=14-spec.progress/100*110-(state.elapsed||0)*.35;
      });
      splash.visible=state.slowTime>0 && state.feedback?.includes('水花');
      splash.position.y=state.slowTime>0?Math.sin(state.slowTime*4)*.04:0;
      handlebars.visible=state.vehicle==='bicycle';
      bikePickup.visible=state.vehicle==='walk' && !state.waitingForBike && state.distance<=17.6;
      handlebars.rotation.z=(state.lane*1.7-state.x)*-.035;
      const waterDelta=Math.min(waterClock.getDelta(),.05);
      if(state.running)waterTime.value+=waterDelta;
      if(state.distance===0 && !state.running)waterTime.value=0;
      camera.position.set(state.x, 1.91-(state.duckTime>0?.42:0)+(state.slowTime>0?Math.sin(state.slowTime*34)*.018:0), 14 - state.distance);
      camera.lookAt(state.x, 1.8685, 4 - state.distance);
      sky.position.copy(camera.position);
    },
    render() { renderer.render(scene, camera); },
  };
}
