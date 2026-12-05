import { CTA_LABEL, BRAND } from '../content.js';
import Reveal from './Reveal.jsx';
import { IconArrow, IconCheck, IconShield, IconGlobe } from './icons.jsx';

const TRUST = [
  { icon: IconCheck, label: 'Clinician-in-the-loop' },
  { icon: IconShield, label: 'Privacy-first by design' },
  { icon: IconGlobe, label: 'Evidence-cited answers' },
];

/**
 * Above-the-fold: offer, promise and primary action visible without scrolling.
 */
export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* Ambient glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[130px] dark:bg-accent/20" />
        <div className="absolute right-[-10%] top-1/3 h-72 w-72 rounded-full bg-ink/10 blur-[110px] dark:bg-ink-soft/40" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24 lg:pt-28">
        <div className="max-w-3xl">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-accent/35 bg-accent/10 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-accent-deep sm:text-[11px] dark:text-accent">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-deep dark:bg-accent" />
              </span>
              AI Healthcare Consultation
            </p>
          </Reveal>

          <Reveal delay={90}>
            <h1
              id="hero-heading"
              className="mt-6 font-display text-[2.35rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl xl:text-[4.1rem] dark:text-mist"
            >
              What you can imagine{' '}
              <span className="bg-gradient-to-r from-accent-deep via-[#0E7A70] to-accent-deep bg-clip-text text-transparent dark:from-accent dark:via-accent-bright dark:to-accent">
                can be achieved!
              </span>
            </h1>
          </Reveal>

          <Reveal delay={170}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg dark:text-mist/70">
              {BRAND.shortName} Technology Limited builds state-of-the-art A.I. — starting with{' '}
              <strong className="font-semibold text-ink dark:text-mist">
                AI healthcare consultation
              </strong>{' '}
              — by a team from Silicon Valley, to transform human life to the next level.
            </p>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-cta px-7 py-3.5 font-mono text-sm font-medium tracking-wide text-white shadow-glow-red transition duration-300 hover:-translate-y-0.5 hover:bg-cta-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-mist dark:focus-visible:ring-offset-ink-deep"
              >
                {CTA_LABEL}
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-7 py-3.5 text-sm font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-mist/20 dark:text-mist dark:hover:border-accent dark:hover:text-accent"
              >
                Explore the service
              </a>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {TRUST.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 text-[13px] font-medium text-ink/70 sm:text-sm dark:text-mist/65"
                >
                  <Icon className="h-4 w-4 text-accent-deep dark:text-accent" />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
