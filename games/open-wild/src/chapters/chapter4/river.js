import * as THREE from "three";
import { Reflector } from "three/addons/objects/Reflector.js";

const riverShader = {
  name: "Ink river",
  uniforms: {
    ...Reflector.ReflectorShader.uniforms,
    clock: { value: 0 },
    texel: { value: new THREE.Vector2() },
    skiff: { value: new THREE.Vector2() },
    wakeOn: { value: 0 },
    lampStep: { value: 10 },
    lampStart: { value: 0 },
  },
  vertexShader: `
    uniform mat4 textureMatrix;
    varying vec4 mirrorCoord;
    varying vec3 world;
    void main() {
      mirrorCoord = textureMatrix * vec4(position, 1.);
      world = (modelMatrix * vec4(position, 1.)).xyz;
      gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
    }`,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float clock, wakeOn, lampStart, lampStep;
    uniform vec2 skiff, texel;
    varying vec4 mirrorCoord;
    varying vec3 world;

    void main() {
      vec2 p = world.xz;
      vec2 delta = p - skiff;
      float dist = length(p - cameraPosition.xz);
      float fine = 1. - smoothstep(12., 56., dist);
      float phase = p.y * 3. + 1.8 * sin(p.x * .63 + p.y * .46) - clock * 1.85;
      float swell = sin(p.x * 1.2 + p.y * .91 + clock * .64);
      float ripples = sin(phase + .46 * sin(p.y * 1.14 + p.x * .9)) * .54 + sin(phase * 2.83 + swell * 2.) * .31 * fine;
      float current = sin(p.y * 12. - clock * 2.1 + sin(p.x * 2.1 + p.y * .62) * 2.);
      float wakeWidth = .44 + max(delta.y, 0.) * .28;
      float wake = exp(-abs(abs(delta.x) - wakeWidth) * 8.) * smoothstep(-.7, .7, delta.y)
          * (1. - smoothstep(1., 8., delta.y)) * wakeOn;
      vec2 uv = mirrorCoord.xy / mirrorCoord.w;
      // Filter subpixel waves at the horizon. The polished ink surface keeps a
      // soft silhouette in the shallows and gains silver at grazing angles.
      float waveScale = .12 + .88 * (1. - smoothstep(6., 47., dist));
      uv += vec2(.0014 * swell + .0011 * ripples, .0027 * ripples + .0006 * current * fine
          + .0025 * wake) * waveScale;
      uv = clamp(uv, texel * 2., 1. - texel * 2.);
      vec2 spread = texel * vec2(1.05, 1.65) * (.7 + .3 * fine);
      vec3 reflected = texture2D(tDiffuse, uv).rgb * .34;
      reflected += (texture2D(tDiffuse, uv + spread).rgb + texture2D(tDiffuse, uv - spread).rgb
          + texture2D(tDiffuse, uv + vec2(spread.x,-spread.y)).rgb
          + texture2D(tDiffuse, uv + vec2(-spread.x,spread.y)).rgb) * .165;
      float grazing = 1. - max(0., normalize(cameraPosition - world).y);
      float fresnel = .08 + .49 * grazing * grazing;
      float stroke = smoothstep(.73, .99, current) * smoothstep(-.06,.82,ripples) * fine;
      vec3 ink = mix(vec3(.046,.096,.13), vec3(.103,.173,.192), .50 + .24 * swell + .16 * ripples);
      ink = mix(ink, vec3(.21,.267,.29), smoothstep(18., 80., dist));
      vec3 water = mix(ink, reflected * vec3(.82,.89,.92), fresnel);
      water += vec3(.042,.055,.064) * stroke + vec3(.20,.22,.21) * wake * (.55 + .45 * current);
      vec2 cell = floor(p * vec2(.48, 2.6));
      float fleck = fract(sin(dot(cell, vec2(37.1,73.3))) * 827.6);
      vec2 local = fract(p * vec2(.48, 2.6)) - .5;
      float brush = (1.-smoothstep(.5, 1., dot(local * vec2(3.,10.), local * vec2(3.,10.))))
          * smoothstep(.76,.98,fleck) * smoothstep(.1,.8,ripples);
      water += vec3(.19,.21,.19) * brush * fine;
      // Broken amber marks beneath the boat lantern and the two lines of bank lamps.
      float shoreZ = mod(p.y - lampStart + (p.x < 0. ? .20 : .72) * lampStep + lampStep * .5, lampStep) - lampStep * .5;
      float bank = exp(-abs(abs(p.x)-6.46) * 2.2 - abs(shoreZ-1.) * .6);
      float lantern = exp(-abs(delta.x+.43) * 3. - abs(delta.y+.45) * .76);
      water += vec3(.84,.37,.095) * (bank * .57 + lantern * .48) * (.21 + .79 * smoothstep(-.1,.83,ripples));
      gl_FragColor = vec4(water, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

export function makeRiver(runner, chapter, travel) {
  const compact = window.innerWidth < 700 || window.matchMedia("(pointer: coarse)").matches;
  const water = new Reflector(new THREE.PlaneGeometry(260, travel + 310), {
    textureWidth: 384, textureHeight: 216, multisample: 0, clipBias: .003, shader: riverShader,
  });
  water.camera.layers.set(1);
  water.name = "River surface";
  water.position.set(0, chapter.groundY - .025, chapter.startZ - travel / 2 - 50);
  water.rotation.x = -Math.PI / 2;
  const uniforms = water.material.uniforms;
  uniforms.lampStep.value = travel / Math.max(3, Math.round(travel / 12));
  uniforms.lampStart.value = chapter.startZ;
  const target = water.getRenderTarget();
  const reflect = water.onBeforeRender.bind(water);
  water.onBeforeRender = (renderer, scene, camera) => {
    const longSide = runner.handRenderBudget || compact ? 224 : 384;
    const width = Math.round(longSide * Math.min(camera.aspect, 1));
    const height = Math.round(longSide * Math.min(1 / camera.aspect, 1));
    if (target.width !== width || target.height !== height) target.setSize(width, height);
    uniforms.texel.value.set(1 / width, 1 / height);
    reflect(renderer, scene, camera);
  };
  return {
    water,
    update(dt, boat, wake) {
      uniforms.clock.value += dt * (runner.reducedMotion ? .23 : 1);
      uniforms.skiff.value.set(boat.position.x, boat.position.z);
      uniforms.wakeOn.value = wake.visible ? 1 : 0;
    },
    dispose() { water.dispose(); },
  };
}
