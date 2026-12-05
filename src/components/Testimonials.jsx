import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { IconQuote } from './icons.jsx';

const TESTIMONIALS = [
  {
    quote:
      'Triage review went from twelve minutes to under two — and not a single decision left the clinician’s hands. That is the balance everyone else was missing.',
    name: 'Dr. Amara Okafor',
    role: 'Clinical Director',
    org: 'Meridian Health Group',
    initials: 'AO',
  },
  {
    quote:
      'Every recommendation cites its source. That one detail is what convinced our medical board to approve the pilot within a week.',
    name: 'Dr. Henrik Vold',
    role: 'Head of Medical Informatics',
    org: 'Nordvik University Hospital',
    initials: 'HV',
  },
  {
    quote:
      'We went live in three languages in six weeks. Their integration team felt like part of our own staff from day one.',
    name: 'Priya Raman',
    role: 'Chief Operating Officer',
    org: 'Sunridge Clinics',
    initials: 'PR',
  },
];

const PARTNERS = ['Meridian Health Group', 'Nordvik University Hospital', 'Sunridge Clinics', 'Helix Labs', 'Atlas Care'];

/** Social proof: practitioner quotes plus a quiet partner strip. */
export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-24 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Voices"
          title="Trusted by the people who use it every day."
          lead="Clinicians, operators and patients — here is what changes when the consultation takes minutes instead of weeks."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.name} delay={index * 110} className="h-full min-w-0">
              <figure className="group flex h-full flex-col rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-card backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-glow sm:p-7 dark:border-accent/15 dark:bg-ink-mid/70 dark:shadow-card-dark dark:hover:border-accent/60">
                <IconQuote className="h-7 w-7 text-accent/70 transition duration-300 group-hover:text-accent" />

                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/75 sm:text-base dark:text-mist/75">
                  “{item.quote}”
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5 dark:border-accent/15">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-dim font-display text-sm font-bold text-ink-deep"
                  >
                    {item.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-display text-sm font-bold text-ink dark:text-mist">
                      {item.name}
                    </span>
                    <span className="block truncate text-xs text-ink/65 dark:text-mist/65">
                      {item.role}, {item.org}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-12 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-ink/70 dark:text-mist/65">
            Working with teams at
          </p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {PARTNERS.map((partner) => (
              <li
                key={partner}
                className="font-display text-sm font-semibold tracking-tight text-ink/70 transition hover:text-accent-deep dark:text-mist/65 dark:hover:text-accent sm:text-base"
              >
                {partner}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
