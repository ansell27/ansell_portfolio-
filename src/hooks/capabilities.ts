export interface Capabilities {
  lowEnd: boolean;
  mobile: boolean;
  finePointer: boolean;
}

let cached: Capabilities | null = null;
let webglCached: boolean | null = null;

/**
 * Creating a WebGL context is expensive, so this is only called right before the 3D scene
 * would load (after the page is idle), not during the first render.
 */
export function hasWebGL(): boolean {
  if (webglCached !== null) return webglCached;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    webglCached = !!gl;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webglCached = false;
  }
  return webglCached;
}

/** Detected once per page load. Cheap to call repeatedly. */
export function getCapabilities(): Capabilities {
  if (cached) return cached;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  cached = {
    lowEnd: (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2,
    mobile: !finePointer || window.matchMedia('(max-width: 768px)').matches,
    finePointer,
  };
  return cached;
}
