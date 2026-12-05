import { CTA_LABEL } from '../content.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { IconHeartPulse, IconRoute, IconScan, IconActivity, IconBook, IconPlug, IconArrow } from './icons.jsx';

const CAPABILITIES = [
  {
    icon: IconRoute,
    title: 'Symptom triage & routing',
    body: 'Rank urgency in seconds so the right case reaches the right clinician first — with the reasoning shown step by step.',
  },
  {
    icon: IconScan,
    title: 'Imaging & report assistance',
    body: 'Surface likely findings in scans and lab panels, each one linked to the source, for a faster second read.',
  },
  {
    icon: IconActivity,
    title: 'Chronic care monitoring',
    body: 'Track trends across visits and alert the care team before a condition quietly drifts off plan.',
  },
  {
    icon: IconBook,
    title: 'Evidence synthesis',
    body: 'Condense guidelines, trials and literature into plain-language answers you can act on today.',
  },
  {
    icon: IconPlug,
    title: 'Clinic-ready integration',
    body: 'Fits existing workflows through a documented API with FHIR-ready exports and a full audit trail.',
  },
];

/** Services grid — one flagship offering, expressed through five delivery capabilities. */
export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services"
          title="One flagship service. Five ways it lands in your workflow."
          lead="AI healthcare consultation — a guided, evidence-based session that turns symptoms, history and goals into a care plan a clinician can sign off in minutes."
          className="max-w-3xl"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Flagship card */}
          <Reveal className="md:col-span-2">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/20 via-white/80 to-transparent p-7 shadow-glow transition duration-300 hover:-translate-y-1 sm:p-9 dark:via-ink-mid/80 dark:to-transparent">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-accent/30 blur-3xl transition duration-500 group-hover:bg-accent/45"
              />

              <div className="relative flex items-start justify-between gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-accent/40 bg-white/70 text-accent-deep shadow-glow dark:bg-ink-mid/80 dark:text-accent">
                  <IconHeartPulse className="h-7 w-7" />
                </span>
                <span className="rounded-full border border-accent/40 bg-white/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-deep dark:bg-ink-mid/80 dark:text-accent">
                  Flagship
                </span>
              </div>

              <h3 className="relative mt-6 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl dark:text-mist">
                AI Healthcare Consultation
              </h3>
              <p className="relative mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70 sm:text-base dark:text-mist/70">
                Describe what you are feeling in your own words. Our model builds a symptom graph,
                stratifies risk, cites the evidence behind every recommendation and drafts a care
                plan — then hands it to a licensed clinician for review. Minutes, not weeks.
              </p>

              <ul className="relative mt-5 flex flex-wrap gap-2">
                {['Symptom graph', 'Risk stratification', 'Cited evidence', 'Care plan draft', 'Human review'].map(
                  (chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-ink/10 bg-white/70 px-3 py-1 font-mono text-[11px] text-ink/65 dark:border-accent/20 dark:bg-white/5 dark:text-mist/65"
                    >
                      {chip}
                    </li>
                  )
                )}
              </ul>

              <a
                href="#contact"
                className="relative mt-7 inline-flex items-center gap-2 self-start rounded-full bg-cta px-6 py-3 font-mono text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-cta-bright hover:shadow-glow-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta dark:bg-cta dark:text-white dark:hover:bg-cta-bright"
              >
                {CTA_LABEL}
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </article>
          </Reveal>

          {/* Capability cards */}
          {CAPABILITIES.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-card backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-glow sm:p-7 dark:border-accent/15 dark:bg-ink-mid/70 dark:shadow-card-dark dark:hover:border-accent/60">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-ink/10 bg-accent/10 text-accent-deep transition duration-300 group-hover:border-accent/50 group-hover:bg-accent/20 dark:border-accent/20 dark:text-accent">
                  <item.icon className="h-6 w-6" />
                </span>

                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink dark:text-mist">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-ink/65 dark:text-mist/65">
                  {item.body}
                </p>

                <span
                  aria-hidden="true"
                  className="mt-5 h-px w-10 bg-accent/60 transition-all duration-300 group-hover:w-full"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
