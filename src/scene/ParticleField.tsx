import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { AdditiveBlending, ShaderMaterial, Vector3 } from 'three';
import type { Points } from 'three';
import { store } from './store';

const VERT = /* glsl */ `
uniform float uMorph;
uniform float uTime;
uniform float uPixel;
uniform float uAspect;
uniform vec3 uCenter;
uniform vec3 uRipple;
attribute vec3 aBloch;
attribute vec4 aRand;
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec3 drift = vec3(
    sin(uTime * 0.15 * (0.5 + aRand.x) + aRand.y * 6.2831),
    cos(uTime * 0.12 * (0.5 + aRand.z) + aRand.x * 6.2831),
    sin(uTime * 0.10 + aRand.z * 6.2831)
  ) * 0.35;
  vec3 net = position + drift;

  float c = cos(uTime * 0.18);
  float s = sin(uTime * 0.18);
  vec3 b = vec3(aBloch.x * c + aBloch.z * s, aBloch.y, -aBloch.x * s + aBloch.z * c) + uCenter;

  float m = smoothstep(0.0, 1.0, clamp(uMorph * 1.4 - aRand.x * 0.4, 0.0, 1.0));
  vec3 p = mix(net, b, m);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mv;
  vec2 ndc = clip.xy / clip.w;
  float d = distance(ndc * vec2(uAspect, 1.0), uRipple.xy * vec2(uAspect, 1.0));
  float wave = sin(d * 14.0 - uRipple.z * 7.0) * exp(-uRipple.z * 1.5) * exp(-d * 1.8);
  mv.z += wave * 1.1;
  gl_Position = projectionMatrix * mv;

  float dist = -mv.z;
  gl_PointSize = clamp((1.2 + aRand.y * 2.2 + abs(wave) * 3.0) * uPixel * (14.0 / dist), 1.0, 36.0);

  float k = clamp(p.x * 0.04 + aRand.z * 0.7 + 0.15, 0.0, 1.0);
  vColor = mix(vec3(0.13, 0.83, 0.93), vec3(0.55, 0.36, 0.96), k);
  vAlpha = (0.3 + 0.55 * aRand.y) * clamp(1.15 - (dist - 6.0) / 30.0, 0.1, 1.0);
}
`;

const FRAG = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor, a * a * vAlpha);
}
`;

export const BLOCH_RADIUS = 2.1;

function buildGeometry(count: number) {
  const net = new Float32Array(count * 3);
  const bloch = new Float32Array(count * 3);
  const rand = new Float32Array(count * 4);

  for (let i = 0; i < count; i++) {
    net[i * 3] = (Math.random() - 0.5) * 28;
    net[i * 3 + 1] = (Math.random() - 0.5) * 16;
    net[i * 3 + 2] = 6 - Math.random() * 38;

    const kind = Math.random();
    const R = BLOCH_RADIUS;
    let x: number, y: number, z: number;
    if (kind < 0.55) {
      // sphere shell
      const u = Math.random() * 2 - 1;
      const t = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      x = r * Math.cos(t) * R;
      y = u * R;
      z = r * Math.sin(t) * R;
    } else if (kind < 0.8) {
      // three great circles
      const t = Math.random() * Math.PI * 2;
      const a = Math.cos(t) * R;
      const b = Math.sin(t) * R;
      const axis = Math.floor(Math.random() * 3);
      [x, y, z] = axis === 0 ? [a, b, 0] : axis === 1 ? [a, 0, b] : [0, a, b];
    } else if (kind < 0.9) {
      // axes
      const t = (Math.random() * 2 - 1) * R * 1.35;
      const axis = Math.floor(Math.random() * 3);
      [x, y, z] = axis === 0 ? [t, 0, 0] : axis === 1 ? [0, t, 0] : [0, 0, t];
    } else {
      // faint halo
      const u = Math.random() * 2 - 1;
      const t = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const h = R * (1.3 + Math.random() * 0.5);
      x = r * Math.cos(t) * h;
      y = u * h;
      z = r * Math.sin(t) * h;
    }
    bloch[i * 3] = x;
    bloch[i * 3 + 1] = y;
    bloch[i * 3 + 2] = z;
    for (let k = 0; k < 4; k++) rand[i * 4 + k] = Math.random();
  }
  return { net, bloch, rand };
}

interface Props {
  count: number;
  offsetX: number;
}

export default function ParticleField({ count, offsetX }: Props) {
  const points = useRef<Points>(null);
  const gl = useThree((s) => s.gl);
  const size = useThree((s) => s.size);
  const data = useMemo(() => buildGeometry(count), [count]);
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: {
          uMorph: { value: 0 },
          uTime: { value: 0 },
          uPixel: { value: 1 },
          uAspect: { value: 1 },
          uCenter: { value: new Vector3() },
          uRipple: { value: new Vector3(0, 0, 100) },
        },
      }),
    [],
  );

  useFrame(({ clock }) => {
    const u = material.uniforms;
    u.uTime.value = clock.elapsedTime;
    u.uMorph.value = store.morph;
    u.uPixel.value = gl.getPixelRatio() * (size.height / 900 + 0.35);
    u.uAspect.value = size.width / size.height;
    u.uCenter.value.set(store.focus.x + offsetX, store.focus.y, store.focus.z);
    const age = performance.now() / 1000 - store.rippleAt;
    u.uRipple.value.set(store.rippleX, store.rippleY, Math.min(age, 100));
  });

  return (
    <points ref={points} frustumCulled={false} material={material}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.net, 3]} />
        <bufferAttribute attach="attributes-aBloch" args={[data.bloch, 3]} />
        <bufferAttribute attach="attributes-aRand" args={[data.rand, 4]} />
      </bufferGeometry>
    </points>
  );
}
