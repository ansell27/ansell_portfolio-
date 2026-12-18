import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { CatmullRomCurve3, MathUtils, Vector3 } from 'three';
import { store } from './store';

/** Camera position and look-at target for each section (hero ... contact). */
const WAYPOINTS: Array<[number[], number[]]> = [
  [
    [0, 0, 9],
    [0, 0, 0],
  ],
  [
    [-3, 1, 5],
    [-1, 0, -2],
  ],
  [
    [3, -1, 2],
    [1, 0, -6],
  ],
  [
    [0, 2, -3],
    [0, 0, -10],
  ],
  [
    [-2, 0, -8],
    [0, 0, -14],
  ],
  [
    [2, -1, -13],
    [0, 0, -18],
  ],
  [
    [0, 0, -17],
    [0, 0, -24],
  ],
];

/** How "Bloch-sphere-like" the particle field is at each section (0 = neural network). */
const MORPH_KEYS = [1, 0, 0.15, 0, 1, 0.4, 1];

const pos = new Vector3();
const look = new Vector3();

export default function CameraRig({ parallax }: { parallax: boolean }) {
  const curves = useMemo(
    () => ({
      pos: new CatmullRomCurve3(WAYPOINTS.map(([p]) => new Vector3(...p))),
      look: new CatmullRomCurve3(WAYPOINTS.map(([, l]) => new Vector3(...l))),
    }),
    [],
  );
  const state = useMemo(() => ({ section: 0, px: 0, py: 0 }), []);

  useFrame(({ camera, clock }, dt) => {
    state.section = MathUtils.damp(state.section, store.section, 3.5, dt);
    state.px = MathUtils.damp(state.px, parallax ? store.px : 0, 2.5, dt);
    state.py = MathUtils.damp(state.py, parallax ? store.py : 0, 2.5, dt);

    const t = MathUtils.clamp(state.section / (WAYPOINTS.length - 1), 0, 1);
    curves.pos.getPoint(t, pos);
    curves.look.getPoint(t, look);
    camera.position.set(pos.x + state.px * 0.6, pos.y + state.py * 0.4, pos.z);
    camera.lookAt(look);
    store.focus.x = look.x;
    store.focus.y = look.y;
    store.focus.z = look.z;

    const i = Math.min(Math.floor(state.section), MORPH_KEYS.length - 2);
    const f = state.section - i;
    const key = MathUtils.lerp(MORPH_KEYS[i], MORPH_KEYS[i + 1], MathUtils.smoothstep(f, 0, 1));
    const intro = MathUtils.smoothstep(clock.elapsedTime, 0.6, 5.5);
    store.morph = key * intro;
  });

  return null;
}
