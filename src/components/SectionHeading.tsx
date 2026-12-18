import ScrambleText from './ScrambleText';

export default function SectionHeading({
  id,
  eyebrow,
  title,
}: {
  id: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan">{eyebrow}</p>
      <h2 id={id} className="text-4xl font-bold sm:text-5xl">
        <ScrambleText text={title} />
      </h2>
      <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-cyan to-violet" />
    </div>
  );
}
