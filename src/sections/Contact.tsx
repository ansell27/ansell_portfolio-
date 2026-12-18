import { profile, site } from '../data/content';
import ButtonLink from '../components/ButtonLink';
import ContactForm from '../components/ContactForm';
import Section from './Section';

export default function Contact() {
  const rows: Array<{ label: string; value: string; href: string; external?: boolean }> = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}` },
    { label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, external: true },
    { label: 'GitHub', value: profile.githubLabel, href: profile.github, external: true },
  ];
  return (
    <Section id="contact" eyebrow="06 · Contact" title="Let's talk">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel p-6 sm:p-8">
          <p className="mb-5 text-lg">
            I&apos;m open to internships and entry-level roles in AI, ML and conversational
            automation. The quickest way to reach me is email.
          </p>
          <dl className="space-y-3">
            {rows.map((r) => (
              <div key={r.label} className="flex flex-wrap gap-x-4">
                <dt className="w-24 text-muted">{r.label}</dt>
                <dd>
                  <a
                    className="inline-flex min-h-11 items-center underline decoration-cyan/60 underline-offset-4 hover:decoration-cyan"
                    href={r.href}
                    {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {r.value}
                    {r.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </dd>
              </div>
            ))}
            <div className="flex flex-wrap gap-x-4">
              <dt className="w-24 text-muted">Location</dt>
              <dd className="py-2">{profile.location}</dd>
            </div>
          </dl>
          <div className="mt-6">
            <ButtonLink primary href={`mailto:${profile.email}`}>
              Email me
            </ButtonLink>
          </div>
        </div>
        {site.formspreeId && (
          <div className="panel p-6 sm:p-8">
            <h3 className="mb-4 text-xl font-semibold">Send a message</h3>
            <ContactForm formId={site.formspreeId} />
          </div>
        )}
      </div>
    </Section>
  );
}
