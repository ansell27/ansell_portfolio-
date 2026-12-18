import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  BufferGeometry,
  Float32BufferAttribute,
  LineBasicMaterial,
  PointsMaterial,
  AdditiveBlending,
  SphereGeometry,
  WireframeGeometry,
  Vector3,
} from 'three';
import type { Group, Mesh } from 'three';
import { store } from './store';
import { BLOCH_RADIUS } from './ParticleField';

/** Static neural-network node graph spread along the camera path. Fades out as the field morphs. */
export function NeuralGraph({ nodeCount }: { nodeCount: number }) {
  const { lines, dots, lineMat, dotMat } = useMemo(() => {
    const nodes: Vector3[] = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push(
        new Vector3((Math.random() - 0.5) * 22, (Math.random() - 0.5) * 12, 5 - Math.random() * 34),
      );
    }
    const seg: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      let links = 0;
      for (let j = i + 1; j < nodes.length && links < 3; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 5.2) {
          seg.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
          links++;
        }
      }
    }
    const lg = new BufferGeometry();
    lg.setAttribute('position', new Float32BufferAttribute(seg, 3));
    const dg = new BufferGeometry();
    dg.setAttribute(
      'position',
      new Float32BufferAttribute(
        nodes.flatMap((n) => n.toArray()),
        3,
      ),
    );
    return {
      lines: lg,
      dots: dg,
      lineMat: new LineBasicMaterial({
        color: '#22d3ee',
        transparent: true,
        opacity: 0.2,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
      dotMat: new PointsMaterial({
        color: '#a5f3fc',
        size: 0.09,
        transparent: true,
        opacity: 0.8,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    };
  }, [nodeCount]);

  useFrame(() => {
    const k = 1 - store.morph;
    lineMat.opacity = 0.2 * k;
    dotMat.opacity = 0.8 * k;
  });

  return (
    <group>
      <lineSegments geometry={lines} material={lineMat} frustumCulled={false} />
      <points geometry={dots} material={dotMat} frustumCulled={false} />
    </group>
  );
}

/** Wireframe Bloch sphere: axes, state vector and an orbiting qubit. Fades in with the morph. */
export function BlochSphere({ offsetX }: { offsetX: number }) {
  const group = useRef<Group>(null);
  const qubit = useRef<Mesh>(null);
  const R = BLOCH_RADIUS;

  const parts = useMemo(() => {
    const wire = new LineBasicMaterial({
      color: '#67e8f9',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const axis = new LineBasicMaterial({
      color: '#a78bfa',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const sphere = new WireframeGeometry(new SphereGeometry(R, 20, 14));
    const axes = new BufferGeometry();
    const e = R * 1.35;
    axes.setAttribute(
      'position',
      new Float32BufferAttribute([-e, 0, 0, e, 0, 0, 0, -e, 0, 0, e, 0, 0, 0, -e, 0, 0, e], 3),
    );
    const vec = new BufferGeometry();
    vec.setAttribute(
      'position',
      new Float32BufferAttribute([0, 0, 0, R * 0.62, R * 0.7, R * 0.28], 3),
    );
    return { wire, axis, sphere, axes, vec };
  }, [R]);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    g.position.set(store.focus.x + offsetX, store.focus.y, store.focus.z);
    g.rotation.y = clock.elapsedTime * 0.18;
    parts.wire.opacity = 0.16 * store.morph;
    parts.axis.opacity = 0.7 * store.morph;
    const q = qubit.current;
    if (q) {
      const t = clock.elapsedTime * 0.9;
      q.position.set(Math.cos(t) * R * 1.12, Math.sin(t * 0.5) * R * 0.4, Math.sin(t) * R * 1.12);
      q.scale.setScalar(store.morph);
    }
  });

  return (
    <group ref={group}>
      <lineSegments geometry={parts.sphere} material={parts.wire} />
      <lineSegments geometry={parts.axes} material={parts.axis} />
      <line>
        <primitive object={parts.vec} attach="geometry" />
        <primitive object={parts.axis} attach="material" />
      </line>
      <mesh ref={qubit}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial color="#e0f2fe" />
      </mesh>
    </group>
  );
}
