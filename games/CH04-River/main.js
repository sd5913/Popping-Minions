import { createRiverAudio } from './river-audio.js';
import { createRiverMotion } from './river-motion.js';

import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';


import * as THREE from 'three';

// 01. Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color('#30394f');
scene.fog = new THREE.FogExp2('#b5b9c8', 0.006);

// 02. Camera
const camera = new THREE.PerspectiveCamera(
  65,
  window.innerWidth / window.innerHeight,
  0.1,
  500
);

camera.position.set(0, 2.8, 8);
camera.lookAt(0, 4, -35);

// 03. Renderer
const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

document.querySelector('#app').appendChild(renderer.domElement);

// 04. Lighting
const ambient = new THREE.HemisphereLight(
  '#d5dfff',
  '#b3a080',
  2.0
);
scene.add(ambient);

const sunlight = new THREE.DirectionalLight('#ffe2ac', 2.5);
sunlight.position.set(-15, 30, -20);
scene.add(sunlight);

// 05. Color palette
const palette = {
  mountainTop: '#92b0da',
  mountainBase: '#eef1fa',
  river: '#e5d7b8',
  bank: '#858e76',
  moon: '#ffe19a'
};


// 06. Living golden river

// CH04 Starlit River
// Violet crystal water V3

const waterUniforms = {
  uTime: { value: 0 },
  uNear: { value: new THREE.Color('#292D68') },
  uFar: { value: new THREE.Color('#BCCDE7') },
  uGold: { value: new THREE.Color('#B9E8F4') }
};

const waterMaterial = new THREE.ShaderMaterial({
  uniforms: waterUniforms,
  toneMapped: false,

  vertexShader: `
    varying vec3 vWorld;

    void main() {
      vec4 world = modelMatrix *
        vec4(position, 1.0);

      vWorld = world.xyz;

      gl_Position =
        projectionMatrix * viewMatrix * world;
    }
  `,

  fragmentShader: `
    uniform float uTime;
    uniform vec3 uNear;
    uniform vec3 uFar;
    uniform vec3 uGold;

    varying vec3 vWorld;

    float hash(vec2 p) {
      return fract(
        sin(dot(p, vec2(127.1, 311.7)))
        * 43758.5453
      );
    }

    float noise2D(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);

      f = f * f * (3.0 - 2.0 * f);

      return mix(
        mix(hash(i),
            hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)),
            hash(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    float waterNoise(vec2 p) {
      return noise2D(p) * 0.55
        + noise2D(p * 2.1) * 0.30
        + noise2D(p * 4.2) * 0.15;
    }

    float starLayer(
      vec2 uv,
      float density,
      float threshold,
      float seed,
      float crossShape
    ) {
      vec2 grid = uv * density;
      vec2 cell = floor(grid);
      vec2 local = fract(grid) - 0.5;

      float rnd = hash(cell + seed);

      local -= (
        vec2(
          hash(cell + seed + 12.0),
          hash(cell + seed + 37.0)
        ) - 0.5
      ) * 0.55;

      float d = length(local);

      float radius = mix(
        0.025, 0.085,
        hash(cell + seed + 8.0)
      );

      float aa = min(
        0.07,
        max(0.004, length(fwidth(grid)))
      );

      float core = 1.0 - smoothstep(
        radius, radius + aa, d
      );

      float glow = exp(-d * 10.0) * 0.32;

      float rays =
        exp(-abs(local.y) * 85.0)
          * exp(-abs(local.x) * 15.0)
        + exp(-abs(local.x) * 85.0)
          * exp(-abs(local.y) * 15.0);

      float brightness = pow(
        hash(cell + seed + 19.0), 2.5
      );

      float twinkle = 0.18 + 0.82 *
        pow(
          0.5 + 0.5 * sin(
            uTime * (0.8 + rnd * 2.5)
            + rnd * 45.0
          ), 2.0
        );

      return step(threshold, rnd)
        * (core + glow + rays * crossShape)
        * brightness * twinkle;
    }

    void main() {

      float x = vWorld.x;
      float z = vWorld.z;

      float waterDistance =
        distance(vWorld, cameraPosition);

      // Four-stage violet-to-ice-blue gradient
      float depth = smoothstep(
        3.0, 65.0, waterDistance
      );

      vec3 middleBlue =
        vec3(0.065, 0.072, 0.283);

      vec3 mistBlue =
        vec3(0.188, 0.254, 0.485);

      vec3 color;

      if (depth < 0.35) {
        color = mix(
          uNear, middleBlue,
          depth / 0.35
        );
      } else if (depth < 0.70) {
        color = mix(
          middleBlue, mistBlue,
          (depth - 0.35) / 0.35
        );
      } else {
        color = mix(
          mistBlue, uFar,
          (depth - 0.70) / 0.30
        );
      }

      // Irregular flowing crystal water
      float t = uTime * 0.28;

      vec2 uv = vec2(
        x * 0.95,
        z * 2.0
      );

      vec2 distortion = vec2(
        waterNoise(uv * 0.6 + t),
        waterNoise(uv * 0.7 - t)
      );

      vec2 flowUV =
        uv + distortion * 1.8;

      flowUV.y += t * 1.7;

      float surface =
        waterNoise(flowUV);

      float surface2 =
        waterNoise(
          flowUV * 1.35
          + vec2(t, -t * 0.6)
        );

      float fragments = smoothstep(
        0.56, 0.76, surface
      );

      float highlights = smoothstep(
        0.68, 0.85, surface
      );

      float fineGlints = smoothstep(
        0.72, 0.90, surface2
      );

      float detailFade =
        1.0 - smoothstep(
          35.0, 100.0, waterDistance
        );

      // Blue-violet shadow patches
      color *= 0.94 + surface * 0.12;

      // Broken cyan and lavender reflections
      color = mix(
        color,
        vec3(0.22, 0.48, 0.68),
        fragments * 0.12 * detailFade
      );

      color = mix(
        color,
        vec3(0.48, 0.68, 0.86),
        highlights * 0.19 * detailFade
      );

      color = mix(
        color,
        uGold,
        fineGlints * 0.13 * detailFade
      );

      // Soft pink-violet reflected light
      float lavender = waterNoise(
        vec2(x * 0.55, z * 0.9)
        + t * 0.4
      );

      color = mix(
        color,
        vec3(0.53, 0.38, 0.65),
        smoothstep(0.55, 0.82, lavender)
          * fragments * 0.18
      );

      // Sparse stars drifting in the river
      vec2 starUV = vec2(
        x + sin(z * 0.15 + t) * 0.035,
        z + uTime * 0.07
      );

      float dust = starLayer(
        starUV, 6.0, 0.88, 11.0, 0.0
      );

      float stars = starLayer(
        starUV, 2.6, 0.87, 31.0, 0.0
      );

      float brightStars = starLayer(
        starUV, 1.15, 0.92, 71.0, 0.8
      );

      float visibility =
        1.0 - smoothstep(
          20.0, 75.0, waterDistance
        );

      // Dim, deep star dust
      color += vec3(0.30, 0.52, 0.90)
        * dust * 0.55 * visibility;

      // Soft ice-blue stars
      color += vec3(0.55, 0.85, 1.0)
        * stars * 1.15 * visibility;

      // Occasional luminous cross-shaped stars
      color += vec3(0.80, 1.0, 0.96)
        * brightStars * 2.0
        * visibility;

      gl_FragColor = vec4(color, 1.0);

      #include <colorspace_fragment>
    }
  `
});

const water = new THREE.Mesh(
  new THREE.PlaneGeometry(40, 400),
  waterMaterial
);

water.rotation.x = -Math.PI / 2;
water.position.set(0, 0, -150);
scene.add(water);


// 07. Organic layered river banks

// CH04 Progressive River Widening

function shoreWidth(z, side) {

  const originalWidth = originalShoreWidth(z, side);

  const progress = 8 - z;

  // Wider river throughout the journey
  const widening =
    0.15
    + 0.15 * THREE.MathUtils.smoothstep(
      progress, 30, 55
    )
    + 0.20 * THREE.MathUtils.smoothstep(
      progress, 55, 80
    );

  // Keep the boat safely away from the banks
  const minimumWidth = 5.5;

  return Math.max(
    minimumWidth,
    originalWidth * (1 + widening)
  );
}

function originalShoreWidth(z, side) {

  // Keep the existing right riverbank
  if (side > 0) {
    return 7.0
      + Math.sin(z * 0.055 + side) * 2.8
      + Math.sin(z * 0.12 + side * 2.0) * 1.2;
  }

  // Natural asymmetric left riverbank
  const base = 7.2;

  const curve =
    Math.sin(z * 0.065 + 0.8) * 1.8
    + Math.sin(z * 0.16) * 0.65;

  // Organic peninsulas
  const foreground =
    3.8 * Math.exp(-Math.pow((z + 4) / 9, 2));

  const middle =
    3.2 * Math.exp(-Math.pow((z + 26) / 13, 2));

  const distant =
    2.5 * Math.exp(-Math.pow((z + 65) / 18, 2));

  return Math.max(
    2.8,
    base + curve - foreground - middle - distant
  );
}

function createBank(side) {
  const vertices = [];
  const colors = [];
  const indices = [];

  const rows = 240;
  const cols = 12;

  const edgeColor = new THREE.Color('#e8d6eb');
  const grassColor = new THREE.Color('#d1bce7');
  const deepColor = new THREE.Color('#bce4ce');

  for (let i = 0; i <= rows; i++) {
    const z = 30 - i * 1.5;
    const edge = shoreWidth(z, side);

    for (let j = 0; j <= cols; j++) {
      const t = j / cols;
      const x = side * (edge + t * 85);

      const height =
        0.035 +
        Math.sin(t * Math.PI / 2) * 0.9 +
        Math.sin(z * 0.09 + t * 5)
        * Math.sin(t * Math.PI) * 0.65;

      vertices.push(x, Math.max(0.06, height), z);

      let color = edgeColor.clone().lerp(
        grassColor,
        THREE.MathUtils.smoothstep(t, 0, 0.13)
      );

      color.lerp(deepColor, t * 0.65);

      colors.push(color.r, color.g, color.b);
    }
  }

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const a = i * (cols + 1) + j;
      const b = a + 1;
      const c = a + cols + 1;
      const d = c + 1;

      if (side > 0) {
        indices.push(a, b, c, b, d, c);
      } else {
        indices.push(a, c, b, b, c, d);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(vertices, 3)
  );

  geometry.setAttribute(
    'color',
    new THREE.Float32BufferAttribute(colors, 3)
  );

  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  // Organic pastel ground patches
  const material = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,

    uniforms: {
      uLavender: {
        value: new THREE.Color('#CBB6E7')
      },
      uPink: {
        value: new THREE.Color('#F3BDD5')
      },
      uMint: {
        value: new THREE.Color('#C5E8D0')
      },
      uBorder: {
        value: new THREE.Color('#A398B5')
      }
    },

    vertexShader: `
      varying vec3 vGroundPosition;

      void main() {
        vec4 world = modelMatrix *
          vec4(position, 1.0);

        vGroundPosition = world.xyz;

        gl_Position =
          projectionMatrix *
          viewMatrix * world;
      }
    `,

    fragmentShader: `
      uniform vec3 uLavender;
      uniform vec3 uPink;
      uniform vec3 uMint;
      uniform vec3 uBorder;

      varying vec3 vGroundPosition;

      void main() {
        float x = vGroundPosition.x;
        float z = vGroundPosition.z;

        // Large flowing organic regions
        float pattern =
            sin(x * 0.21 + z * 0.10)
          + 0.65 * sin(z * 0.19 - x * 0.08)
          + 0.35 * sin(x * 0.39 + z * 0.27);

        float pinkEdge = -0.35;
        float mintEdge = 0.65;

        vec3 color = uLavender;

        if (pattern < pinkEdge) {
          color = uPink;
        } else if (pattern > mintEdge) {
          color = uMint;
        }

        // Delicate boundaries between patches
        float distanceToEdge = min(
          abs(pattern - pinkEdge),
          abs(pattern - mintEdge)
        );

        // Screen-space fine ground boundaries
        float pixelWidth = max(
          fwidth(pattern), 0.00001
        );

        float line = 1.0 - smoothstep(
          pixelWidth * 0.10,
          pixelWidth * 0.65,
          distanceToEdge
        );

        color = mix(
          color, uBorder, line * 0.88
        );

        // Subtle atmospheric depth
        float haze = smoothstep(
          35.0, 180.0,
          length(cameraPosition -
            vGroundPosition)
        );

        color = mix(
          color,
          vec3(0.55, 0.65, 0.80),
          haze * 0.25
        );

        gl_FragColor = vec4(color, 1.0);

        #include <colorspace_fragment>
      }
    `
  });

  const bank = new THREE.Mesh(geometry, material);
  scene.add(bank);

  // Fine riverbank outlines V2
  const shorelinePoints = [];

  for (let i = 0; i < rows; i++) {
    const z1 = 30 - i * 1.5;
    const z2 = 30 - (i + 1) * 1.5;

    shorelinePoints.push(
      side * shoreWidth(z1, side),
      0.075,
      z1,

      side * shoreWidth(z2, side),
      0.075,
      z2
    );
  }

  const shorelineGeometry =
    new LineSegmentsGeometry();

  shorelineGeometry.setPositions(
    shorelinePoints
  );

  const shorelineMaterial = new LineMaterial({
    color: '#8195AE',
    linewidth: 1.0,
    worldUnits: false,
    transparent: true,
    opacity: 0.90,
    depthWrite: false,
    toneMapped: false
  });

  const shoreline = new LineSegments2(
    shorelineGeometry,
    shorelineMaterial
  );

  shoreline.computeLineDistances();
  shoreline.name = 'FineRiverbankOutline';

  scene.add(shoreline);
}

createBank(-1);
createBank(1);

// 08. Stylized gradient mountains
function createMountain(x, z, width, height, depth, seed) {
  const geometry = new THREE.IcosahedronGeometry(1, 12);
  const position = geometry.attributes.position;

  const colors = [];
  const mountainColors = [
    new THREE.Color('#DDAFC6'),
    new THREE.Color('#ADAACB'),
    new THREE.Color('#7999C0'),
    new THREE.Color('#416D99'),
    new THREE.Color('#234B73')
  ];

  for (let i = 0; i < position.count; i++) {
    let px = position.getX(i);
    let py = position.getY(i);
    let pz = position.getZ(i);

    const noise =
      Math.sin(px * 5 + seed) *
      Math.cos(py * 4 + seed) *
      Math.sin(pz * 3 + seed);

    const shape = 1 + noise * 0.19;

    px *= shape;
    py *= shape;
    pz *= shape;

    position.setXYZ(i, px, py, pz);

    // Pink foothills to deep blue mountain peaks
    const t = THREE.MathUtils.clamp(
      (py + 0.45) / 1.35, 0, 1
    );

    const gradientPosition = t * 4;
    const index = Math.min(
      3, Math.floor(gradientPosition)
    );

    const color = mountainColors[index]
      .clone()
      .lerp(
        mountainColors[index + 1],
        gradientPosition - index
      );

    colors.push(color.r, color.g, color.b);
  }

  geometry.setAttribute(
    'color',
    new THREE.Float32BufferAttribute(colors, 3)
  );

  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 1,
    flatShading: false
  });

  const mountain = new THREE.Mesh(geometry, material);

  mountain.scale.set(width, height, depth);
  mountain.position.set(x, height * 0.55, z);
  mountain.rotation.y = seed;

  scene.add(mountain);
}

// Left mountains
createMountain(-26, -32, 9, 11, 8, 1);
createMountain(-38, -48, 12, 19, 10, 2);
createMountain(-25, -72, 8, 29, 10, 3);
createMountain(-46, -96, 15, 24, 13, 4);
createMountain(-20, -115, 6, 19, 9, 5);

// Right mountains
createMountain(28, -38, 11, 9, 10, 6);
createMountain(42, -60, 13, 16, 12, 7);
createMountain(25, -90, 8, 23, 10, 8);
createMountain(48, -115, 15, 32, 14, 9);
createMountain(28, -145, 10, 25, 12, 10);

// Distant mountains
createMountain(-30, -170, 16, 27, 12, 11);
createMountain(40, -190, 18, 30, 15, 12);


// Layered distant horizon V1

function createHorizonLayer(
  depth, baseHeight, amplitude,
  color, ink, seed
) {
  const shape = new THREE.Shape();
  const points = [];

  const width = 440;
  const segments = 240;

  for (let i = 0; i <= segments; i++) {
    const x = -width / 2 +
      i / segments * width;

    const y = baseHeight + amplitude * (
        0.52 * Math.sin(x * 0.065 + seed)
      + 0.30 * Math.sin(x * 0.12 + seed * 2)
      + 0.18 * Math.cos(x * 0.19 + seed)
    );

    points.push(new THREE.Vector3(x, y, 0));

    if (i === 0) {
      shape.moveTo(x, y);
    } else {
      shape.lineTo(x, y);
    }
  }

  shape.lineTo(width / 2, -8);
  shape.lineTo(-width / 2, -8);
  shape.closePath();

  const mountain = new THREE.Mesh(
    new THREE.ShapeGeometry(shape),
    new THREE.MeshBasicMaterial({
      color: color,
      side: THREE.DoubleSide,
      fog: false,
      toneMapped: false
    })
  );

  mountain.position.z = depth;
  mountain.name = 'DistantHorizonLayer';

  // Ultra-fine distant mountain outlines
  const ridgePositions = [];

  for (let i = 0; i < points.length - 1; i++) {
    ridgePositions.push(
      ...points[i].toArray(),
      ...points[i + 1].toArray()
    );
  }

  const ridgeGeometry = new LineSegmentsGeometry();
  ridgeGeometry.setPositions(ridgePositions);

  const ridge = new LineSegments2(
    ridgeGeometry,
    new LineMaterial({
      color: ink,
      linewidth: 0.5,
      worldUnits: false,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      toneMapped: false
    })
  );

  ridge.position.z = 0.15;
  mountain.add(ridge);

  scene.add(mountain);
}

// Back layer: pale blue-violet
createHorizonLayer(
  -310, 24, 3.8,
  '#BBC5E7', '#899BC2', 1.2
);

// Middle layer: soft snowy white
createHorizonLayer(
  -290, 17, 2.5,
  '#F3F2FA', '#A0ACC8', 3.6
);

// Front layer: pastel blue
createHorizonLayer(
  -270, 11, 1.8,
  '#A7BDE2', '#8198BF', 5.2
);

// 09. Golden moon
const moon = new THREE.Mesh(
  new THREE.SphereGeometry(8, 48, 48),
  new THREE.MeshBasicMaterial({
    color: palette.moon,
    fog: false
  })
);

moon.position.set(10, 42, -150);
moon.scale.setScalar(1.6);
scene.add(moon);


// 09B. Paper landscape vegetation

let randomSeed = 2026;

function random() {
  randomSeed = (randomSeed * 16807) % 2147483647;
  return (randomSeed - 1) / 2147483646;
}

function range(min, max) {
  return min + random() * (max - min);
}

const barkMaterial = new THREE.MeshStandardMaterial({
  color: '#795c43',
  roughness: 1
});

const leafMaterials = [
  '#53694e',
  '#72805a',
  '#87936a',
  '#a3a477',
  '#687952'
].map(color => new THREE.MeshStandardMaterial({
  color,
  roughness: 1,
  flatShading: true
}));

const crownGeometry =
  new THREE.IcosahedronGeometry(1, 2);

function branch(parent, start, end, radius) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const direction = b.clone().sub(a);

  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(
      radius * 0.55,
      radius,
      direction.length(),
      7
    ),
    barkMaterial
  );

  mesh.position.copy(a.clone().add(b).multiplyScalar(0.5));

  mesh.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.normalize()
  );

  parent.add(mesh);
}


// Illustrated botanical assets

function makePlantTexture(type) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;

  const ctx = canvas.getContext('2d');
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  function fillShape(path, fill, stroke, width = 2.5) {
    const p = new Path2D(path);
    ctx.fillStyle = fill;
    ctx.fill(p);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke(p);
  }

  
if (type === 0) {

    // Reference-inspired illustrated cypress

    // Ivory trunk and organic roots
    fillShape(
      `M239 620
       Q247 655 239 692
       Q237 718 218 735
       Q235 741 253 730
       Q267 742 289 735
       Q273 716 272 690
       L275 620 Z`,
      '#eee4ca',
      '#8b9b88',
      2.2
    );

    // Yellow-green to turquoise gradient
    const g = ctx.createLinearGradient(0, 40, 0, 690);

    g.addColorStop(0.00, '#e8f58c');
    g.addColorStop(0.25, '#d9ef96');
    g.addColorStop(0.48, '#b5dfaa');
    g.addColorStop(0.72, '#83cfba');
    g.addColorStop(1.00, '#55b8b8');

    // Slender organic teardrop silhouette
    const crown = `
      M256 34
      Q266 53 270 76
      Q285 92 284 115
      Q301 139 298 164
      Q318 186 314 212
      Q331 234 328 259
      Q347 285 342 313
      Q358 341 353 367
      Q371 395 365 423
      Q381 454 372 482
      Q385 515 373 544
      Q376 574 355 598
      Q349 625 322 642
      Q298 667 269 668
      Q235 679 208 660
      Q180 655 165 630
      Q142 611 143 583
      Q124 560 134 530
      Q119 503 132 476
      Q121 448 136 419
      Q129 390 145 365
      Q139 336 156 311
      Q150 283 169 257
      Q164 232 184 207
      Q180 182 200 158
      Q195 137 215 113
      Q211 91 230 72
      Q239 49 256 34 Z
    `;

    fillShape(crown, g, '#668f89', 2.4);

    ctx.save();
    ctx.clip(new Path2D(crown));

    // Organic hand-drawn foliage contours
    const marks = [
      'M239 94 Q222 121 235 145 Q248 165 232 185',
      'M283 156 Q302 181 287 202 L294 220',
      'M202 229 Q184 252 200 275 Q214 292 202 311',
      'M260 240 Q247 261 260 280 Q280 298 267 322',
      'M323 291 Q340 317 322 338 Q311 354 325 375',
      'M170 365 Q154 393 176 415 Q191 432 177 451',
      'M232 350 Q214 379 237 402 Q253 423 236 448',
      'M292 410 Q315 430 300 456 Q283 475 300 493',
      'M192 481 Q173 507 196 531 Q212 550 200 574',
      'M344 503 Q360 530 338 551 Q324 568 331 587',
      'M253 528 Q233 553 253 578 Q270 600 253 623',
      'M205 615 Q224 637 245 633',
      'M287 630 Q310 626 322 608'
    ];

    ctx.strokeStyle = 'rgba(65,135,128,0.38)';
    ctx.lineWidth = 2.1;
    ctx.setLineDash([9, 3, 4, 3]);

    marks.forEach(path => {
      ctx.stroke(new Path2D(path));
    });

    ctx.setLineDash([]);

    // Subtle illustrated highlights
    const highlights = [
      [211, 280, 3],
      [226, 291, 2],
      [276, 350, 4],
      [287, 361, 2],
      [202, 412, 3],
      [215, 425, 2],
      [312, 467, 3.5],
      [253, 489, 3],
      [266, 500, 2],
      [180, 540, 2.5]
    ];

    ctx.fillStyle = 'rgba(225,255,218,0.38)';

    highlights.forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 1.4, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();

  
} else if (type === 1) {

    // Hand-drawn dark teal cypress

    // Short natural trunk
    fillShape(
      `M239 650
       L237 700
       Q236 719 218 733
       L246 731
       L257 738
       L288 732
       Q271 715 272 695
       L271 650 Z`,
      '#527b70',
      '#365f63',
      2.8
    );

    // Subtle dark teal colour variation
    const g = ctx.createLinearGradient(
      160, 100, 355, 680
    );

    g.addColorStop(0.00, '#428f91');
    g.addColorStop(0.35, '#35868a');
    g.addColorStop(0.70, '#297b81');
    g.addColorStop(1.00, '#256b74');

    // Irregular slender cypress silhouette
    const crown = `
      M255 30
      L263 48
      L266 72
      Q278 91 273 109
      L282 127
      L280 151
      Q294 171 290 193
      L301 211
      L299 239
      Q313 260 308 283
      L322 305
      L318 333
      Q334 353 329 378
      L342 400
      L338 426
      Q350 449 345 474
      L354 498
      L349 526
      Q359 549 348 572
      Q351 598 335 618
      Q330 645 307 659
      Q288 680 259 686
      Q231 684 210 669
      Q186 657 177 631
      Q162 612 165 587
      L154 564
      L160 539
      Q148 516 160 490
      L157 466
      L170 442
      L165 417
      Q179 394 176 370
      L188 347
      L185 322
      Q198 298 194 275
      L207 251
      L204 228
      Q217 204 214 184
      L225 162
      L222 141
      Q234 119 231 100
      L242 78
      L244 54
      Z
    `;

    fillShape(crown, g, '#345f69', 3.4);

    ctx.save();
    ctx.clip(new Path2D(crown));

    // Soft asymmetric foliage shadows
    ctx.fillStyle = 'rgba(22,78,88,0.12)';

    ctx.fill(new Path2D(`
      M275 100
      Q290 200 282 285
      Q318 390 306 480
      Q340 580 295 665
      L370 710
      L390 100 Z
    `));

    // Fine irregular hand-drawn foliage
    const marks = [
      'M250 82 L246 105 Q252 118 247 130',
      'M269 149 Q280 166 273 181 L277 193',
      'M235 205 Q225 222 235 241',
      'M283 257 L290 274 Q283 289 290 304',
      'M215 313 Q205 331 217 348 L212 360',
      'M253 363 Q241 380 250 399',
      'M305 398 Q315 418 305 434',
      'M193 444 L187 462 Q198 478 191 492',
      'M269 471 Q280 491 268 508',
      'M322 526 Q332 544 318 562',
      'M214 552 Q203 570 216 587',
      'M263 600 Q251 616 262 632',
      'M296 643 L286 655'
    ];

    ctx.strokeStyle = 'rgba(27,87,95,0.52)';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([6, 3, 2, 4]);

    marks.forEach(path => {
      ctx.stroke(new Path2D(path));
    });

    ctx.setLineDash([]);

    // Small organic surface details
    for (let i = 0; i < 65; i++) {
      const x = 256 + Math.sin(i * 7.13) * 95;
      const y = 110 + i * 8.4;

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 2, y + 5);
      ctx.lineTo(x + 1, y + 9);

      ctx.strokeStyle =
        'rgba(35,94,99,0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.restore();

  } else if (type === 2) {
    // Mint-green broadleaf tree V2

    const ink = '#587e76';

    // Organic ivory trunk and branching structure
    fillShape(
      `M204 735
       Q230 690 229 624
       Q226 575 190 536
       L101 427
       L121 414
       L228 515
       Q230 459 204 399
       L218 389
       L256 480
       Q276 435 280 351
       L299 354
       L285 493
       L388 402
       L402 420
       L304 548
       Q270 601 283 667
       Q286 706 315 735
       Q260 746 204 735 Z`,
      '#eee8d5',
      ink,
      2.8
    );

    // Natural bark shading
    fillShape(
      `M266 731
       Q248 667 258 604
       Q265 560 288 530
       Q274 596 282 667
       Q286 706 307 735 Z`,
      '#d5d7c4',
      'rgba(0,0,0,0)',
      0
    );

    // Smaller visible branches
    fillShape(
      `M238 560
       Q187 522 159 477
       L147 484
       Q172 537 239 584 Z`,
      '#eee8d5', ink, 2.2
    );

    fillShape(
      `M278 570
       Q335 529 358 475
       L373 482
       Q346 550 280 592 Z`,
      '#eee8d5', ink, 2.2
    );

    // Fine bark details
    ctx.strokeStyle = '#a2b1a2';
    ctx.lineWidth = 1.5;

    [
      'M246 690 Q239 666 246 645',
      'M267 610 Q267 586 279 567',
      'M211 522 Q224 539 228 552',
      'M306 521 Q323 504 330 491',
      'M258 714 L260 725'
    ].forEach(path => {
      ctx.stroke(new Path2D(path));
    });

    // Rounded, irregular cloud-like foliage
    function cloudCrown(x, y, rx, ry, color, seed) {
      const path = new Path2D();

      for (let i = 0; i <= 180; i++) {
        const a = i / 180 * Math.PI * 2;

        const r = 1
          + 0.065 * Math.sin(a * 8 + seed)
          + 0.035 * Math.sin(a * 13 + seed * 2)
          + 0.015 * Math.cos(a * 21);

        const px = x + Math.cos(a) * rx * r;
        const py = y + Math.sin(a) * ry * r;

        if (i === 0) path.moveTo(px, py);
        else path.lineTo(px, py);
      }

      path.closePath();

      ctx.fillStyle = color;
      ctx.fill(path);

      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.8;
      ctx.stroke(path);

      // Short hand-drawn foliage marks
      ctx.save();
      ctx.clip(path);
      ctx.strokeStyle = '#74aa9b';
      ctx.lineWidth = 1.7;

      for (let i = 0; i < 5; i++) {
        const a = i * 2.399 + seed;

        const px = x + Math.cos(a) * rx * 0.60;
        const py = y + Math.sin(a) * ry * 0.58;

        ctx.beginPath();
        ctx.moveTo(px - 8, py);
        ctx.quadraticCurveTo(
          px - 5, py + 7,
          px + 1, py + 3
        );
        ctx.quadraticCurveTo(
          px + 6, py + 7,
          px + 10, py
        );
        ctx.stroke();
      }

      ctx.restore();
    }

    // Back foliage: slightly darker
    cloudCrown(113, 453, 89, 65, '#7bbfab', 1);
    cloudCrown(393, 445, 86, 68, '#80c4b0', 2);
    cloudCrown(386, 292, 91, 91, '#8ed4bf', 3);

    // Main upper canopy
    cloudCrown(254, 172, 137, 118, '#9ee2ce', 4);

    // Side foliage
    cloudCrown(116, 313, 98, 105, '#99dfca', 5);
    cloudCrown(394, 342, 89, 94, '#9ce1cc', 6);

    // Foreground foliage
    cloudCrown(170, 429, 100, 88, '#a1e3cf', 7);
    cloudCrown(317, 421, 103, 93, '#a4e5d2', 8);

  } else {
    // Flowers and botanical clusters

    for (let i = 0; i < 8; i++) {
      const x = 65 + i * 54;
      const y = 230 + Math.sin(i * 2.7) * 120;

      ctx.strokeStyle = '#548e82';
      ctx.lineWidth = 8;

      ctx.beginPath();
      ctx.moveTo(x, 735);
      ctx.quadraticCurveTo(x - 30, 500, x, y);
      ctx.stroke();

      for (let j = 0; j < 3; j++) {
        const ly = 480 + j * 75;

        fillShape(
          `M${x} ${ly}
           Q${x-85} ${ly-80} ${x-70} ${ly-15}
           Q${x-35} ${ly+10} ${x} ${ly} Z`,
          '#83cbb0', '#548e82'
        );

        fillShape(
          `M${x} ${ly+35}
           Q${x+85} ${ly-45} ${x+70} ${ly+20}
           Q${x+35} ${ly+45} ${x} ${ly+35} Z`,
          '#9ad5b7', '#548e82'
        );
      }

      if (type === 3) {
        // Coral-pink flowers

        for (let j = 0; j < 5; j++) {
          const a = j * Math.PI * 2 / 5;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(a);

          ctx.beginPath();
          ctx.ellipse(0, -24, 25, 30, 0, 0, Math.PI * 2);

          ctx.fillStyle = j % 2
            ? '#f5a49a'
            : '#ef8f89';

          ctx.fill();
          ctx.strokeStyle = '#a76e78';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();
        }

        ctx.beginPath();
        ctx.arc(x, y, 13, 0, Math.PI * 2);
        ctx.fillStyle = '#b36d77';
        ctx.fill();

      } else {
        // Blue-violet flower spikes

        for (let j = 0; j < 9; j++) {
          ctx.beginPath();

          ctx.ellipse(
            x + (j % 2 ? 9 : -9),
            y + j * 24,
            9 + j * 1.6,
            17,
            0,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = j % 2
            ? '#a3b6e2'
            : '#8399d0';

          ctx.fill();
          ctx.strokeStyle = '#637cae';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(
    8, renderer.capabilities.getMaxAnisotropy()
  );

  return texture;
}

const botanicalMaterials = [0, 1, 2, 3, 4].map(type =>
  new THREE.MeshBasicMaterial({
    map: makePlantTexture(type),
    transparent: false,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    toneMapped: false
  })
);



// HD broadleaf texture
new THREE.TextureLoader().load(
  import.meta.env.BASE_URL + 'textures/trees/broadleaf-01.png',
  texture => {
    texture.colorSpace = THREE.SRGBColorSpace;

    texture.anisotropy = Math.min(
      8,
      renderer.capabilities.getMaxAnisotropy()
    );

    botanicalMaterials[2].map = texture;
    botanicalMaterials[2].alphaTest = 0.45;
    botanicalMaterials[2].needsUpdate = true;

    console.log('HD broadleaf loaded successfully');
  },
  undefined,
  error => console.error('Broadleaf texture failed:', error)
);

// HD lupine texture
new THREE.TextureLoader().load(
  import.meta.env.BASE_URL + 'textures/flowers/lupine-01.png',
  texture => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(
      8,
      renderer.capabilities.getMaxAnisotropy()
    );

    botanicalMaterials[4].map = texture;
    botanicalMaterials[4].alphaTest = 0.45;
    botanicalMaterials[4].needsUpdate = true;

    console.log('HD lupine loaded successfully');
  },
  undefined,
  error => console.error('Lupine texture failed:', error)
);


// HD poppy texture
new THREE.TextureLoader().load(
  import.meta.env.BASE_URL + 'textures/flowers/poppy-01.png',
  texture => {
    texture.colorSpace = THREE.SRGBColorSpace;

    texture.anisotropy = Math.min(
      8,
      renderer.capabilities.getMaxAnisotropy()
    );

    botanicalMaterials[3].map = texture;
    botanicalMaterials[3].alphaTest = 0.45;
    botanicalMaterials[3].needsUpdate = true;

    console.log('HD poppy loaded successfully');
  },
  undefined,
  error => console.error('Poppy texture failed:', error)
);

const botanicalGeometry =
  new THREE.PlaneGeometry(1, 1);

function placeBotanical(x, z, height, type) {
  // Poppy size adjustment
  if (type === 3) {
    height *= 1.05;
  }

  // Lupine size adjustment
  if (type === 4) {
    height *= 1.35;
  }

  const group = new THREE.Group();

  const width = height * (
    type === 1 ? 0.60 :
    type === 2 ? (1202 / 1309) :
    type === 4 ? 1.5 : type >= 3 ? 1.1 : 0.67
  );

  // Broadleaf trees use a single camera-facing plane.
  // Other plants retain their original crossed planes.

  for (let i = 0; i < (type === 2 ? 1 : 2); i++) {
    const plant = new THREE.Mesh(
      botanicalGeometry,
      botanicalMaterials[type]
    );

    plant.scale.set(width, height, 1);
    plant.position.y = height / 2;
    plant.rotation.y = i * Math.PI / 2;

    group.add(plant);
  }

  group.position.set(x, 0.35, z);
  group.rotation.y = range(-0.2, 0.2);

  if (type === 2) {
    group.userData.broadleafBillboard = true;
  }

  scene.add(group);
}


// Irregular tree groups

for (let i = 0; i < 85; i++) {
  const side = i % 2 === 0 ? -1 : 1;

  const z = range(-175, 10);

  const x = side * (
    shoreWidth(z, side) + range(2.5, 21)
  );

  // CH04 Refined Tree Distribution
  const treeRandom = random();
  const type = Math.floor(treeRandom * 3);

  const height = type === 1
    ? range(6, 11)
    : range(5.5, 11.5);

  // Replace 70% of broadleaf trees with gradient cypress
  const finalType =
    type === 2 && treeRandom < 0.90
      ? 0
      : type;

  placeBotanical(x, z, height, finalType);
}




// Adjust nearest left broadleaf tree
{
  camera.updateMatrixWorld(true);
  scene.updateMatrixWorld(true);

  const candidates = [];

  for (const tree of scene.children) {
    if (!tree.userData.broadleafBillboard) continue;
    if (tree.position.x >= 0) continue;

    const plant = tree.children[0];
    if (!plant) continue;

    const height = plant.scale.y;

    const top = tree.position.clone();
    top.y += height;

    const bottom = tree.position.clone();

    top.project(camera);
    bottom.project(camera);

    const screenHeight = top.y - bottom.y;

    if (
      top.z > -1 && top.z < 1 &&
      top.x > -1.65 && top.x < -0.60 &&
      screenHeight > 0
    ) {
      candidates.push({
        tree,
        screenHeight
      });
    }
  }

  candidates.sort(
    (a, b) => b.screenHeight - a.screenHeight
  );

  if (candidates.length > 0) {
    const tree = candidates[0].tree;

    tree.scale.setScalar(0.72);

    console.log(
      'Left foreground tree resized to 72%',
      tree.position
    );
  } else {
    console.warn('No matching foreground tree found');
  }
}

// Flower beds near the river

const replacementCrystalPositions = [];

for (let i = 0; i < 240; i++) {
  const side = i % 2 === 0 ? -1 : 1;

  const z = range(-155, 10);

  const x = side * (
    shoreWidth(z, side) + range(1.0, 12)
  );

  const flowerRandom = random();
  const type = flowerRandom > 0.45 ? 3 : 4;
  const height = range(1.2, 2.4);

  // Replace approximately 80% of red flowers
  if (type === 3 && flowerRandom < 0.89) {

    replacementCrystalPositions.push({
      x,
      z,
      size: height * 0.85
    });

    // Preserve the original random sequence
    range(-0.2, 0.2);

  } else {

    placeBotanical(x, z, height, type);

  }
}

// Decorative rocks

const rockGeometry =
  new THREE.IcosahedronGeometry(1, 2);

const rockMaterials = [
  '#a9aa92',
  '#b8b29a',
  '#929b88',
  '#c2b69d'
].map(color => new THREE.MeshStandardMaterial({
  color,
  roughness: 1,
  flatShading: true
}));

function createRock(x, z, size) {
  const rock = new THREE.Mesh(
    rockGeometry,
    rockMaterials[
      Math.floor(random() * rockMaterials.length)
    ]
  );

  rock.position.set(x, size * 0.32 + 0.15, z);

  rock.scale.set(
    size * range(0.9, 1.5),
    size * range(0.45, 0.8),
    size * range(0.7, 1.2)
  );

  rock.rotation.set(
    range(-0.2, 0.2),
    range(0, Math.PI),
    range(-0.2, 0.2)
  );

  scene.add(rock);
}

for (let i = 0; i < 70; i++) {
  const side = i % 2 === 0 ? -1 : 1;
  const z = range(-165, 12);

  const x = side * (
    shoreWidth(z, side) + range(0.8, 6)
  );

  createRock(x, z, range(0.3, 1.1));
}


// Low shrubs

for (let i = 0; i < 18; i++) {
  const side = i % 2 === 0 ? -1 : 1;
  const z = range(-170, 10);

  const x = side * (
    shoreWidth(z, side) + range(1, 7)
  );

  const shrub = new THREE.Mesh(
    crownGeometry,
    leafMaterials[
      Math.floor(random() * leafMaterials.length)
    ]
  );

  shrub.position.set(x, 0.55, z);

  shrub.scale.set(
    range(0.5, 1.3),
    range(0.4, 0.8),
    range(0.5, 1.3)
  );

  scene.add(shrub);
}



// HD illustrated grass tufts

const grassTexture = new THREE.TextureLoader().load(
  import.meta.env.BASE_URL + 'textures/grass/grass-01.png'
);

grassTexture.colorSpace = THREE.SRGBColorSpace;
grassTexture.anisotropy = Math.min(
  8, renderer.capabilities.getMaxAnisotropy()
);

const grassMaterial = new THREE.MeshBasicMaterial({
  map: grassTexture,
  color: '#ffffff',
  transparent: false,
  alphaTest: 0.4,
  side: THREE.DoubleSide,
  toneMapped: false
});

const grassGeometry = new THREE.PlaneGeometry(1, 1);

let grassIndex = 0;

function createGrass(x, z) {
  // Preserve the original random sequence.
  for (let i = 0; i < 7; i++) {
    range(0, Math.PI * 2);
    range(0.35, 1.05);
    range(0.12, 0.55);
  }

  const angle = range(0, Math.PI * 2);
  const index = grassIndex++;

  // Keep 2 out of every 5 original positions.
  if (index % 5 !== 0 && index % 5 !== 1) return;

  const height = 0.45 + 0.30 * (
    0.5 + 0.5 * Math.sin(index * 2.399)
  );

  const width = height * 1.15;

  const group = new THREE.Group();

  for (let i = 0; i < 2; i++) {
    const grass = new THREE.Mesh(
      grassGeometry,
      grassMaterial
    );

    grass.scale.set(width, height, 1);
    grass.position.y = height / 2 - height * 0.18;
    grass.rotation.y = i * Math.PI / 2;

    group.add(grass);
  }

  group.position.set(x, 0.22, z);
  group.rotation.y = Math.sin(angle) * 0.3;

  scene.add(group);
}

for (let i = 0; i < 160; i++) {
  const side = i % 2 === 0 ? -1 : 1;
  const z = range(-150, 12);

  createGrass(
    side * (shoreWidth(z, side) + range(0.3, 1.8)),
    z
  );
}

// 09C. Illustrated rendering style

// 1. Gradient night sky

const skyCanvas = document.createElement('canvas');
skyCanvas.width = 2048;
skyCanvas.height = 1024;

const skyCtx = skyCanvas.getContext('2d');

const skyGradient = skyCtx.createLinearGradient(
  0, 0, 0, 1024
);

skyGradient.addColorStop(0.00, '#3075AD');
skyGradient.addColorStop(0.15, '#6893C5');
skyGradient.addColorStop(0.28, '#A1A9D0');
skyGradient.addColorStop(0.39, '#D4B2CA');
skyGradient.addColorStop(0.52, '#EDB4C0');
skyGradient.addColorStop(1.00, '#EDB4C0');

skyCtx.fillStyle = skyGradient;
skyCtx.fillRect(0, 0, 2048, 1024);

// Small illustrated stars

let starSeed = 12345;

function starRandom() {
  starSeed = (starSeed * 16807) % 2147483647;
  return starSeed / 2147483647;
}

for (let i = 0; i < 1100; i++) {
  const x = starRandom() * 2048;
  const y = starRandom() * 620;
  const r = 0.4 + starRandom() * 1.6;

  skyCtx.globalAlpha = 0.25 + starRandom() * 0.65;
  skyCtx.fillStyle = '#fff8e8';

  skyCtx.beginPath();
  skyCtx.arc(x, y, r, 0, Math.PI * 2);
  skyCtx.fill();

  if (i % 45 === 0) {
    skyCtx.fillRect(x - 5, y - 0.5, 10, 1);
    skyCtx.fillRect(x - 0.5, y - 5, 1, 10);
  }
}

skyCtx.globalAlpha = 1;

const skyTexture = new THREE.CanvasTexture(skyCanvas);
skyTexture.colorSpace = THREE.SRGBColorSpace;

scene.background = skyTexture;
scene.fog = new THREE.FogExp2('#d4e0f3', 0.0055);


// 2. Soft cel-shading gradient

const toonGradient = new THREE.DataTexture(
  new Uint8Array([125, 175, 220, 255]),
  4,
  1,
  THREE.RedFormat
);

toonGradient.minFilter = THREE.NearestFilter;
toonGradient.magFilter = THREE.NearestFilter;
toonGradient.generateMipmaps = false;
toonGradient.needsUpdate = true;


// 3. Illustrated vegetation palette

const illustratedLeaves = [
  '#397f82',
  '#65a99d',
  '#91c6ad',
  '#c5dba0',
  '#589c91'
];

leafMaterials.forEach((material, i) => {
  material.color.set(
    illustratedLeaves[i % illustratedLeaves.length]
  );
});

barkMaterial.color.set('#806c75');

const illustratedRocks = [
  '#a5b7d2',
  '#c0cde0',
  '#8fa8c6',
  '#d1cddd'
];

rockMaterials.forEach((material, i) => {
  material.color.set(
    illustratedRocks[i % illustratedRocks.length]
  );
});

grassMaterial.color.set('#ffffff');


// 4. Convert standard materials to toon materials

const toonCache = new Map();
const outlineTargets = [];

scene.traverse(object => {
  if (!object.isMesh) return;

  const oldMaterial = object.material;

  if (!oldMaterial ||
      Array.isArray(oldMaterial) ||
      !oldMaterial.isMeshStandardMaterial) return;

  if (!toonCache.has(oldMaterial)) {
    const material = new THREE.MeshToonMaterial({
      color: oldMaterial.color.clone(),
      gradientMap: toonGradient,
      vertexColors: oldMaterial.vertexColors,
      side: oldMaterial.side,
      transparent: oldMaterial.transparent,
      opacity: oldMaterial.opacity,
      map: oldMaterial.map
    });

    toonCache.set(oldMaterial, material);
  }

  object.material = toonCache.get(oldMaterial);

  // Add outlines to selected solid objects,
  // rather than every small leaf and grass blade.

  if (
    object.geometry.type === 'IcosahedronGeometry' &&
    !leafMaterials.includes(oldMaterial)
  ) {
    outlineTargets.push(object);
  }
});


// 5. Subtle silhouette outlines

const inkMaterial = new THREE.MeshBasicMaterial({
  color: '#4c506d',
  side: THREE.BackSide,
  transparent: true,
  opacity: 0.72
});

outlineTargets.forEach(object => {
  const outline = new THREE.Mesh(
    object.geometry,
    inkMaterial
  );

  outline.scale.setScalar(1.008);
  object.add(outline);
});


// 6. Softer illustrated lighting

scene.traverse(object => {
  if (object.isAmbientLight) {
    object.color.set('#e6e7ff');
    object.intensity = 1.1;
  }

  if (object.isHemisphereLight) {
    object.color.set('#e0e8ff');
    object.groundColor.set('#b5b5d0');
    object.intensity = 1.5;
  }

  if (object.isDirectionalLight) {
    object.color.set('#fff1db');
    object.intensity = 1.2;
  }
});


// 7. Pastel river palette

waterUniforms.uNear.value.set('#292D68');
waterUniforms.uFar.value.set('#BCCDE7');
waterUniforms.uGold.value.set('#B9E8F4');

moon.material = new THREE.MeshBasicMaterial({
  color: '#fff0b3',
  fog: false
});



// 09D. Crystal clusters

const crystalPalette = [
  '#c8f1f5',
  '#a3dce9',
  '#86c6de',
  '#d5e9fa',
  '#b9b9ed',
  '#e5f8ff'
];

const crystalInk = new THREE.LineBasicMaterial({
  color: '#638da7',
  transparent: true,
  opacity: 0.72
});


// Crystal fine outline system

const crystalOutlineStyle = {
  outerWidth: 1.1,
  innerWidth: 0.75,
  outerColor: '#506875',
  innerColor: '#779cae'
};

const crystalOuterMaterial = new LineMaterial({
  color: crystalOutlineStyle.outerColor,
  linewidth: crystalOutlineStyle.outerWidth,
  worldUnits: false,
  transparent: true,
  opacity: 0.85,
  depthWrite: false,
  toneMapped: false
});

const crystalInnerMaterial = new LineMaterial({
  color: crystalOutlineStyle.innerColor,
  linewidth: crystalOutlineStyle.innerWidth,
  worldUnits: false,
  transparent: true,
  opacity: 0.75,
  depthWrite: false,
  toneMapped: false
});

function addCrystalLines(parent, points, material) {
  const geometry = new LineSegmentsGeometry();
  geometry.setPositions(points);

  const lines = new LineSegments2(
    geometry,
    material
  );

  lines.computeLineDistances();
  parent.add(lines);

  return lines;
}

function createCrystal(radius, height) {
  const vertices = [];
  const colors = [];
  const sides = 6;

  function triangle(a, b, c, color) {
    vertices.push(...a, ...b, ...c);
    const col = new THREE.Color(color);

    for (let i = 0; i < 3; i++) {
      colors.push(col.r, col.g, col.b);
    }
  }

  for (let i = 0; i < sides; i++) {
    const a = i * Math.PI * 2 / sides;
    const b = (i + 1) * Math.PI * 2 / sides;

    const bottomA = [
      Math.cos(a) * radius * 0.72,
      0,
      Math.sin(a) * radius * 0.72
    ];

    const bottomB = [
      Math.cos(b) * radius * 0.72,
      0,
      Math.sin(b) * radius * 0.72
    ];

    const topA = [
      Math.cos(a) * radius,
      height * 0.72,
      Math.sin(a) * radius
    ];

    const topB = [
      Math.cos(b) * radius,
      height * 0.72,
      Math.sin(b) * radius
    ];

    const tip = [radius * 0.12, height, 0];

    const color = crystalPalette[i];

    triangle(bottomA, topA, bottomB, color);
    triangle(bottomB, topA, topB, color);

    triangle(
      topA, tip, topB,
      crystalPalette[(i + 3) % sides]
    );
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(vertices, 3)
  );

  geometry.setAttribute(
    'color',
    new THREE.Float32BufferAttribute(colors, 3)
  );

  geometry.computeVertexNormals();

  const material = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    toneMapped: false
  });

  const crystal = new THREE.Mesh(geometry, material);


  // Fine structural edges
  const edgeGeometry = new THREE.EdgesGeometry(
    geometry, 18
  );

  addCrystalLines(
    crystal,
    Array.from(
      edgeGeometry.attributes.position.array
    ),
    crystalInnerMaterial
  );

  edgeGeometry.dispose();

  // View-dependent silhouette edges
  const faces = [];
  const edgeMap = new Map();

  function pointKey(v) {
    return v.map(n => n.toFixed(6)).join(',');
  }

  for (let i = 0; i < vertices.length; i += 9) {
    const a = vertices.slice(i, i + 3);
    const b = vertices.slice(i + 3, i + 6);
    const c = vertices.slice(i + 6, i + 9);

    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const vc = new THREE.Vector3(...c);

    const normal = vb.clone().sub(va)
      .cross(vc.clone().sub(va))
      .normalize();

    const center = va.clone().add(vb)
      .add(vc).divideScalar(3);

    const face = { normal, center };
    faces.push(face);

    for (const [p1, p2] of [
      [a, b], [b, c], [c, a]
    ]) {
      const key = [
        pointKey(p1), pointKey(p2)
      ].sort().join('|');

      if (!edgeMap.has(key)) {
        edgeMap.set(key, {
          a: p1, b: p2, faces: []
        });
      }

      edgeMap.get(key).faces.push(face);
    }
  }

  const outline = addCrystalLines(
    crystal,
    [0, 0, 0, 0, 0, 0],
    crystalOuterMaterial
  );

  outline.frustumCulled = false;
  outline.renderOrder = 2;

  const localCamera = new THREE.Vector3();
  const cameraWorld = new THREE.Vector3();
  const direction = new THREE.Vector3();

  let previousSignature = '';

  outline.onBeforeRender = function () {
    camera.getWorldPosition(cameraWorld);

    localCamera.copy(cameraWorld);
    crystal.worldToLocal(localCamera);

    const points = [];
    const signature = [];

    let index = 0;

    for (const edge of edgeMap.values()) {
      const signs = edge.faces.map(face =>
        face.normal.dot(
          direction.copy(localCamera)
            .sub(face.center)
        ) > 0
      );

      const silhouette =
        signs.length === 1 ||
        signs.some(Boolean) &&
        signs.some(v => !v);

      if (silhouette) {
        points.push(...edge.a, ...edge.b);
        signature.push(index);
      }

      index++;
    }

    const key = signature.join(',');

    if (key !== previousSignature) {
      const next = new LineSegmentsGeometry();

      next.setPositions(
        points.length
          ? points
          : [0, 0, 0, 0, 0, 0]
      );

      const previous = outline.geometry;
      outline.geometry = next;
      previous.dispose();

      previousSignature = key;
    }
  };


  return crystal;
}

function createCrystalCluster(x, z, size) {
  size *= 0.65;
  const group = new THREE.Group();
  group.userData.isCrystalCluster = true;
  group.userData.crystalSize = size;

  const center = createCrystal(
    size * 0.24,
    size * 1.55
  );

  group.add(center);

  for (let i = 0; i < 5; i++) {
    const angle = i * Math.PI * 2 / 5;
    const height = size * range(0.55, 1.15);

    const crystal = createCrystal(
      size * range(0.13, 0.23),
      height
    );

    crystal.position.set(
      Math.cos(angle) * size * 0.35,
      0,
      Math.sin(angle) * size * 0.35
    );

    crystal.rotation.z = -Math.cos(angle) * 0.28;
    crystal.rotation.x = Math.sin(angle) * 0.28;

    group.add(crystal);
  }

  group.position.set(x, 0.18, z);
  group.rotation.y = range(0, Math.PI * 2);

  scene.add(group);
}

// Crystal groups along both river banks

for (let i = 0; i < 65; i++) {
  const side = i % 2 === 0 ? -1 : 1;
  const z = range(-155, 10);

  const x = side * (
    shoreWidth(z, side) + range(1.2, 7.5)
  );

  createCrystalCluster(
    x, z, range(0.65, 1.65)
  );
}

// Larger foreground crystal clusters

for (const z of [-5, -16, -28]) {
  for (const side of [-1, 1]) {
    createCrystalCluster(
      side * (shoreWidth(z, side) + 2.0),
      z,
      range(1.8, 2.5)
    );
  }
}


// Spatial layering V1
{
  const formations = [
    // Foreground
    [-1, -5, 2.8, 3.4, 2.5, 3.0],
    [ 1, -9, 3.5, 3.8, 2.8, 3.5],

    // Middle foreground
    [-1, -19, 4.5, 4.8, 4.0, 3.5],
    [ 1, -27, 5.0, 5.5, 4.8, 4.0],

    // Middle landscape
    [-1, -43, 6.0, 5.5, 7.0, 4.5],
    [ 1, -55, 6.5, 6.0, 8.5, 5.0],

    // Distant landscape
    [-1, -88, 7.0, 7.0, 11.0, 6.0],
    [ 1, -108, 8.0, 8.0, 13.0, 7.0]
  ];

  formations.forEach(
    ([side, z, offset, w, h, d], index) => {

      const x = side * (
        shoreWidth(z, side) + offset + w
      );

      // Abandoned train landmark
      if (index === 0) {
        const trainTexture = new THREE.TextureLoader().load(
          import.meta.env.BASE_URL +
          'textures/vehicles/train-01.png'
        );

        trainTexture.colorSpace = THREE.SRGBColorSpace;

        trainTexture.anisotropy = Math.min(
          8,
          renderer.capabilities.getMaxAnisotropy()
        );

        const trainMaterial = new THREE.MeshBasicMaterial({
          map: trainTexture,
          color: '#ffffff',
          transparent: false,
          alphaTest: 0.4,
          side: THREE.DoubleSide,
          toneMapped: false
        });

        const trainWidth = 9.5;
        const trainHeight = trainWidth / 2;

        const train = new THREE.Mesh(
          new THREE.PlaneGeometry(
            trainWidth,
            trainHeight
          ),
          trainMaterial
        );

        train.position.set(
          x,
          trainHeight / 2 - 0.15,
          z
        );

        train.rotation.y = Math.atan2(
          camera.position.x - x,
          camera.position.z - z
        );

        train.name = 'AbandonedTrain';

        scene.add(train);

        return;
      }

      createMountain(
        x, z, w, h, d, 30 + index
      );

      const rock = scene.children[
        scene.children.length - 1
      ];

      rock.material = new THREE.MeshToonMaterial({
        vertexColors: true,
        gradientMap: toonGradient
      });

      const outline = new THREE.Mesh(
        rock.geometry,
        inkMaterial
      );

      outline.scale.setScalar(1.008);
      rock.add(outline);

      rock.position.y = h * 0.42;
    }
  );

  // Smaller companion rocks
  for (const [side, z, offset, size] of [
    [-1, -8, 2.0, 1.5],
    [-1, -22, 2.8, 2.0],
    [ 1, -15, 2.5, 1.7],
    [ 1, -35, 3.0, 2.3],
    [-1, -62, 3.5, 2.8],
    [ 1, -78, 4.0, 2.5]
  ]) {
    createRock(
      side * (shoreWidth(z, side) + offset + size * 1.5),
      z,
      size
    );

    const rock = scene.children[
      scene.children.length - 1
    ];

    rock.material =
      toonCache.get(rock.material) || rock.material;
  }
}



// Resize only the identified foreground tree
{
  const trees = scene.children.filter(
    object =>
      object.userData.broadleafBillboard &&
      object.position.x < 0
  );

  const tree9 = trees[8];

  if (tree9) {
    tree9.scale.multiplyScalar(0.70);
    console.log(
      'Tree 9 resized successfully',
      tree9.position.toArray(),
      tree9.scale.toArray()
    );
  } else {
    console.warn('Tree 9 not found');
  }
}



// 09E. First-person paper boat

const paperBoat = new THREE.Group();
paperBoat.name = 'PlayerPaperBoat';

const boatInk = new THREE.LineBasicMaterial({
  color: '#665b7d',
  transparent: true,
  opacity: 0.95,
  toneMapped: false,
  fog: false
});

function boatFace(points, color) {
  const vertices = [];

  for (let i = 1; i < points.length - 1; i++) {
    vertices.push(
      ...points[0],
      ...points[i],
      ...points[i + 1]
    );
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(vertices, 3)
  );

  geometry.computeVertexNormals();

  const material = new THREE.MeshBasicMaterial({
    color,
    side: THREE.DoubleSide,
    toneMapped: false,
    fog: false,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1
  });

  paperBoat.add(
    new THREE.Mesh(geometry, material)
  );
}

function boatLine(points) {
  const geometry = new THREE.BufferGeometry()
    .setFromPoints(
      points.map(p => new THREE.Vector3(...p))
    );

  paperBoat.add(
    new THREE.Line(geometry, boatInk)
  );
}

// Bow and side walls

const tip = [0, 0.48, -3.2];

const leftRim = [-1.15, 0.28, -1.4];
const rightRim = [1.15, 0.28, -1.4];

const leftBack = [-1.45, 0.20, 0.9];
const rightBack = [1.45, 0.20, 0.9];

const frontFloor = [0, -0.25, -2.65];

const leftFloor = [-0.68, -0.28, -1.3];
const rightFloor = [0.68, -0.28, -1.3];

const leftRearFloor = [-0.95, -0.28, 0.9];
const rightRearFloor = [0.95, -0.28, 0.9];

// Interior floor

boatFace([
  frontFloor,
  leftFloor,
  leftRearFloor,
  rightRearFloor,
  rightFloor
], '#d8c8e5');

// Left paper wall

boatFace([
  tip, leftRim, leftFloor, frontFloor
], '#fff0d8');

boatFace([
  leftRim, leftBack,
  leftRearFloor, leftFloor
], '#efd6df');

// Right paper wall

boatFace([
  tip, rightRim, rightFloor, frontFloor
], '#e7d3e3');

boatFace([
  rightRim, rightBack,
  rightRearFloor, rightFloor
], '#cbbbe1');

// Low central origami fold

const foldTop = [0, 0.38, -2.35];
const foldLeft = [-0.60, -0.12, 0.15];
const foldRight = [0.60, -0.12, 0.15];
const foldCenter = [0, 0.05, 0.15];

boatFace([
  foldTop, foldLeft, foldCenter
], '#fff3df');

boatFace([
  foldTop, foldCenter, foldRight
], '#e4c9da');

boatFace([
  foldLeft, foldCenter, foldRight
], '#cdb9df');

// Folded paper edges

boatLine([
  leftBack, leftRim, tip,
  rightRim, rightBack
]);

boatLine([
  leftRearFloor, leftFloor,
  frontFloor, rightFloor,
  rightRearFloor
]);

boatLine([leftRim, leftFloor]);
boatLine([rightRim, rightFloor]);

boatLine([
  foldLeft, foldTop,
  foldRight, foldCenter, foldLeft
]);

boatLine([foldTop, foldCenter]);

// First-person placement

paperBoat.position.set(0, -2.35, -3.0);
paperBoat.scale.set(1.19, 0.51, 0.85);

camera.add(paperBoat);
scene.add(camera);

// 10. Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
});


// CH04 Gameplay Controller

const riverGame = {
  lane: 1,
  lanes: [-2.6, 0, 2.6],
  distance: 0,
  speed: 2.0,
  paused: false,
  finished: false,
  mode: 'DRIFT',
  lastPaddle: -Infinity,
  lastFrame: null,
  elapsed: 0,
  tilt: 0
};

const riverStartCamera = camera.position.clone();
const riverStartBoat = paperBoat.position.clone();
const riverStartRotation = paperBoat.rotation.clone();

const riverHUD = document.createElement('div');

Object.assign(riverHUD.style, {
  position: 'fixed',
  right: '28px',
  top: '28px',
  color: '#fff0d8',
  fontFamily: 'Arial, sans-serif',
  fontSize: '12px',
  letterSpacing: '2px',
  lineHeight: '2',
  textAlign: 'right',
  pointerEvents: 'none',
  zIndex: '100'
});

document.body.appendChild(riverHUD);
riverHUD.style.display = 'none';

function resetRiverDemo() {
  riverGame.lane = 1;
  riverGame.distance = 0;
  riverGame.elapsed = 0;
  riverGame.lastPaddle = -Infinity;
  riverGame.paused = false;
  riverGame.finished = false;
  riverGame.mode = 'DRIFT';
  riverGame.tilt = 0;
  camera.position.copy(riverStartCamera);
  paperBoat.position.copy(riverStartBoat);
  paperBoat.rotation.copy(riverStartRotation);
}


// CH04 Shared Motion Controller

let riverManualPaused = false;
let riverMotionPaused = false;

const riverPauseButton =
  document.createElement('button');

riverPauseButton.id = 'ch04-pause-toggle';
riverPauseButton.type = 'button';

riverPauseButton.style.cssText = `
  position:fixed;
  top:24px;
  right:24px;
  width:32px;
  height:38px;
  padding:0;
  display:flex;
  align-items:center;
  justify-content:center;
  border:1px solid rgba(235,225,210,.4);
  border-radius:5px;
  background:rgba(25,35,55,.78);
  color:#f4e7d3;
  font-size:16px;
  cursor:pointer;
  z-index:160;
`;

riverPauseButton.textContent = 'Ⅱ';
riverPauseButton.title = 'Pause';
riverPauseButton.setAttribute('aria-label', 'Pause');

document.body.appendChild(riverPauseButton);

function syncRiverPause() {
  riverGame.paused =
    riverManualPaused || riverMotionPaused;

  riverPauseButton.textContent =
    riverManualPaused ? '▶' : 'Ⅱ';

  riverPauseButton.title =
    riverManualPaused ? 'Resume' : 'Pause';

  riverPauseButton.setAttribute(
    'aria-label',
    riverManualPaused ? 'Resume' : 'Pause'
  );

  riverPauseButton.setAttribute(
    'aria-pressed',
    String(riverManualPaused)
  );
}

function toggleRiverPause() {
  if (riverGame.finished) return;

  riverManualPaused = !riverManualPaused;
  syncRiverPause();
}

riverPauseButton.addEventListener(
  'click', toggleRiverPause
);

function performRiverPaddle(direction, cooldown = 0.25) {
  if (
    riverGame.paused ||
    riverGame.finished ||
    riverGame.distance >= 125
  ) return false;

  if (
    riverGame.elapsed - riverGame.lastPaddle < cooldown
  ) return false;

  riverGame.lane = THREE.MathUtils.clamp(
    riverGame.lane + direction, 0, 2
  );

  riverGame.lastPaddle = riverGame.elapsed;
  riverAudio.playPaddle();
  riverGame.tilt = -direction * 0.055;
  riverGame.mode = 'PADDLE';

  return true;
}

const riverMotion = createRiverMotion({
  onPaddle: direction =>
    performRiverPaddle(direction, 0.25),

  onPause: paused => {
    riverMotionPaused = paused;
    syncRiverPause();
  }
});

window.addEventListener('keydown', event => {
  const key = event.key.toLowerCase();

  if (['arrowleft', 'arrowright', 'a', 'd',
       'escape', 'r'].includes(key)) {
    event.preventDefault();
  }

  if (event.repeat) return;

  if (key === 'escape') {
    toggleRiverPause();
    return;
  }

  if (key === 'r') {
    resetRiverDemo();
    resetRiverObstacles();
    resetRiverLotus();
    resetRiverVortices();
    resetRiverCurrents();
    resetBoatWake();
    resetFoxTraveler();
    resetFoxDialogue();
    resetM07Memory();
    resetM08Memory();
    resetRiverNarrativeSpeed();
    resetRiverEnding();
    riverManualPaused = false;
    riverMotion.reset();
    syncRiverPause();
    return;
  }

  if (
    riverGame.paused ||
    riverGame.finished ||
    riverGame.distance >= 125
  ) return;

  let direction = 0;

  if (key === 'arrowleft' || key === 'a') {
    direction = -1;
  }

  if (key === 'arrowright' || key === 'd') {
    direction = 1;
  }

  if (direction !== 0) {
    performRiverPaddle(direction, 0.45);
  }
});

function updateRiverGameplay(time) {
  const dt = riverGame.lastFrame === null
    ? 0
    : Math.min(
        (time - riverGame.lastFrame) / 1000,
        0.05
      );

  riverGame.lastFrame = time;

  if (!riverGame.paused && !riverGame.finished) {
    riverGame.elapsed += dt;

    const drifting =
      riverGame.elapsed - riverGame.lastPaddle >= 1.5 &&
      !riverMotion.handsRaised();

    riverGame.mode = drifting ? 'DRIFT' : 'PADDLE';

    const routeSpeed =
      [0.9, 1.0, 1.05][riverGame.lane];

    riverGame.distance +=
      riverGame.speed * getRiverNarrativeSpeed() * routeSpeed *
      (
        riverGame.elapsed < flowerBoostUntil &&
        riverGame.distance < 125 &&
        !(foxDialogueStart !== null && !foxDialogueFinished) &&
        !(foxDialogueFinished && !riverMemories.has('M07'))
          ? flowerBoostFactor : 1
      ) *
      (1 - 0.72 * THREE.MathUtils.smoothstep(
        riverGame.distance, 125, 130
      )) *
      (riverGame.elapsed < riverSlowUntil
        ? riverSlowFactor : 1) * dt;

    // Temporary test distance
    riverGame.distance = Math.min(
      riverGame.distance, 130
    );

    const merging = THREE.MathUtils.smoothstep(
      riverGame.distance, 125, 128
    );

    const targetX = THREE.MathUtils.lerp(
      riverGame.lanes[riverGame.lane],
      0,
      merging
    );

    if (riverGame.distance >= 128) {
      riverGame.lane = 1;
    }

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      targetX,
      1 - Math.exp(-4.2 * dt)
    );

    camera.position.z =
      riverStartCamera.z - riverGame.distance;

    riverGame.tilt *= Math.exp(-2.5 * dt);

    paperBoat.rotation.z =
      riverStartRotation.z +
      riverGame.tilt +
      Math.sin(riverGame.elapsed * 1.4) * 0.008;

    paperBoat.position.y =
      riverStartBoat.y +
      Math.sin(riverGame.elapsed * 1.8) * 0.018;

    if (riverGame.distance >= 130) {
      riverGame.finished = true;
      riverMotion.stop();
    }
  }

  const state = riverGame.finished
    ? 'DEMO COMPLETE'
    : riverGame.paused
      ? 'PAUSED'
      : riverGame.mode === 'DRIFT'
        ? 'DRIFTING'
        : 'PADDLING';

  riverHUD.innerHTML =
    state +
    '<br>' +
    ['LEFT', 'CENTER', 'RIGHT'][riverGame.lane] +
    ' CHANNEL' +
    '<br>← / → · STEER' +
    '<br>ESC · PAUSE &nbsp; R · RESET';
}


// CH04 River Obstacles

const riverObstacles = [];
const riverInk = '#807c99';

const obstacleConfig = [
  [8, 1, 'rock'],
  [16, 2, 'rock'],
  [24, 1, 'wood'],
  [32, 0, 'wood'],
  [44, 1, 'rock'],
  [60, 2, 'wood'],
  [78, 0, 'rock']
];

function riverObstacleMesh(geometry, color) {
  const mesh = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({
      color,
      toneMapped: false
    })
  );

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry, 25),
    new THREE.LineBasicMaterial({
      color: riverInk,
      transparent: true,
      opacity: 0.65
    })
  );

  mesh.add(edges);
  return mesh;
}


// Hand-painted obstacle textures

const riverObstacleLoader = new THREE.TextureLoader();

function loadRiverObstacleTexture(path) {
  const texture = riverObstacleLoader.load(path);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(
    8,
    renderer.capabilities.getMaxAnisotropy()
  );
  return texture;
}

const riverRockTexture = loadRiverObstacleTexture(
  './textures/obstacles/river-rock-01.png'
);

const riverWoodTexture = loadRiverObstacleTexture(
  './textures/obstacles/driftwood-01.png'
);

function createRiverObstacle(progress, lane, type) {
  const group = new THREE.Group();

  const isRock = type === 'rock';

  const width = isRock ? 3.2 : 2.8;

  const height = isRock
    ? width * 941 / 1672
    : width * 724 / 2172;

  const material = new THREE.SpriteMaterial({
    map: isRock
      ? riverRockTexture
      : riverWoodTexture,
    transparent: true,
    alphaTest: 0.35,
    toneMapped: false,
    depthWrite: true,
    fog: true
  });

  const sprite = new THREE.Sprite(material);

  sprite.scale.set(width, height, 1);

  sprite.center.set(
    0.5,
    isRock ? 0.22 : 0.08
  );

  sprite.position.y = 0.02;

  group.add(sprite);

  group.position.set(
    riverGame.lanes[lane],
    0.12,
    riverStartCamera.z - progress - 4.5
  );

  scene.add(group);

  riverObstacles.push({
    mesh: group,
    type,
    progress,
    lane,
    baseX: group.position.x,
    hit: false
  });
}

obstacleConfig.forEach(config =>
  createRiverObstacle(...config)
);

let riverSlowUntil = 0;
let riverSlowFactor = 1;
let riverProtectedUntil = 0;
let riverHitMessage = '';
let riverPreviousDistance = 0;

function resetRiverObstacles() {
  riverSlowUntil = 0;
  riverSlowFactor = 1;
  riverProtectedUntil = 0;
  riverHitMessage = '';
  riverPreviousDistance = 0;

  for (const obstacle of riverObstacles) {
    obstacle.hit = false;
    obstacle.mesh.position.x = obstacle.baseX;
    obstacle.mesh.rotation.set(0, 0, 0);
  }
}


// CH04 Obstacle Visual Feedback

function showObstacleFeedback(kind) {
  riverAudio.playObstacle(kind);
  document.getElementById(
    'ch04-obstacle-feedback'
  )?.remove();

  document.getElementById(
    'ch04-flower-reward'
  )?.remove();

  const rock = kind === 'rock';
  const protectedHit = kind === 'protected';

  const overlay = document.createElement('div');

  overlay.id = 'ch04-obstacle-feedback';

  const color = protectedHit
    ? '#d9f5d9'
    : rock ? '#ffd0c5' : '#ffe0bd';

  const glow = protectedHit
    ? 'rgba(185,235,205,.45)'
    : rock
      ? 'rgba(240,140,135,.60)'
      : 'rgba(240,185,135,.40)';

  overlay.style.cssText = `
    position:fixed;
    inset:0;
    pointer-events:none;
    z-index:95;
    text-align:center;
    color:${color};
    font-family:Georgia,serif;
    text-shadow:0 2px 12px rgba(20,30,50,.85);
    box-shadow:inset 0 0 110px ${glow};
  `;

  const heading = protectedHit
    ? 'A LITTLE BLESSING'
    : 'GENTLE WARNING';

  const title = protectedHit
    ? 'Safe Passage'
    : rock
      ? 'Rocky Encounter'
      : 'A Small Bump';

  const chinese = protectedHit
    ? ''
    : rock
      ? ''
      : '';

  const effect = protectedHit
    ? 'PROTECTED'
    : rock
      ? '−20% SPEED'
      : '−10% SPEED';

  overlay.innerHTML = `
    <div style="
      position:absolute;
      top:12%;
      left:50%;
      transform:translateX(-50%);
      white-space:nowrap;
    ">
      <div style="
        font-size:10px;
        letter-spacing:4px;
        margin-bottom:10px;
      ">${heading}</div>

      <div style="
        font-size:clamp(22px,3vw,38px);
      ">${title}</div>

      <div style="
        font-size:14px;
        margin-top:8px;
      ">${chinese}</div>

      <div style="
        font-size:15px;
        letter-spacing:3px;
        margin-top:16px;
      ">${effect}</div>
    </div>
  `;

  document.body.appendChild(overlay);

  const animation = overlay.animate(
    [
      {opacity:0},
      {opacity:1,offset:0.08},
      {opacity:0.9,offset:0.55},
      {opacity:0}
    ],
    {
      duration:protectedHit
        ? 1600
        : rock ? 1800 : 1400,
      easing:'ease-out',
      fill:'forwards'
    }
  );

  animation.onfinish = () => overlay.remove();
}


function updateRiverObstacles() {
  if (riverGame.paused || riverGame.finished) return;

  const t = riverGame.elapsed;

  for (const obstacle of riverObstacles) {

    // Floating wood movement
    if (obstacle.type === 'wood') {
      obstacle.mesh.position.x =
        obstacle.baseX +
        Math.sin(t * 0.8 + obstacle.progress) * 0.65;

      obstacle.mesh.rotation.y =
        Math.sin(t * 0.5) * 0.18;

      obstacle.mesh.position.y =
        0.12 + Math.sin(t * 1.6) * 0.045;
    }

    if (obstacle.hit) continue;

    const reached =
      riverPreviousDistance < obstacle.progress &&
      riverGame.distance >= obstacle.progress;

    if (!reached) continue;

    obstacle.hit = true;

    if (
      Math.abs(
        camera.position.x -
        obstacle.mesh.position.x
      ) < 1.25 &&
      t < riverProtectedUntil &&
      t < flowerBoostUntil &&
      flowerBoostFactor >= 1.30 &&
      riverGame.distance < 125 &&
      !(foxDialogueStart !== null && !foxDialogueFinished) &&
      !(foxDialogueFinished && !riverMemories.has('M07'))
    ) {
      showObstacleFeedback('protected');
    }

    const lateralDistance = Math.abs(
      camera.position.x - obstacle.mesh.position.x
    );

    if (
      lateralDistance < 1.25 &&
      t >= riverProtectedUntil &&
      riverGame.distance < 125 &&
      !(foxDialogueStart !== null && !foxDialogueFinished) &&
      !(foxDialogueFinished && !riverMemories.has('M07'))
    ) {
      const rock = obstacle.type === 'rock';

      riverSlowFactor = rock ? 0.8 : 0.9;
      riverSlowUntil = t + (rock ? 1.5 : 0.8);
      riverProtectedUntil = t + 1.5;

      riverGame.tilt = rock ? 0.18 : 0.085;

      flowerBoostUntil = 0;
      flowerBoostFactor = 1;

      showObstacleFeedback(
        rock ? 'rock' : 'wood'
      );

      riverHitMessage = rock
        ? 'A LITTLE BUMP'
        : 'GENTLE CONTACT';
    }
  }

  riverPreviousDistance = riverGame.distance;

  if (t < riverSlowUntil) {
    riverHUD.innerHTML +=
      '<br>' + riverHitMessage;
  } else {
    riverSlowFactor = 1;
    riverHitMessage = '';
  }
}


// CH04 Lotus Interaction

let flowerBoostUntil = 0;
let flowerBoostFactor = 1;

const riverLotusItems = [];
const riverWaterEffects = [];

const lotusConfig = [
  [5, 0, true],
  [12, 2, true],
  [20, 0, false],
  [28, 2, true],
  [37, 1, true],
  [49, 0, false],
  [55, 2, true],
  [69, 1, true],
  [85, 0, true],
  [94, 2, false]
];


// CH04 Illustrated Lotus Textures

const lotusTextureLoader = new THREE.TextureLoader();

function createRiverLotus(distance, lane, flowering) {
  const group = new THREE.Group();

  const path = flowering
    ? './textures/water-flowers/flower-cluster-01.png'
    : './textures/water-flowers/flower-single-01.png';

  const material = new THREE.SpriteMaterial({
    transparent: true,
    alphaTest: 0.35,
    toneMapped: false,
    depthWrite: true,
    fog: true
  });

  const sprite = new THREE.Sprite(material);

  sprite.visible = false;
  sprite.center.set(0.5, 0.18);

  const width = flowering ? 0.825 : 0.425;

  lotusTextureLoader.load(path, (texture) => {
    const img = texture.image;

    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;

    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    const pixels = ctx.getImageData(
      0, 0, canvas.width, canvas.height
    ).data;

    let minX = canvas.width;
    let minY = canvas.height;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const alpha =
          pixels[(y * canvas.width + x) * 4 + 3];

        if (alpha > 90) {
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
        }
      }
    }

    if (maxX < minX || maxY < minY) {
      console.warn('Empty lotus texture:', path);
      texture.dispose();
      return;
    }

    const cropW = maxX - minX + 1;
    const cropH = maxY - minY + 1;

    const cropped = document.createElement('canvas');

    const resize = Math.min(1, 1024 / Math.max(cropW, cropH));

    cropped.width = Math.max(1, Math.round(cropW * resize));
    cropped.height = Math.max(1, Math.round(cropH * resize));

    cropped.getContext('2d').drawImage(
      canvas,
      minX, minY, cropW, cropH,
      0, 0, cropped.width, cropped.height
    );

    const finalTexture = new THREE.CanvasTexture(cropped);

    finalTexture.colorSpace = THREE.SRGBColorSpace;

    finalTexture.anisotropy = Math.min(
      8,
      renderer.capabilities.getMaxAnisotropy()
    );

    material.map = finalTexture;
    material.needsUpdate = true;

    sprite.scale.set(
      width,
      width * cropH / cropW,
      1
    );

    sprite.visible = true;

    texture.dispose();
  });

  group.add(sprite);

  group.position.set(
    riverGame.lanes[lane],
    0.16,
    riverStartCamera.z - distance - 4.5
  );

  scene.add(group);

  riverLotusItems.push({
    mesh: group,
    distance,
    flowering,
    touched: false
  });
}

lotusConfig.forEach(config =>
  createRiverLotus(...config)
);

function createRiverRipple(x, z, flowering, reward = false) {
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.94, 1, 48),
      new THREE.MeshBasicMaterial({
        color: reward && flowering ? '#fff0bd' : (flowering ? '#d5fff8' : '#e5f6ff'),
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false
      })
    );

    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.23, z);
    ring.scale.setScalar(0.2);
    ring.visible = false;

    scene.add(ring);

    riverWaterEffects.push({
      mesh: ring,
      type: 'ripple',
      start: riverGame.elapsed + i * 0.16,
      duration: 1.6
    });
  }

  // Both flower types release petals.

  const petalCount = reward
    ? (flowering ? 20 : 8)
    : (flowering ? 8 : 4);

  for (let i = 0; i < petalCount; i++) {
    const angle = i / petalCount * Math.PI * 2;

    const petal = new THREE.Mesh(
      new THREE.SphereGeometry(1, 6, 4),
      new THREE.MeshBasicMaterial({
        color: i % 2 ? '#fffdf0' : '#fff0bd',
        transparent: true,
        depthWrite: false,
        toneMapped: false
      })
    );

    petal.scale.set(0.075, 0.025, 0.12);
    petal.position.set(x, 0.3, z);

    scene.add(petal);

    riverWaterEffects.push({
      mesh: petal,
      type: 'petal',
      start: riverGame.elapsed,
      duration: 1.4,
      x,
      z,
      vx: Math.cos(angle) * 0.8,
      vz: Math.sin(angle) * 0.8
    });
  }
}

function removeRiverEffect(effect) {
  scene.remove(effect.mesh);
  effect.mesh.geometry.dispose();
  effect.mesh.material.dispose();
}

function resetRiverLotus() {
  document.getElementById(
    'ch04-obstacle-feedback'
  )?.remove();
  document.getElementById(
    'ch04-flower-reward'
  )?.remove();
  flowerBoostUntil = 0;
  flowerBoostFactor = 1;
  for (const item of riverLotusItems) {
    item.touched = false;
    item.mesh.visible = true;
    item.mesh.position.y = 0.16;
    item.mesh.rotation.set(0, 0, 0);
  }

  for (const effect of riverWaterEffects) {
    removeRiverEffect(effect);
  }

  riverWaterEffects.length = 0;
}


function showFlowerReward(flowering) {
  riverAudio.playFlower(flowering);
  document.getElementById(
    'ch04-flower-reward'
  )?.remove();

  const overlay = document.createElement('div');

  overlay.id = 'ch04-flower-reward';

  overlay.style.cssText = `
    position:fixed;
    inset:0;
    pointer-events:none;
    z-index:95;
    text-align:center;
    color:#fff0c8;
    font-family:Georgia,serif;
    text-shadow:0 2px 12px rgba(20,30,50,.8);
    box-shadow:inset 0 0 100px rgba(255,225,155,.35);
  `;

  overlay.innerHTML = `
    <div style="
      position:absolute;
      top:12%;
      left:50%;
      transform:translateX(-50%);
      white-space:nowrap;
    ">
      <div style="
        font-size:10px;
        letter-spacing:4px;
        margin-bottom:10px;
      ">A LITTLE GIFT</div>

      <div style="
        font-size:clamp(22px,3vw,38px);
      ">
        ${flowering
          ? 'A Moment of Bloom'
          : 'Little Blessing'}
      </div>

      <div style="
        font-size:14px;
        margin-top:8px;
      ">
        ${flowering
          ? ''
          : ''}
      </div>

      <div style="
        font-size:15px;
        letter-spacing:3px;
        color:#c7f5df;
        margin-top:16px;
      ">
        ${flowering ? '+30%' : '+15%'} SPEED
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const animation = overlay.animate(
    [
      {opacity:0},
      {opacity:1,offset:0.12},
      {opacity:1,offset:0.65},
      {opacity:0}
    ],
    {
      duration:flowering ? 3000 : 2000,
      easing:'ease-in-out',
      fill:'forwards'
    }
  );

  animation.onfinish = () => overlay.remove();
}


function updateRiverLotus() {
  if (riverGame.paused) return;

  const t = riverGame.elapsed;

  for (const item of riverLotusItems) {
    item.mesh.position.y =
      0.16 + Math.sin(t * 1.7 + item.distance) * 0.025;

    item.mesh.rotation.y =
      Math.sin(t * 0.7 + item.distance) * 0.12;

    if (item.touched) continue;

    if (
      Math.abs(riverGame.distance - item.distance) < 0.8 &&
      Math.abs(camera.position.x - item.mesh.position.x) < 1.1
    ) {
      item.touched = true;

      if (
        riverGame.distance < 125 &&
        !(foxDialogueStart !== null && !foxDialogueFinished) &&
        !(foxDialogueFinished && !riverMemories.has('M07'))
      ) {
        document.getElementById(
          'ch04-obstacle-feedback'
        )?.remove();

        if (item.flowering) {
          riverProtectedUntil = Math.max(
            riverProtectedUntil,
            riverGame.elapsed + 3
          );

          riverSlowUntil = 0;
          riverSlowFactor = 1;
        }

        showFlowerReward(item.flowering);
      }

      flowerBoostFactor =
        item.flowering ? 1.30 : 1.15;

      flowerBoostUntil =
        riverGame.elapsed +
        (item.flowering ? 3 : 2);

      createRiverRipple(
        item.mesh.position.x,
        item.mesh.position.z,
        item.flowering,
        true
      );
    }
  }

  for (let i = riverWaterEffects.length - 1; i >= 0; i--) {
    const effect = riverWaterEffects[i];

    const age = t - effect.start;

    if (age < 0) continue;

    const progress = age / effect.duration;

    if (progress >= 1) {
      removeRiverEffect(effect);
      riverWaterEffects.splice(i, 1);
      continue;
    }

    effect.mesh.visible = true;

    if (effect.type === 'ripple') {
      effect.mesh.scale.setScalar(0.2 + progress * 1.8);
      effect.mesh.material.opacity = 0.65 * (1 - progress);
    } else {
      effect.mesh.position.set(
        effect.x + effect.vx * age,
        0.3 + Math.sin(progress * Math.PI) * 0.55,
        effect.z + effect.vz * age
      );

      effect.mesh.rotation.z = age * 2;
      effect.mesh.material.opacity = 1 - progress;
    }
  }
}


// CH04 Dynamic Vortex

const riverVortices = [];

const vortexTexture = new THREE.TextureLoader().load(
  './textures/vortex/vortex-01.png'
);

vortexTexture.colorSpace = THREE.SRGBColorSpace;

vortexTexture.anisotropy = Math.min(
  8,
  renderer.capabilities.getMaxAnisotropy()
);

const vortexConfig = [
  [18, 0],
  [76, 2]
];

function createRiverVortex(distance, lane) {
  const group = new THREE.Group();

  const material = new THREE.MeshBasicMaterial({
    map: vortexTexture,
    transparent: true,
    alphaTest: 0.35,
    opacity: 0.85,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -2
  });

  const surface = new THREE.Mesh(
    new THREE.PlaneGeometry(
      2.4,
      2.4 * 1247 / 1261
    ),
    material
  );

  surface.rotation.x = -Math.PI / 2;

  group.add(surface);

  group.position.set(
    riverGame.lanes[lane],
    0.18,
    riverStartCamera.z - distance - 4.5
  );

  scene.add(group);

  riverVortices.push({
    mesh: group,
    distance,
    lane,
    touched: false
  });
}

vortexConfig.forEach(config =>
  createRiverVortex(...config)
);

let vortexPreviousDistance = 0;
let vortexFeedbackUntil = 0;

function resetRiverVortices() {
  vortexPreviousDistance = 0;
  vortexFeedbackUntil = 0;

  for (const vortex of riverVortices) {
    vortex.touched = false;
    vortex.mesh.rotation.y = 0;
    vortex.mesh.scale.setScalar(1);
  }
}

function updateRiverVortices() {
  if (riverGame.paused || riverGame.finished) return;

  const t = riverGame.elapsed;

  for (const vortex of riverVortices) {

    // Continuous rotation
    vortex.mesh.rotation.y =
      t * 0.9 + vortex.distance;

    // Gentle breathing animation
    vortex.mesh.scale.setScalar(
      1 + Math.sin(t * 1.8) * 0.045
    );

    if (vortex.touched) continue;

    const reached =
      vortexPreviousDistance < vortex.distance &&
      riverGame.distance >= vortex.distance;

    if (!reached) continue;

    vortex.touched = true;

    const lateralDistance = Math.abs(
      camera.position.x -
      vortex.mesh.position.x
    );

    if (lateralDistance < 1.1) {

      // Move towards the safe middle lane
      riverGame.lane = 1;

      riverGame.tilt =
        vortex.lane === 0 ? -0.18 : 0.18;

      vortexFeedbackUntil = t + 1.5;
      riverAudio.playVortex();

      createRiverRipple(
        vortex.mesh.position.x,
        vortex.mesh.position.z,
        false
      );
    }
  }

  vortexPreviousDistance = riverGame.distance;

  if (t < vortexFeedbackUntil) {
    riverHUD.innerHTML +=
      '<br>FOLLOW THE CURRENT';
  }
}


// CH04 Cross Current

const riverCurrents = [];

const currentConfig = [
  [36, 1],
  [66, -1]
];

function createRiverCurrent(distance, direction) {
  const group = new THREE.Group();
  const streams = [];

  for (let i = 0; i < 12; i++) {
    const length = 1.2 + (i % 4) * 0.45;
    const width = 0.035 + (i % 3) * 0.018;

    const vertices = [];

    for (let j = 0; j < 24; j++) {
      const u = j / 24;
      const v = (j + 1) / 24;

      function point(t, side) {
        return [
          (t - 0.5) * length * direction,
          0,
          Math.sin(t * Math.PI) * 0.16
            + side * width * Math.sin(t * Math.PI)
        ];
      }

      vertices.push(
        ...point(u, -1),
        ...point(u, 1),
        ...point(v, 1),
        ...point(u, -1),
        ...point(v, 1),
        ...point(v, -1)
      );
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(vertices, 3)
    );

    const material = new THREE.MeshBasicMaterial({
      color: [
        '#c8fff0',
        '#8dded3',
        '#e9fff8'
      ][i % 3],
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false
    });

    const stream = new THREE.Mesh(
      geometry,
      material
    );

    const baseZ = (i % 6 - 2.5) * 0.42;

    stream.position.set(0, i * 0.0005, baseZ);

    group.add(stream);

    streams.push({
      mesh: stream,
      phase: i / 12,
      baseZ
    });
  }

  group.position.set(
    0,
    0.20,
    riverStartCamera.z - distance - 4.5
  );

  scene.add(group);

  riverCurrents.push({
    mesh: group,
    streams,
    distance,
    direction,
    touched: false
  });
}

currentConfig.forEach(config =>
  createRiverCurrent(...config)
);

let currentPreviousDistance = 0;
let currentFeedbackUntil = 0;

function resetRiverCurrents() {
  currentPreviousDistance = 0;
  currentFeedbackUntil = 0;

  for (const current of riverCurrents) {
    current.touched = false;
  }
}

function updateRiverCurrents() {
  if (riverGame.paused || riverGame.finished) return;

  const t = riverGame.elapsed;

  for (const current of riverCurrents) {

    // Animated flowing water ribbons
    for (const stream of current.streams) {
      const phase =
        (t * 0.48 + stream.phase) % 1;

      stream.mesh.position.x =
        (phase - 0.5) * 7.2 * current.direction;

      stream.mesh.position.z =
        stream.baseZ +
        Math.sin(phase * Math.PI * 2) * 0.08;

      stream.mesh.material.opacity =
        Math.sin(phase * Math.PI) * 0.72;
    }

    if (current.touched) continue;

    const reached =
      currentPreviousDistance < current.distance &&
      riverGame.distance >= current.distance;

    if (!reached) continue;

    current.touched = true;

    riverGame.lane = THREE.MathUtils.clamp(
      riverGame.lane + current.direction,
      0,
      2
    );

    riverGame.tilt = -current.direction * 0.12;

    currentFeedbackUntil = t + 1.5;
    riverAudio.playCurrent();
  }

  currentPreviousDistance = riverGame.distance;

  if (t < currentFeedbackUntil) {
    riverHUD.innerHTML +=
      '<br>FLOW WITH THE RIVER';
  }
}



// CH04 Paddle Wake

const riverWakeEffects = [];

let lastWakeTime = -Infinity;
let lastWakePaddle = -Infinity;
let lastWakeHit = 0;

// Transparent water material with soft highlights
function createWakeMaterial(opacity) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uOpacity: { value: opacity },
      uTime: { value: 0 }
    },

    vertexShader: `
      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position =
          projectionMatrix *
          modelViewMatrix *
          vec4(position, 1.0);
      }
    `,

    fragmentShader: `
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        float edge =
          pow(abs(vUv.y * 2.0 - 1.0), 3.0);

        float taper =
          pow(max(0.0, sin(vUv.x * 3.14159)), 0.6);

        float shimmer =
          0.78 + 0.22 *
          sin(vUv.x * 18.0 - uTime * 5.0);

        vec3 color = mix(
          vec3(0.32, 0.68, 0.82),
          vec3(0.85, 0.98, 1.0),
          edge
        );

        float alpha =
          uOpacity * taper *
          shimmer * (0.25 + edge * 0.75);

        gl_FragColor = vec4(color, alpha);
      }
    `,

    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });
}

// Curved, tapered water ribbons
function createWakeRibbon(side, index, strong) {
  const vertices = [];
  const uv = [];

  const length = strong
    ? 1.7 + index * 0.22
    : 1.5 + index * 0.35;

  const width = strong ? 0.09 : 0.055;

  function point(u, edge) {
    const taper = Math.sin(u * Math.PI);

    return [
      side * (
        Math.sin(u * 1.5) * 0.95
        + index * 0.13
        + Math.sin(u * 8 + index) * 0.045
        + edge * width * taper
      ),
      strong
        ? Math.sin(u * Math.PI) * 0.16
        : index * 0.003,
      u * length
    ];
  }

  function vertex(u, edge) {
    vertices.push(...point(u, edge));
    uv.push(u, (edge + 1) / 2);
  }

  for (let j = 0; j < 40; j++) {
    const a = j / 40;
    const b = (j + 1) / 40;

    vertex(a, -1);
    vertex(a, 1);
    vertex(b, 1);

    vertex(a, -1);
    vertex(b, 1);
    vertex(b, -1);
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(vertices, 3)
  );

  geometry.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(uv, 2)
  );

  const mesh = new THREE.Mesh(
    geometry,
    createWakeMaterial(strong ? 0.8 : 0.46)
  );

  mesh.userData.kind = 'ribbon';

  return mesh;
}

// Glossy transparent droplets

function createWaterDrop(side, index) {

  const size = 0.025 + Math.random() * 0.085;

  const geometry = new THREE.SphereGeometry(
    size, 24, 16
  );

  const material = new THREE.ShaderMaterial({

    uniforms: {
      uOpacity: { value: 0.85 }
    },

    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;

      void main() {
        vec4 mv =
          modelViewMatrix * vec4(position, 1.0);

        vNormal = normalize(
          normalMatrix * normal
        );

        vView = normalize(-mv.xyz);

        gl_Position =
          projectionMatrix * mv;
      }
    `,

    fragmentShader: `
      uniform float uOpacity;

      varying vec3 vNormal;
      varying vec3 vView;

      void main() {

        vec3 N = normalize(vNormal);
        vec3 V = normalize(vView);

        float fresnel = pow(
          1.0 - max(dot(N, V), 0.0),
          2.4
        );

        vec3 L = normalize(
          vec3(-0.5, 0.8, 0.7)
        );

        vec3 H = normalize(L + V);

        float highlight = pow(
          max(dot(N, H), 0.0),
          48.0
        );

        vec3 color = mix(
          vec3(0.24, 0.48, 0.72),
          vec3(0.70, 0.92, 1.0),
          fresnel
        );

        color += highlight * 0.85;

        float alpha =
          (0.18 +
           fresnel * 0.60 +
           highlight * 0.22)
          * uOpacity;

        gl_FragColor =
          vec4(color, alpha);

        #include <colorspace_fragment>
      }
    `,

    transparent: true,
    depthWrite: false,
    toneMapped: false
  });

  const drop = new THREE.Mesh(
    geometry, material
  );

  drop.scale.set(0.8, 1.8, 0.8);

  drop.userData = {
    kind: 'drop',

    vx: side * (
      0.9 + Math.random() * 2.5
    ),

    vy: 2.0 + Math.random() * 2.4,

    vz: -0.4 + Math.random() * 1.8,

    delay: Math.random() * 0.16,

    landed: false,

    stretch: 1.2 + Math.random() * 1.5
  };

  return drop;
}

function createWakeLandingRing(x, z) {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.09, 0.105, 40),
    new THREE.MeshBasicMaterial({
      color: '#bcecf5',
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false
    })
  );

  ring.rotation.x = -Math.PI / 2;
  ring.position.set(x, 0.025, z);

  scene.add(ring);

  riverWakeEffects.push({
    mesh: ring,
    start: riverGame.elapsed,
    duration: 0.65,
    ring: true
  });
}


// CH04 Delicate Splash Sheet

function createSplashSheet(side, index) {

  const geometry = new THREE.PlaneGeometry(
    1, 1, 48, 12
  );

  const material = new THREE.ShaderMaterial({

    uniforms: {
      uAge: { value: 0 },
      uSide: { value: side },
      uPhase: { value: index * 2.1 },
      uSize: { value: 1 - index * 0.22 }
    },

    vertexShader: `
      uniform float uAge;
      uniform float uSide;
      uniform float uPhase;
      uniform float uSize;

      varying vec2 vUv;

      void main() {

        vUv = uv;

        float u = uv.x;
        float v = uv.y;

        float rise =
          sin(uAge * 3.14159);

        float crest =
          sin(u * 3.14159) *
          (0.85 +
           0.15 * sin(u * 25.0 + uPhase));

        float height =
          crest * v * rise * 1.35;

        vec3 p;

        p.x = uSide *
          (u * 1.65 + v * rise * 0.85);

        p.y = height;

        p.z =
          u * 1.45 +
          sin(u * 3.14159) * v * 0.3;

        p *= uSize;

        gl_Position =
          projectionMatrix *
          modelViewMatrix *
          vec4(p, 1.0);
      }
    `,

    fragmentShader: `
      uniform float uAge;
      uniform float uPhase;

      varying vec2 vUv;

      void main() {

        float u = vUv.x;
        float v = vUv.y;

        float crest =
          0.88 +
          0.06 * sin(u * 35.0 + uPhase) +
          0.035 * sin(u * 73.0);

        if (v > crest) discard;

        float edge = exp(
          -abs(v - crest) * 55.0
        );

        float streak = pow(
          0.5 + 0.5 *
          sin(u * 65.0 + v * 9.0),
          12.0
        );

        float taper =
          sin(u * 3.14159);

        float fade =
          sin(uAge * 3.14159) *
          (1.0 - uAge * 0.65);

        vec3 color = mix(
          vec3(0.25, 0.56, 0.76),
          vec3(0.83, 0.96, 1.0),
          edge
        );

        float alpha =
          (0.12 +
           edge * 0.65 +
           streak * 0.14)
          * taper * fade;

        gl_FragColor =
          vec4(color, alpha);

        #include <colorspace_fragment>
      }
    `,

    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });

  const sheet = new THREE.Mesh(
    geometry, material
  );

  sheet.position.z = index * 0.18;

  sheet.userData.kind = 'sheet';
  sheet.userData.delay = index * 0.055;

  return sheet;
}

function spawnBoatWake(side, strong = false) {
  const group = new THREE.Group();

  const x = camera.position.x + side * 1.05;
  const z = camera.position.z - 6.2;

  group.position.set(x, 0.065, z);

  const count = strong ? 5 : 3;

  for (let i = 0; i < count; i++) {
    group.add(
      createWakeRibbon(side, i, strong)
    );
  }

  if (strong) {

    for (let i = 0; i < 2; i++) {
      group.add(
        createSplashSheet(side, i)
      );
    }

    for (let i = 0; i < 32; i++) {
      group.add(createWaterDrop(side, i));
    }
  }

  scene.add(group);

  riverWakeEffects.push({
    mesh: group,
    start: riverGame.elapsed,
    duration: strong ? 1.35 : 1.25,
    side,
    strong,
    baseX: x
  });
}

function removeBoatWake(effect) {
  scene.remove(effect.mesh);

  effect.mesh.traverse(object => {
    if (object.geometry) {
      object.geometry.dispose();
    }

    if (object.material) {
      object.material.dispose();
    }
  });
}

function resetBoatWake() {
  for (const effect of riverWakeEffects) {
    removeBoatWake(effect);
  }

  riverWakeEffects.length = 0;

  lastWakeTime = -Infinity;
  lastWakePaddle = -Infinity;
  lastWakeHit = 0;
}

function updateBoatWake() {
  if (riverGame.paused || riverGame.finished) {
    return;
  }

  const t = riverGame.elapsed;

  // Gentle continuous ripples
  if (t - lastWakeTime >= 0.28) {
    spawnBoatWake(-1);
    spawnBoatWake(1);
    lastWakeTime = t;
  }

  // Directional paddle splash
  if (
    Number.isFinite(riverGame.lastPaddle) &&
    riverGame.lastPaddle !== lastWakePaddle
  ) {
    const side = riverGame.tilt > 0 ? 1 : -1;

    spawnBoatWake(side, true);

    lastWakePaddle = riverGame.lastPaddle;
  }

  // Collision splash
  if (riverSlowUntil > lastWakeHit) {
    spawnBoatWake(-1, true);
    spawnBoatWake(1, true);

    lastWakeHit = riverSlowUntil;
  }

  for (
    let i = riverWakeEffects.length - 1;
    i >= 0;
    i--
  ) {
    const effect = riverWakeEffects[i];

    const age = t - effect.start;
    const u = age / effect.duration;

    if (u >= 1) {
      removeBoatWake(effect);
      riverWakeEffects.splice(i, 1);
      continue;
    }

    if (effect.ring) {
      effect.mesh.scale.setScalar(1 + u * 4.5);

      effect.mesh.material.opacity =
        0.48 * (1 - u);

      continue;
    }

    effect.mesh.position.x =
      effect.baseX + effect.side * u * 0.22;

    for (const child of effect.mesh.children) {

      if (child.userData.kind === 'ribbon') {
        child.scale.set(
          1 + u * 0.35,
          1,
          1 + u * 0.55
        );

        child.material.uniforms.uOpacity.value =
          (effect.strong ? 0.8 : 0.46) *
          Math.pow(1 - u, 1.3);

        child.material.uniforms.uTime.value = t;
      }

      if (child.userData.kind === 'sheet') {

        const sheetAge =
          (age - child.userData.delay) / 0.72;

        child.visible =
          sheetAge > 0 && sheetAge < 1;

        child.material.uniforms.uAge.value =
          THREE.MathUtils.clamp(
            sheetAge, 0, 1
          );

        continue;
      }

      if (child.userData.kind === 'drop') {
        const d = child.userData;
        const a = age - d.delay;

        if (a < 0 || d.landed) {
          child.visible = false;
          continue;
        }

        child.visible = true;

        // Ballistic trajectory with gravity
        const y =
          d.vy * a - 4.9 * a * a;

        child.position.set(
          d.vx * a,
          Math.max(0, y),
          d.vz * a
        );

        const verticalSpeed =
          d.vy - 9.8 * a;

        const velocity =
          new THREE.Vector3(
            d.vx,
            verticalSpeed,
            d.vz
          );

        const speed = velocity.length();

        child.quaternion.setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          velocity.normalize()
        );

        const stretch =
          1.0 + Math.min(
            speed * 0.24,
            d.stretch
          );

        child.scale.set(
          1 / Math.sqrt(stretch),
          stretch,
          1 / Math.sqrt(stretch)
        );

        child.material.uniforms.uOpacity.value =
          0.85 * (1 - u * 0.25);

        if (y <= 0 && a > 0.15) {
          d.landed = true;
          child.visible = false;

          // Limit landing rings for performance
          if (Math.random() < 0.3) {
            createWakeLandingRing(
              effect.mesh.position.x +
                child.position.x,
              effect.mesh.position.z +
                child.position.z
            );
          }
        }
      }
    }
  }
}


// CH04 Fox Traveler

const foxTraveler = new THREE.Group();

const foxMaterial = new THREE.SpriteMaterial({
  transparent: true,
  alphaTest: 0.4,
  toneMapped: false,
  depthWrite: true
});

const foxSprite = new THREE.Sprite(foxMaterial);

foxSprite.center.set(0.5, 0.08);
foxSprite.visible = false;

foxTraveler.add(foxSprite);
foxTraveler.visible = false;

scene.add(foxTraveler);

new THREE.TextureLoader().load(
  './textures/npc/fox-traveler-01.png',
  (texture) => {
    const img = texture.image;

    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;

    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);

    const pixels = ctx.getImageData(
      0, 0, canvas.width, canvas.height
    ).data;

    let minX = canvas.width;
    let minY = canvas.height;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        if (pixels[(y * canvas.width + x) * 4 + 3] > 100) {
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
        }
      }
    }

    if (maxX < minX || maxY < minY) return;

    const w = maxX - minX + 1;
    const h = maxY - minY + 1;

    const cropped = document.createElement('canvas');

    cropped.width = 1024;
    cropped.height = Math.max(
      1, Math.round(1024 * h / w)
    );

    cropped.getContext('2d').drawImage(
      canvas,
      minX, minY, w, h,
      0, 0, cropped.width, cropped.height
    );

    const finalTexture = new THREE.CanvasTexture(cropped);

    finalTexture.colorSpace = THREE.SRGBColorSpace;

    foxMaterial.map = finalTexture;
    foxMaterial.needsUpdate = true;

    const width = 4.2;

    foxSprite.scale.set(
      width,
      width * h / w,
      1
    );

    foxSprite.visible = true;

    texture.dispose();
  }
);

let foxArrivalPlayed = false;
let foxLastAudioLine = null;

function resetFoxTraveler() {
  foxArrivalPlayed = false;
  foxTraveler.visible = false;
  foxMaterial.rotation = 0;
  foxMaterial.opacity = 1;
}

function updateFoxTraveler() {
  if (riverGame.paused) return;

  const actualDistance = riverGame.distance;

  let distance = actualDistance;

  if (
    foxDialogueStart !== null &&
    !foxDialogueFinished
  ) {
    distance = Math.min(actualDistance, 77.9);
  }

  if (
    foxDialogueFinished &&
    riverDialogueEndDistance !== null
  ) {
    distance = 78 + Math.max(
      0,
      actualDistance - riverDialogueEndDistance
    );
  }
  const t = riverGame.elapsed;

  if (distance < 54 || distance >= 88) {
    foxTraveler.visible = false;
    return;
  }

  foxTraveler.visible = true;

  if (!foxArrivalPlayed) {
    foxArrivalPlayed = true;
    riverAudio.playFoxArrival();
  }

  // Smooth departure fade
  foxMaterial.alphaTest = 0.05;
  const arrivalFade = THREE.MathUtils.smoothstep(
    distance, 54, 60
  );

  const departureFade = 1 - THREE.MathUtils.smoothstep(
    distance, 82, 88
  );

  foxMaterial.opacity = arrivalFade * departureFade;

  // Gradually approach the player
  const approach = THREE.MathUtils.smoothstep(
    distance, 54, 65
  );

  // Gradually travel away
  const departure = THREE.MathUtils.smoothstep(
    distance, 78, 88
  );

  const offsetZ =
    -26 + approach * 19 - departure * 30;

  foxTraveler.position.set(
    riverGame.lanes[0],
    0.18 + Math.sin(t * 1.7) * 0.035,
    camera.position.z + offsetZ
  );

  // Gentle floating motion
  foxMaterial.rotation =
    Math.sin(t * 1.2) * 0.018;
}


// CH04 Fox Dialogue

const foxDialogue = document.createElement('div');

foxDialogue.style.cssText = `
  position: fixed;
  left: 50%;
  bottom: 1%;
  width: min(44vw, 680px);
  aspect-ratio: 3 / 1;
  transform: translate(-50%, 12px);
  background-image: url('./textures/ui/dialogue-frame-01.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  padding: 0 7%;
  color: #46594f;
  text-align: center;
  pointer-events: none;
  opacity: 0;
  z-index: 100;
  transition: opacity 0.6s ease, transform 0.6s ease;
  filter: drop-shadow(0 4px 12px rgba(30,50,60,0.12));
`;

const foxSpeaker = document.createElement('div');

foxSpeaker.style.cssText = `
  font-family: Georgia, serif;
  font-size: clamp(9px, 0.85vw, 13px);
  font-weight: bold;
  letter-spacing: 2px;
  color: #718675;
  margin-bottom: 5px;
`;

const foxEnglish = document.createElement('div');

foxEnglish.style.cssText = `
  font-family: Georgia, serif;
  font-size: clamp(12px, 1.25vw, 19px);
  line-height: 1.35;
  max-width: 100%;
  white-space: nowrap;
`;

const foxChinese = document.createElement('div');

foxChinese.style.cssText = `
  font-family: "PingFang SC", sans-serif;
  font-size: clamp(10px, 0.9vw, 14px);
  color: #778477;
  line-height: 1.5;
  margin-top: 4px;
  white-space: nowrap;
`;

foxDialogue.append(
  foxSpeaker,
  foxEnglish,
  foxChinese
);

document.body.appendChild(foxDialogue);

const foxDialogueLines = [
  {
    speaker: 'THE FOX TRAVELER',
    en: 'Where are you heading?',
    zh: '',
    duration: 3.0
  },
  {
    speaker: 'YOU',
    en: "I don't know. Maybe somewhere ahead.",
    zh: '',
    duration: 3.5
  },
  {
    speaker: 'THE FOX TRAVELER',
    en: 'Try letting the current carry you.',
    zh: '',
    duration: 2.75
  },
  {
    speaker: 'THE FOX TRAVELER',
    en: 'You might discover something unexpected.',
    zh: '',
    duration: 2.75
  },
  {
    speaker: 'YOU',
    en: 'Okay.',
    zh: '',
    duration: 2.0
  },
  {
    speaker: 'FOLLOW THE CURRENT',
    en: 'Let go. Let the river carry you.',
    zh: '',
    duration: 4.0
  }
];

let foxDialogueStart = null;
let foxDialogueFinished = false;

function resetFoxDialogue() {
  riverAudio.stopFoxVoice();
  foxLastAudioLine = null;
  riverAudio.stopFoxSounds();
  foxDialogueStart = null;
  foxDialogueFinished = false;

  foxDialogue.style.opacity = '0';
  foxDialogue.style.transform =
    'translate(-50%, 12px)';

  foxSpeaker.textContent = '';
  foxEnglish.textContent = '';
  foxChinese.textContent = '';
}

function updateFoxDialogue() {

  if (riverGame.paused) return;

  if (riverGame.finished) {
    foxDialogue.style.opacity = '0';
    foxDialogueFinished = true;
    return;
  }

  if (foxDialogueFinished) return;

  if (
    riverGame.distance >= 65 &&
    foxDialogueStart === null
  ) {
    foxDialogueStart = riverGame.elapsed;
  }

  if (foxDialogueStart === null) return;

  let elapsed =
    riverGame.elapsed - foxDialogueStart;

  let activeLine = null;

  for (const line of foxDialogueLines) {
    if (elapsed < line.duration) {
      activeLine = line;
      break;
    }

    elapsed -= line.duration;
  }

  if (!activeLine) {
    riverAudio.stopFoxVoice();
    riverAudio.playFoxFarewell();
    foxDialogue.style.opacity = '0';
    foxDialogue.style.transform =
      'translate(-50%, 12px)';

    foxDialogueFinished = true;
    return;
  }

  foxDialogue.style.opacity = '1';
  foxDialogue.style.transform =
    'translate(-50%, 0)';

  if (foxLastAudioLine !== activeLine) {
    const index = foxDialogueLines.indexOf(activeLine);
    const voiceMap = {0: 1, 2: 2, 3: 3, 5: 4};

    const playerVoiceMap = {1: 1, 4: 2};

    if (voiceMap[index]) {
      riverAudio.playFoxVoice(voiceMap[index]);
    } else if (playerVoiceMap[index]) {
      riverAudio.playPlayerVoice(playerVoiceMap[index]);
    } else {
      riverAudio.stopFoxVoice();
      riverAudio.playDialogueNext();
    }

    foxLastAudioLine = activeLine;
  }

  foxSpeaker.textContent =
    activeLine.speaker;

  const characterCount =
    Math.floor(elapsed * 38);

  foxEnglish.textContent =
    activeLine.en.slice(0, characterCount);

  foxChinese.textContent = ''; foxChinese.style.display = 'none';
}



// CH04 M07 Drift Memory

const riverMemories = new Set();

let m07DriftStart = null;
let m07UnlockTime = null;
let m07LastPaddle = null;

const m07UI = document.createElement('div');

m07UI.style.cssText = `
  position: fixed;
  top: 12%;
  left: 50%;
  transform: translate(-50%, -8px);
  width: min(70vw, 600px);
  text-align: center;
  color: #f1f9ef;
  font-family: Georgia, serif;
  pointer-events: none;
  opacity: 0;
  z-index: 110;
  transition: opacity 0.8s ease,
              transform 0.8s ease;
  text-shadow: 0 2px 16px #526eaa;
`;

const m07Label = document.createElement('div');

m07Label.style.cssText = `
  font-size: 11px;
  letter-spacing: 4px;
  margin-bottom: 12px;
  color: #d4e9dc;
`;

const m07Title = document.createElement('div');

m07Title.style.cssText = `
  font-size: clamp(20px, 2.5vw, 36px);
  font-weight: normal;
  letter-spacing: 1px;
`;

const m07Text = document.createElement('div');

m07Text.style.cssText = `
  font-size: clamp(12px, 1.1vw, 17px);
  font-style: italic;
  line-height: 1.8;
  margin-top: 10px;
`;

const m07Progress = document.createElement('div');

m07Progress.style.cssText = `
  width: 120px;
  height: 2px;
  background: rgba(230,255,245,0.18);
  margin: 20px auto 0;
  border-radius: 4px;
  overflow: hidden;
`;

const m07ProgressFill = document.createElement('div');

m07ProgressFill.style.cssText = `
  width: 0%;
  height: 100%;
  background: #d8f8ed;
  border-radius: 4px;
  box-shadow: 0 0 8px #c9f8ff;
`;

m07Progress.appendChild(m07ProgressFill);

m07UI.append(
  m07Label,
  m07Title,
  m07Text,
  m07Progress
);

document.body.appendChild(m07UI);

function resetM07Memory() {
  riverAudio.stopMemorySounds();
  riverMemories.delete('M07');

  m07DriftStart = null;
  m07UnlockTime = null;
  m07LastPaddle = null;

  m07UI.style.opacity = '0';
  m07ProgressFill.style.width = '0%';
}

function unlockM07Memory() {

  if (riverMemories.has('M07')) return;

  riverMemories.add('M07');
  riverAudio.playMemory('M07');

  m07UnlockTime = riverGame.elapsed;

  m07Label.textContent = 'MEMORY 07 · UNLOCKED';

  m07Title.textContent = 'Along the Current';

  m07Text.innerHTML =
    'Not every journey needs to be steered.' +
    '';

  m07Progress.style.display = 'none';

  console.log('Memory unlocked: M07');
}


function updateM07Memory() {
  if (riverGame.paused) return;

  const t = riverGame.elapsed;

  if (riverMemories.has('M07')) {
    const visible =
      t - m07UnlockTime < 5.0 &&
      !riverGame.finished;

    m07UI.style.opacity = visible ? '1' : '0';
    return;
  }

  if (riverGame.finished) {
    m07UI.style.opacity = '0';
    return;
  }

  if (!foxDialogueFinished) return;

  m07UI.style.opacity = '1';
  m07UI.style.transform = 'translate(-50%, 0)';

  m07Label.textContent = 'FOLLOW THE CURRENT';
  m07Title.textContent = 'Let the river carry you.';
  m07Text.textContent =
    '';

  m07Progress.style.display = 'block';

  if (m07DriftStart === null) {
    m07DriftStart = t;
  }

  const progress = Math.min(
    (t - m07DriftStart) / 3.0, 1
  );

  m07ProgressFill.style.width =
    (progress * 100) + '%';

  if (progress >= 1) {
    unlockM07Memory();
  }
}


// CH04 M08 Quiet Moment

let m08UnlockTime = null;

const m08Distance = 115;

const m08Light = new THREE.Group();

const m08Canvas = document.createElement('canvas');

m08Canvas.width = 256;
m08Canvas.height = 256;

const m08Ctx = m08Canvas.getContext('2d');

const m08Gradient = m08Ctx.createRadialGradient(
  128, 128, 0,
  128, 128, 128
);

m08Gradient.addColorStop(0, 'rgba(255,255,235,1)');
m08Gradient.addColorStop(0.08, 'rgba(255,247,192,0.95)');
m08Gradient.addColorStop(0.22, 'rgba(255,222,148,0.55)');
m08Gradient.addColorStop(0.5, 'rgba(255,210,130,0.16)');
m08Gradient.addColorStop(1, 'rgba(255,210,130,0)');

m08Ctx.fillStyle = m08Gradient;
m08Ctx.fillRect(0, 0, 256, 256);

const m08Texture = new THREE.CanvasTexture(
  m08Canvas
);

m08Texture.colorSpace = THREE.SRGBColorSpace;

const m08Glow = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: m08Texture,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  })
);

m08Glow.scale.set(2.0, 2.0, 1);

m08Light.add(m08Glow);

const m08Particles = [];

for (let i = 0; i < 18; i++) {

  const particle = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: m08Texture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false
    })
  );

  const size = 0.08 + (i % 5) * 0.035;

  particle.scale.set(size, size, 1);

  m08Light.add(particle);
  m08Particles.push(particle);
}

m08Light.position.set(
  riverGame.lanes[0],
  0.65,
  riverStartCamera.z - m08Distance - 4.5
);

m08Light.visible = false;

scene.add(m08Light);

// Memory notification

const m08UI = document.createElement('div');

m08UI.style.cssText = `
  position: fixed;
  top: 12%;
  left: 50%;
  transform: translate(-50%, -8px);
  width: min(70vw, 650px);
  text-align: center;
  font-family: Georgia, serif;
  color: #fff5d8;
  text-shadow: 0 2px 16px #526eaa;
  pointer-events: none;
  opacity: 0;
  z-index: 111;
  transition: opacity 0.8s ease,
              transform 0.8s ease;
`;

m08UI.innerHTML = `
  <div style="
    font-size:11px;
    letter-spacing:4px;
    margin-bottom:12px;
  ">MEMORY 08 · UNLOCKED</div>

  <div style="
    font-size:clamp(20px,2.5vw,36px);
    letter-spacing:1px;
  ">A Quiet Moment</div>

  <div style="
    font-size:clamp(12px,1.1vw,17px);
    font-style:italic;
    line-height:1.8;
    margin-top:10px;
  ">
    Some beautiful things are found along the way.
    <br>
    
  </div>
`;

document.body.appendChild(m08UI);

function resetM08Memory() {
  riverAudio.stopMemorySounds();

  riverMemories.delete('M08');

  m08UnlockTime = null;

  m08Light.visible = false;

  m08UI.style.opacity = '0';

  m08UI.style.transform =
    'translate(-50%, -8px)';
}

function unlockM08Memory() {

  if (riverMemories.has('M08')) return;

  riverMemories.add('M08');
  riverAudio.playMemory('M08');

  m08UnlockTime = riverGame.elapsed;

  m08Light.visible = false;

  console.log('Memory unlocked: M08');
}

function updateM08Memory() {

  if (riverGame.paused) return;

  const t = riverGame.elapsed;
  const distance = riverGame.distance;

  if (riverMemories.has('M08')) {

    const m07Showing =
      m07UnlockTime !== null &&
      t - m07UnlockTime < 5;

    const visible =
      !m07Showing &&
      t - m08UnlockTime < 5;

    m08UI.style.opacity =
      visible ? '1' : '0';

    m08UI.style.transform =
      'translate(-50%, 0)';

    return;
  }

  if (riverGame.finished) {
    m08Light.visible = false;
    return;
  }

  m08Light.visible =
    distance >= 102 &&
    distance < 117;

  if (!m08Light.visible) return;

  m08Light.position.y =
    0.65 + Math.sin(t * 1.8) * 0.12;

  const pulse =
    1.8 + Math.sin(t * 2.0) * 0.22;

  m08Glow.scale.set(pulse, pulse, 1);

  for (let i = 0; i < m08Particles.length; i++) {

    const angle =
      t * 0.55 + i * 2.399;

    const radius =
      0.25 + (i % 5) * 0.12;

    m08Particles[i].position.set(
      Math.cos(angle) * radius,
      Math.sin(t * 1.2 + i) * 0.35,
      Math.sin(angle) * radius
    );

    m08Particles[i].material.opacity =
      0.45 + Math.sin(t * 2 + i) * 0.3;
  }

  // Optional exploration reward

  if (
    distance >= 113 &&
    distance <= 117 &&
    riverGame.lane === 0 &&
    Math.abs(
      camera.position.x -
      riverGame.lanes[0]
    ) < 1.1
  ) {
    unlockM08Memory();
  }
}


// CH04 Narrative Speed Control

let riverSpeedMultiplier = 1.3;
let riverDialogueEndDistance = null;
let riverSpeedLastTime = null;

function resetRiverNarrativeSpeed() {
  riverSpeedMultiplier = 1.3;
  riverDialogueEndDistance = null;
  riverSpeedLastTime = null;
}

function getRiverNarrativeSpeed() {
  const now = riverGame.elapsed;

  const dt = riverSpeedLastTime === null
    ? 0
    : Math.max(0, Math.min(
        now - riverSpeedLastTime, 0.05
      ));

  riverSpeedLastTime = now;

  let target = 1.3;

  if (
    foxDialogueStart !== null &&
    !foxDialogueFinished
  ) {
    target = 1.15;

    // Leave enough distance for the dialogue
    const totalDuration = foxDialogueLines.reduce(
      (sum, line) => sum + line.duration, 0
    );

    const remaining = Math.max(
      0,
      totalDuration -
      (now - foxDialogueStart)
    );

    if (remaining > 0.1) {
      const available = Math.max(
        0, 88 - riverGame.distance
      );

      const safeSpeed =
        available / (
          remaining * riverGame.speed * 1.05
        );

      target = Math.min(target, safeSpeed);
    }
  }

  if (foxDialogueFinished) {
    if (riverDialogueEndDistance === null) {
      riverDialogueEndDistance =
        riverGame.distance;
    }

    const dialogueDuration =
      foxDialogueLines.reduce(
        (sum, line) => sum + line.duration, 0
      );

    const timeAfterDialogue =
      now - foxDialogueStart - dialogueDuration;

    const memoryShowing =
      m07UnlockTime !== null &&
      now - m07UnlockTime < 5.0;

    const waitingForMemory =
      !riverMemories.has('M07') &&
      timeAfterDialogue < 12.0;

    if (
      riverMemories.has('M07') ||
      riverMemories.has('M08')
    ) {
      target = 2.0;
    } else if (waitingForMemory) {
      target = 0.35;
    } else {
      target = 2.0;
    }
  }

  riverSpeedMultiplier = THREE.MathUtils.lerp(
    riverSpeedMultiplier,
    target,
    1 - Math.exp(
      -(foxDialogueFinished ? 5.0 : 1.6) * dt
    )
  );

  if (
    foxDialogueStart !== null &&
    !foxDialogueFinished
  ) {
    return Math.min(
      riverSpeedMultiplier, target
    );
  }

  if (foxDialogueFinished) {
    return Math.min(
      riverSpeedMultiplier, target
    );
  }

  return riverSpeedMultiplier;
}


// CH04 Retro TV Landmark

{
  const tvZ = -68;
  const tvX = shoreWidth(tvZ, 1) + 2.8;
  const tvHeight = 3.5;

  const tvLoader = new THREE.TextureLoader();

  tvLoader.load(
    import.meta.env.BASE_URL +
      'textures/landmarks/tv-01.png',

    (texture) => {

      const img = texture.image;

      // Automatically crop transparent margins
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const pixels = ctx.getImageData(
        0, 0, img.width, img.height
      ).data;

      let minX = img.width;
      let minY = img.height;
      let maxX = 0;
      let maxY = 0;

      for (let y = 0; y < img.height; y++) {
        for (let x = 0; x < img.width; x++) {
          const alpha =
            pixels[(y * img.width + x) * 4 + 3];

          if (alpha > 100) {
            minX = Math.min(minX, x);
            minY = Math.min(minY, y);
            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, y);
          }
        }
      }

      const w = maxX - minX + 1;
      const h = maxY - minY + 1;

      if (w <= 0 || h <= 0) {
        texture.dispose();
        return;
      }

      const cropped = document.createElement('canvas');
      cropped.width = w;
      cropped.height = h;

      cropped.getContext('2d').drawImage(
        img,
        minX, minY, w, h,
        0, 0, w, h
      );

      const tvTexture =
        new THREE.CanvasTexture(cropped);

      tvTexture.colorSpace =
        THREE.SRGBColorSpace;

      tvTexture.anisotropy =
        renderer.capabilities.getMaxAnisotropy();

      const tvMaterial =
        new THREE.MeshBasicMaterial({
          map: tvTexture,
          transparent: true,
          alphaTest: 0.4,
          side: THREE.DoubleSide,
          toneMapped: false,
          fog: true
        });

      const tvWidth = tvHeight * w / h;

      const tv = new THREE.Mesh(
        new THREE.PlaneGeometry(
          tvWidth, tvHeight
        ),
        tvMaterial
      );

      tv.name = 'RetroTVLandmark';

      tv.position.set(
        tvX,
        tvHeight / 2 + 0.15,
        tvZ
      );

      tv.rotation.y = -Math.PI / 8;

      scene.add(tv);
      texture.dispose();

      console.log('Retro TV loaded successfully');
    },

    undefined,

    error => console.error(
      'Retro TV texture failed:', error
    )
  );
}


// CH04 Poppy to Crystal Replacement

{
  const savedRandomSeed = randomSeed;

  for (const item of replacementCrystalPositions) {
    createCrystalCluster(
      item.x,
      item.z,
      item.size
    );
  }

  randomSeed = savedRandomSeed;

  console.log(
    'Replacement crystal clusters:',
    replacementCrystalPositions.length
  );
}


// CH04 Crystal Glow V1

const glowingCrystalMaterials = [];

// Collect all original and replacement crystals
const allCrystalClusters = scene.children.filter(
  object => object.userData.isCrystalCluster
);

// Move nearby crystals behind the TV forward
{
  const tvZ = -37;
  const tvX = shoreWidth(tvZ, 1) + 2.2;

  const nearby = allCrystalClusters.filter(
    group =>
      group.position.x > 0 &&
      Math.abs(group.position.x - tvX) < 3.5 &&
      group.position.z < tvZ + 0.5 &&
      group.position.z > tvZ - 8
  );

  nearby.sort(
    (a, b) =>
      Math.abs(a.position.z - tvZ) -
      Math.abs(b.position.z - tvZ)
  );

  nearby.slice(0, 3).forEach((group, i) => {
    const z = tvZ + 2.4 + i * 1.5;

    group.position.z = z;
    group.position.x =
      shoreWidth(z, 1) + 1.6 + i * 0.8;
  });

  console.log(
    'TV crystals moved:',
    Math.min(nearby.length, 3)
  );
}

// Shared soft glow texture
const crystalGlowCanvas =
  document.createElement('canvas');

crystalGlowCanvas.width = 128;
crystalGlowCanvas.height = 128;

const crystalGlowCtx =
  crystalGlowCanvas.getContext('2d');

const crystalGlowGradient =
  crystalGlowCtx.createRadialGradient(
    64, 64, 0,
    64, 64, 64
  );

crystalGlowGradient.addColorStop(
  0, 'rgba(210,255,255,1.0)'
);
crystalGlowGradient.addColorStop(
  0.3, 'rgba(100,230,255,0.65)'
);
crystalGlowGradient.addColorStop(
  1, 'rgba(100,220,255,0)'
);

crystalGlowCtx.fillStyle =
  crystalGlowGradient;

crystalGlowCtx.fillRect(0, 0, 128, 128);

const crystalGlowTexture =
  new THREE.CanvasTexture(crystalGlowCanvas);

crystalGlowTexture.colorSpace =
  THREE.SRGBColorSpace;

// Select exactly approximately 70% of clusters
const sortedCrystalClusters =
  [...allCrystalClusters].sort((a, b) => {
    const hash = object => {
      const n = Math.sin(
        object.position.x * 12.9898 +
        object.position.z * 78.233
      ) * 43758.5453;

      return n - Math.floor(n);
    };

    return hash(a) - hash(b);
  });

const glowCount = Math.round(
  sortedCrystalClusters.length * 0.7
);

sortedCrystalClusters
  .slice(0, glowCount)
  .forEach((group, index) => {

    // Preserve original geometry and outlines
    for (const crystal of group.children) {
      if (!crystal.isMesh) continue;

      crystal.material =
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          side: THREE.DoubleSide,
          roughness: 0.65,
          metalness: 0,
          emissive: '#85efff',
          emissiveIntensity: 0.51,
          toneMapped: false
        });

      glowingCrystalMaterials.push({
        material: crystal.material,
        phase: index * 1.73
      });
    }

    // Soft cyan halo
    const haloMaterial =
      new THREE.SpriteMaterial({
        map: crystalGlowTexture,
        color: '#a0f3ff',
        transparent: true,
        opacity: 0.39,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });

    const halo = new THREE.Sprite(
      haloMaterial
    );

    const size =
      group.userData.crystalSize;

    halo.position.y = size * 0.75;
    halo.scale.set(
      size * 4.2,
      size * 4.6,
      1
    );

    group.add(halo);

    glowingCrystalMaterials.push({
      halo: haloMaterial,
      phase: index * 1.73
    });
  });

function updateCrystalGlow() {
  const t = riverGame.elapsed;

  for (const item of glowingCrystalMaterials) {
    const pulse =
      0.5 + 0.5 *
      Math.sin(t * 0.85 + item.phase);

    if (item.material) {
      item.material.emissiveIntensity =
        0.39 + pulse * 0.39;
    }

    if (item.halo) {
      item.halo.opacity =
        0.24 + pulse * 0.21;
    }
  }
}

console.log(
  'Glowing crystal clusters:',
  glowCount,
  '/',
  allCrystalClusters.length
);




// CH04 New River Landmarks

function createRiverLandmark(
  name, filename, side, z,
  width, aspect, offset
) {
  const texture = new THREE.TextureLoader().load(
    import.meta.env.BASE_URL +
    'textures/landmarks/' + filename
  );

  texture.colorSpace = THREE.SRGBColorSpace;

  texture.anisotropy = Math.min(
    8,
    renderer.capabilities.getMaxAnisotropy()
  );

  const material = new THREE.MeshBasicMaterial({
    map: texture,
    color: '#ffffff',
    transparent: false,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    toneMapped: false,
    depthTest: true,
    depthWrite: true
  });

  const height = width / aspect;

  const x = side * (
    shoreWidth(z, side) + offset + width * 0.5
  );

  const landmark = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    material
  );

  landmark.position.set(
    x,
    height / 2 - 0.08,
    z
  );

  // Face the approaching player.
  landmark.rotation.y = Math.atan2(
    -x, 25
  );

  landmark.name = name;

  scene.add(landmark);

  return landmark;
}

// Left bank: pink retro television.
const pinkRetroTV = createRiverLandmark(
  'PinkRetroTV',
  'tv-pink-01.png',
  -1,
  -36,
  8.5,
  1261 / 1247,
  1.5
);

// Right bank: giant futuristic station.
const giantFutureStation = createRiverLandmark(
  'GiantFutureStation',
  'station-01.png',
  1,
  -119,
  12,
  1536 / 1024,
  0.5
);

giantFutureStation.position.x =
  shoreWidth(-119, 1) + 3.5;

giantFutureStation.rotation.y = -0.15;

console.log('CH04 new landmarks installed');

// CH04 Sky Fish System

const skyFishSchool = [];

// Independent distant sky scene
const riverSkyScene = new THREE.Scene();
const riverSkyCamera = camera.clone();

const skyOrigin = camera.position.clone();

riverSkyScene.add(moon);

moon.material.depthTest = true;
moon.material.depthWrite = true;
moon.material.transparent = false;

const skyFishLoader = new THREE.TextureLoader();

const skyFishTypes = [
  ['mint', 2172/724, 22, 0.75, 0.016],
  ['lavender', 1536/1024, 17, 0.80, 0.012],
  ['coral', 1774/887, 25, 0.75, 0.014],
  ['ice', 1536/1024, 30, 0.65, 0.009],
  ['gold', 1536/1024, 13, 0.85, 0.017],
  ['azure', 1056/1489, 12, 0.75, 0.011]
];

const skyFishTextures = skyFishTypes.map(type => {
  const texture = skyFishLoader.load(
    import.meta.env.BASE_URL +
    'textures/fish/fish-' + type[0] + '-01.png'
  );

  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
});


const fishLayout = [
  [0, 0.04, 38, 110, 1, 1.10],
  [1, 0.12, 29, 105, 1, 0.85],
  [2, 0.20, 46, 100, 1, 1.40],
  [3, 0.29, 37, 105, 1, 1.45],
  [4, 0.37, 25, 125, 1, 0.75],
  [5, 0.45, 47, 120, 1, 0.90],
  [0, 0.54, 31, 115, 1, 1.15],
  [1, 0.62, 43, 110, 1, 1.20],
  [2, 0.70, 28, 130, 1, 0.80],
  [3, 0.79, 49, 110, 1, 1.30],
  [4, 0.87, 38, 95, 1, 1.10],
  [5, 0.95, 32, 120, 1, 0.85]
];

fishLayout.forEach((layout, i) => {
  const [index, phase, height, depth,
    direction, size] = layout;

  const type = skyFishTypes[index];
  const texture = skyFishTextures[index].clone();

  if (direction < 0) {
    texture.repeat.x = -1;
    texture.offset.x = 1;
  }

  texture.needsUpdate = true;

  const opacity = 1.0;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    opacity: opacity,
    depthWrite: false,
    toneMapped: false,
    fog: false
  });

  const fish = new THREE.Sprite(material);

  const width = 22.5 * size * Math.sqrt(type[1] / 1.5);

  fish.scale.set(width, width / type[1], 1);
  fish.name = 'SkyFish_' + type[0] + '_' + i;

  riverSkyScene.add(fish);

  // Four fish swim behind the moon.
  const behindMoon = [1, 4, 7, 10].includes(i);

  skyFishSchool.push({
    mesh: fish,
    behindMoon,
    width,
    aspect: type[1],
    opacity,
    phase,
    speed: 0.010,
    height,
    depth,
    direction
  });
});

function updateSkyFish() {
  const t = riverGame.elapsed;

  for (const item of skyFishSchool) {
    const phase =
      (item.phase + t * item.speed) % 1;

    const x =
      (-120 + phase * 240) * item.direction;

    const wave =
      Math.sin(t * 0.45 + item.phase * 12);

    // Stable sky-space depth, independent of boat travel.
    const skyDepth = item.behindMoon ? 205 : 115;

    const perspectiveScale = skyDepth / item.depth;

    item.mesh.position.set(
      skyOrigin.x + x * perspectiveScale,
      skyOrigin.y +
        (item.height + wave * 2.0 -
        skyOrigin.y) * perspectiveScale,
      skyOrigin.z - skyDepth
    );

    item.mesh.material.rotation =
      wave * 0.045 * item.direction;

    item.mesh.scale.x = item.width * perspectiveScale *
      (1 + Math.sin(t * 1.4 + item.phase * 10) * 0.025);

    item.mesh.scale.y = item.width / item.aspect * perspectiveScale *
      (1 + Math.sin(t * 1.4 + item.phase * 10) * 0.012);

    const fadeIn =
      THREE.MathUtils.smoothstep(phase, 0, 0.10);

    const fadeOut =
      1 - THREE.MathUtils.smoothstep(phase, 0.90, 1);

    item.mesh.material.opacity =
      item.opacity * fadeIn * fadeOut;
  }
}

updateSkyFish();

console.log('Sky fish school created:', skyFishSchool.length);

// CH04 River Ending

let riverEndingStart = null;
let riverEndingDispatched = false;

const riverEndingOverlay =
  document.createElement('div');

riverEndingOverlay.style.cssText = `
  position: fixed;
  inset: 0;
  background: linear-gradient(
    180deg,
    #dce7f5 0%,
    #e8e1ef 55%,
    #f5eee5 100%
  );
  opacity: 0;
  pointer-events: none;
  z-index: 200;
`;

document.body.appendChild(riverEndingOverlay);

const riverEndingContent =
  document.createElement('div');

riverEndingContent.style.cssText = `
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  font-family: Georgia, serif;
  color: #596779;
  opacity: 0;
  pointer-events: none;
  z-index: 201;
  padding: 30px;
  box-sizing: border-box;
`;

riverEndingContent.innerHTML = `
  <div style="
    font-size:12px;
    letter-spacing:5px;
    margin-bottom:24px;
  ">
    CHAPTER IV
  </div>

  <div style="
    font-size:clamp(28px,4vw,56px);
    letter-spacing:2px;
  ">
    The River Without a Course
  </div>

  <div style="
    font-size:clamp(14px,1.5vw,22px);
    margin-top:14px;
    color:#77818e;
  ">
    
  </div>

  <div style="
    width:50px;
    height:1px;
    background:#a8b4bc;
    margin:30px auto;
  "></div>

  <div style="
    font-size:clamp(15px,1.6vw,23px);
    font-style:italic;
    line-height:1.8;
  ">
    You don't have to know where
    the river leads.
    <br>
    Sometimes, it is enough
    to keep floating.
  </div>

  <div style="
    font-size:14px;
    line-height:1.8;
    margin-top:14px;
    color:#84909b;
  ">
    
    <br>
    
  </div>

  <div id="river-ending-memories"
    style="
      margin-top:35px;
      font-size:14px;
      line-height:2;
      color:#75877e;
    ">
  </div>

  <div style="
    margin-top:40px;
    font-size:11px;
    letter-spacing:2px;
    color:#929ca7;
  ">
    R · REVISIT THE RIVER
  </div>
`;

document.body.appendChild(riverEndingContent);

const riverEndingMemories =
  riverEndingContent.querySelector(
    '#river-ending-memories'
  );

function resetRiverEnding() {
  riverAudio.resetEnding();

  riverEndingStart = null;
  riverEndingDispatched = false;

  riverEndingOverlay.style.opacity = '0';
  riverEndingContent.style.opacity = '0';

  riverHUD.style.opacity = '1';

  riverEndingMemories.textContent = '';
}

function updateRiverEnding(time) {

  const distance = riverGame.distance;

  if (distance < 125) return;

  if (riverGame.paused &&
      !riverGame.finished) return;

  // Gentle transition near the river's end

  const mist = THREE.MathUtils.smoothstep(
    distance, 127, 130
  );

  riverEndingOverlay.style.opacity =
    String(mist * 0.75);

  riverHUD.style.opacity =
    String(1 - mist);

  if (!riverGame.finished) return;

  if (riverEndingStart === null) {

    riverEndingStart = time;
    riverAudio.playEnding();

    const memories = [];

    if (riverMemories.has('M07')) {
      memories.push(
        'M07 · Along the Current'
      );
    }

    if (riverMemories.has('M08')) {
      memories.push(
        'M08 · A Quiet Moment'
      );
    }

    riverEndingMemories.textContent = '';

    for (const memory of memories) {
      const line = document.createElement('div');
      line.textContent = '✧  ' + memory;
      riverEndingMemories.appendChild(line);
    }
  }

  const age =
    (time - riverEndingStart) / 1000;

  riverAudio.updateEnding(age);

  const fade = THREE.MathUtils.smoothstep(
    age, 0, 2.5
  );

  riverEndingOverlay.style.opacity =
    String(0.75 + fade * 0.25);

  const textFade = THREE.MathUtils.smoothstep(
    age, 1.2, 3.8
  );

  riverEndingContent.style.opacity =
    String(textFade);

  foxDialogue.style.opacity = '0';
  m07UI.style.opacity = '0';
  m08UI.style.opacity = '0';

  // Future integration with the main game

  if (age >= 8 && !riverEndingDispatched) {

    riverEndingDispatched = true;

    window.dispatchEvent(
      new CustomEvent('ch04:complete', {
        detail: {
          chapter: 'CH04',
          memories: Array.from(riverMemories)
        }
      })
    );

    console.log(
      'CH04 journey complete:',
      Array.from(riverMemories)
    );
  }
}


// CH04 Audio Controller
const riverAudio = createRiverAudio();

// 11. Render loop
renderer.setAnimationLoop((time) => {
  if (!riverGame.finished) riverMotion.update(performance.now());
  updateRiverGameplay(time);
  riverAudio.update(riverGame.paused, riverGame.finished);
  updateRiverObstacles();
  updateRiverLotus();
  updateRiverVortices();
  updateRiverCurrents();
  updateBoatWake();
  updateFoxTraveler();
  updateFoxDialogue();
  updateM07Memory();
  updateM08Memory();
  updateRiverEnding(time);
  waterUniforms.uTime.value = riverGame.elapsed;
  // Keep broadleaf trees facing the camera.
  for (const object of scene.children) {
    if (object.userData.broadleafBillboard) {
      object.rotation.y = Math.atan2(
        camera.position.x - object.position.x,
        camera.position.z - object.position.z
      );
    }
  }

  updateCrystalGlow();
  updateSkyFish();
  // Render the distant sky before the landscape.
  riverSkyCamera.position.copy(skyOrigin);
  riverSkyCamera.quaternion.copy(camera.quaternion);
  riverSkyCamera.projectionMatrix.copy(
    camera.projectionMatrix
  );
  riverSkyCamera.projectionMatrixInverse.copy(
    camera.projectionMatrixInverse
  );
  riverSkyCamera.updateMatrixWorld(true);

  const previousAutoClear = renderer.autoClear;
  const previousBackground = scene.background;

  renderer.autoClear = false;

  riverSkyScene.background = previousBackground;
  scene.background = null;

  renderer.clear();
  renderer.render(riverSkyScene, riverSkyCamera);

  renderer.clearDepth();
  renderer.render(scene, camera);

  scene.background = previousBackground;
  renderer.autoClear = previousAutoClear;
});
