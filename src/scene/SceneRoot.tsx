import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import CameraRig from './CameraRig';
import ParticleField from './ParticleField';
import { BlochSphere, NeuralGraph } from './NeuralBloch';

interface Props {
  mobile: boolean;
}

/** Decorative WebGL backdrop. All content lives in the DOM, so this is aria-hidden. */
export default function SceneRoot({ mobile }: Props) {
  const [visible, setVisible] = useState(() => !document.hidden);
  const [maxDpr, setMaxDpr] = useState(2);

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const offsetX = mobile ? 0 : 2.6;

  return (
    <div className="scene-root" aria-hidden="true">
      <Canvas
        dpr={[1, maxDpr]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ fov: 55, near: 0.1, far: 80, position: [0, 0, 9] }}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}
      >
        <color attach="background" args={['#05070d']} />
        <PerformanceMonitor onDecline={() => setMaxDpr(1)} />
        <CameraRig parallax={!mobile} />
        <ParticleField count={mobile ? 1800 : 6000} offsetX={offsetX} />
        <NeuralGraph nodeCount={mobile ? 60 : 130} />
        <BlochSphere offsetX={offsetX} />
      </Canvas>
    </div>
  );
}
