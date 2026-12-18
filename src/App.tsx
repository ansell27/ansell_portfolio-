import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { hasWebGL } from './hooks/capabilities';
import { EffectsProvider, useEffects } from './hooks/useEffects';
import { useSceneInput } from './hooks/useSceneInput';
import Header from './components/Header';
import Footer from './components/Footer';
import GpaTab from './components/GpaTab';
import LiquidLens from './components/LiquidLens';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Contact from './sections/Contact';

const SceneRoot = lazy(() => import('./scene/SceneRoot'));

/**
 * Wait until the page has loaded before fetching the heavy 3D chunk. On phones we also wait for
 * the first interaction (or 8 s) to save battery and data.
 */
function useAfterIdle(mobile: boolean): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer = 0;
    const go = () => setReady(true);
    const start = () => {
      timer = window.setTimeout(go, mobile ? 8000 : 1200);
      if (mobile) {
        for (const ev of ['scroll', 'touchstart', 'pointerdown', 'keydown'] as const) {
          window.addEventListener(ev, go, { once: true, passive: true });
        }
      }
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      window.removeEventListener('load', start);
      for (const ev of ['scroll', 'touchstart', 'pointerdown', 'keydown'] as const) {
        window.removeEventListener(ev, go);
      }
      window.clearTimeout(timer);
    };
  }, [mobile]);
  return ready;
}

function Backdrop() {
  const { sceneOn, caps } = useEffects();
  const idle = useAfterIdle(caps.mobile);
  const webgl = useMemo(() => idle && sceneOn && hasWebGL(), [idle, sceneOn]);
  useSceneInput(webgl, caps.finePointer);
  if (!webgl) return <div className="static-bg" aria-hidden="true" />;
  return (
    <>
      <div className="static-bg" aria-hidden="true" />
      <Suspense fallback={null}>
        <SceneRoot mobile={caps.mobile} />
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <EffectsProvider>
      <>
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-white px-4 py-3 font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Backdrop />
        <Header />
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
        <GpaTab />
        <LiquidLens />
      </>
    </EffectsProvider>
  );
}
