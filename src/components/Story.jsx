import { BRAND } from '../content.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { IconGlobe, IconShield } from './icons.jsx';

const TIMELINE = [
  {
    year: '2023',
    title: 'A Silicon Valley team forms',
    body: 'Researchers and clinicians ask one question: what would it take for A.I. to be trusted with human health?',
  },
  {
    year: '2024',
    title: 'First clinical pilots',
    body: 'Early models run side by side with licensed clinicians across three countries — measuring agreement, not hype.',
  },
  {
    year: '2025',
    title: 'Privacy-first by architecture',
    body: 'On-device processing and encrypted evidence trails become standard in every AdvanMind deployment.',
  },
  {
    year: '2026',
    title: 'Open to the entire human race',
    body: 'AI healthcare consultation moves from pilot to public access, in 12 countries and counting.',
  },
];

/** Brand story, mission and a compact credibility timeline. */
export default function Story() {
  return (
    <section id="story" aria-labelledby="story-heading" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Our story"
            title="From Silicon Valley to the next level of human life."
            lead={BRAND.story}
          />

          <Reveal delay={220}>
            <p className="mt-5 text-base leading-relaxed text-ink/70 dark:text-mist/70">
              We build state-of-the-art models, not demos. Every answer our system produces is
              explainable, sourced and reviewed by a human clinician before it reaches anyone —
              because trust is the feature that matters most when the subject is your health.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink/10 bg-white/70 p-5 shadow-card backdrop-blur-xl dark:border-accent/15 dark:bg-ink-mid/70 dark:shadow-card-dark">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent-deep dark:text-accent">
                  <IconGlobe className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink dark:text-mist">
                  Built for everyone
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/65 dark:text-mist/65">
                  Our audience is the entire human race — every language, every clinic, every budget.
                </p>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-white/70 p-5 shadow-card backdrop-blur-xl dark:border-accent/15 dark:bg-ink-mid/70 dark:shadow-card-dark">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent-deep dark:text-accent">
                  <IconShield className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-ink dark:text-mist">
                  Trust by design
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/65 dark:text-mist/65">
                  Cited sources, encrypted records and a clinician who always signs the final word.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Timeline */}
        <Reveal delay={140} className="relative">
          <div className="rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-card backdrop-blur-xl sm:p-8 dark:border-accent/15 dark:bg-ink-mid/70 dark:shadow-card-dark">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-deep dark:text-accent">
              // mission_log
            </p>

            <ol className="relative mt-6 space-y-7 border-l border-dashed border-ink/15 pl-6 dark:border-accent/20">
              {TIMELINE.map((entry, index) => (
                <Reveal as="li" key={entry.year} delay={index * 110} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 grid h-3 w-3 place-items-center rounded-full bg-accent ring-4 ring-accent/25 dark:ring-accent/20"
                  />
                  <p className="font-mono text-xs font-medium tracking-wider text-accent-deep dark:text-accent">
                    {entry.year}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-ink sm:text-lg dark:text-mist">
                    {entry.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/65 dark:text-mist/65">
                    {entry.body}
                  </p>
                </Reveal>
              ))}
            </ol>

            <p className="mt-7 border-t border-ink/10 pt-5 font-display text-lg font-bold italic leading-snug text-ink dark:border-accent/15 dark:text-mist">
              “{BRAND.slogan}”
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
