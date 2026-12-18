import { profile, site } from '../data/content';
import ButtonLink from '../components/ButtonLink';
import HeroTitle from '../components/HeroTitle';

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-28">
        <div className="relative max-w-2xl">
          <div
            aria-hidden="true"
            className="absolute -inset-x-6 -inset-y-8 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgb(5_7_13/0.78),transparent)]"
          />
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan">
            Portfolio
          </p>
          <HeroTitle />
          <p className="mt-6 font-display text-xl font-medium sm:text-2xl">{profile.tagline}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Focus areas">
            {profile.focus.map((f) => (
              <li key={f} className="chip">
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-muted">{profile.location}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink primary href="#projects">
              View Projects
            </ButtonLink>
            <ButtonLink href={site.resume} download>
              Download Resume
            </ButtonLink>
            <ButtonLink href="#contact">Contact</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
