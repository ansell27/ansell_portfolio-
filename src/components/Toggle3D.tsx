import { useEffects } from '../hooks/useEffects';

export default function Toggle3D() {
  const { userOn, reducedMotion, toggle } = useEffects();
  return (
    <button
      type="button"
      className="btn !min-h-11 !px-4 !py-1.5 text-sm"
      aria-pressed={userOn}
      aria-label="Toggle 3D effects"
      disabled={reducedMotion}
      title={reducedMotion ? 'Disabled because your system asks for reduced motion' : undefined}
      onClick={toggle}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-2.5 w-2.5 rounded-full ${userOn ? 'bg-cyan shadow-[0_0_10px_#22d3ee]' : 'bg-slate-500'}`}
      />
      <span aria-hidden="true">3D effects</span>
    </button>
  );
}
