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
      void main(){vec3 d=normalize(vDirection);float h=clamp(d.y*1.6,0.,1.);
      vec3 c=mix(vec3(.98,.83,.59),vec3(.63,.75,.79),smoothstep(0.,.75,h));
      float cloud=sin(d.x*16.+sin(d.z*9.))*sin(d.y*26.+d.z*8.);
      c=mix(c,vec3(1.,.91,.72),smoothstep(.05,.65,cloud)*.32);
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
  // Separate 3D bridge parts keep perspective and parallax during lane changes.
  const bridge = new THREE.Group();
  bridge.name = 'CH02 entrance timber bridge';
  const timber = [0xb58b57, 0xc69e65, 0x9b754c, 0xd2ad76].map(color => new THREE.MeshStandardMaterial({ color, roughness: .94 }));
  const dark = new THREE.MeshStandardMaterial({ color: 0x69513a, roughness: 1 });
  function beam(w,h,d,x,y,z,material,tilt=0) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), material);
    mesh.position.set(x,y,z); mesh.rotation.z=tilt; bridge.add(mesh); return mesh;
  }
  // Plank top at y=.045, with the camera's agreed eye height unchanged.
  for(let i=0;i<28;i++) {
    const z=12-i*.48;
    beam(6.35,.085,.45,0,0,z,timber[i%4],Math.sin(i*2.1)*.002);
    for(const x of [-2.85,2.85]) beam(.035,.005,.035,x,.046,z,dark);
  }
  for(const side of [-1,1]) {
    const x=side*3.28;
    for(let i=0;i<8;i++) {
      const z=12.2-i*1.9;
      beam(.21,1.22,.23,x,.58,z,timber[(i+1)%4],side*Math.sin(i*1.7)*.025);
      beam(.27,.065,.28,x,1.21,z,timber[2]);
    }
    for(const y of [.48,.98]) beam(.12,.14,14.1,x,y,5.5,timber[1]);
  }
  scene.add(bridge);

  function resize() {
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize); resize();
  return {
    async load() {
      const gltf = await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}models/chapter2.glb`);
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
              '#include <map_fragment>\n diffuseColor.rgb = mix(vec3(0.60,0.40,0.21), diffuseColor.rgb, 0.35);');
          };
          material.needsUpdate = true;
        }
      });
      scene.add(gltf.scene);
    },
    update(state) {
      camera.position.set(state.x, 1.91, 10.6 - state.distance);
      camera.lookAt(state.x, 1.8685, .6 - state.distance);
      sky.position.copy(camera.position);
    },
    render() { renderer.render(scene, camera); },
  };
}
