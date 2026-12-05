import { CTA_LABEL } from '../content.js';
import Reveal from './Reveal.jsx';
import { IconArrow, IconHeartPulse, IconStethoscope } from './icons.jsx';

/**
 * Immersive hero card, "assistant at work" style.
 *
 * Layout is fully flow-based — backdrop, badge row, headline, media cluster,
 * info strip — so text and photo can never collide at any viewport size.
 * The only overlap is intentional: the live activity card overhangs the
 * bottom of the arched portrait.
 *
 * Photos: Pexels #6078836 (mountains), #31868676 (portrait) — free license.
 */
export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-ink-deep sm:rounded-[2.25rem]">
        {/* Mountain backdrop */}
        <img
          src="/images/hero-mountains.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/25 to-ink-deep/5"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink-deep/45 via-transparent to-ink-deep/40"
        />

        <div className="relative flex flex-col p-5 sm:p-8 lg:p-10">
          {/* Badge + availability chips */}
          <div className="flex items-start justify-between gap-3">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-mist backdrop-blur-md">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                AI Healthcare Assistant
              </p>
            </Reveal>

            <Reveal delay={90}>
              <div className="flex gap-2">
                <span
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 font-mono text-[11px] font-medium text-mist backdrop-blur-md"
                  title="Always available"
                >
                  24/7
                </span>
                <span
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 font-mono text-[11px] font-medium text-mist backdrop-blur-md"
                  title="Serving 12 countries"
                >
                  ×12
                </span>
              </div>
            </Reveal>
          </div>

          {/* Giant display headline — own block, never overlapped */}
          <Reveal delay={120}>
            <h1
              id="hero-heading"
              className="mx-auto mt-10 max-w-5xl text-center font-display text-[clamp(2rem,7.2vw,6.25rem)] font-black uppercase leading-[0.95] tracking-[-0.02em] text-balance text-mist drop-shadow-[0_8px_36px_rgba(2,10,19,0.65)] sm:mt-12"
            >
              <span className="block">What you imagine</span>
              <span className="mt-1 block sm:mt-3">can be achieved!</span>
            </h1>
          </Reveal>

          {/* Media cluster: arched portrait with the live activity card */}
          <div className="relative mx-auto mt-10 w-[min(74%,300px)] sm:w-[300px] lg:mt-12 lg:w-[330px]">
            <img
              src="/images/hero-arch.jpg"
              alt="A smiling patient using the AdvanMind AI healthcare assistant"
              className="block aspect-[3/4] w-full rounded-t-full object-cover object-top"
              loading="eager"
              decoding="async"
            />

            <Reveal delay={240}>
              <div className="absolute -bottom-8 left-1/2 w-[min(118%,360px)] -translate-x-1/2 rounded-2xl border border-white/10 bg-ink-deep/75 p-3 shadow-card-dark backdrop-blur-xl">
                <p className="flex items-center gap-2 px-1 pb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                  AI at work
                </p>
                <ul className="space-y-1.5">
                  <li className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-2.5">
                    <span className="flex items-center gap-2.5 text-xs leading-snug text-mist/85">
                      <IconHeartPulse className="h-3.5 w-3.5 shrink-0 text-accent" />
                      Consultation #0548 triaged by AM-Health
                    </span>
                    <span className="shrink-0 rounded-full bg-accent/20 px-2 py-0.5 font-mono text-[10px] text-accent-bright">
                      VIP
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-2.5">
                    <span className="flex items-center gap-2.5 text-xs leading-snug text-mist/85">
                      <IconStethoscope className="h-3.5 w-3.5 shrink-0 text-accent" />
                      Care plan drafted for J. Moreau
                    </span>
                    <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-mist/70">
                      Queued
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Spacer for the card overhang */}
          <div aria-hidden="true" className="h-8" />

          {/* Info strip: stat · copy · CTA */}
          <div className="relative z-10 grid grid-cols-1 items-end gap-6 border-t border-white/10 pt-6 sm:grid-cols-[1fr_1fr] lg:grid-cols-[1fr_1fr_auto]">
            <Reveal delay={140}>
              <div>
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-mist backdrop-blur-md">
                  Reviewed 24/7
                </span>
                <p className="mt-2.5 flex items-baseline gap-3">
                  <span className="font-display text-5xl font-black tracking-tight text-mist lg:text-6xl">
                    98.4%
                  </span>
                  <span className="max-w-[190px] text-xs leading-snug text-mist/70 sm:text-[13px]">
                    consultations agreed with clinician review
                  </span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={220} className="lg:justify-self-end">
              <p className="max-w-sm text-sm leading-relaxed text-mist/75 lg:text-right lg:text-[15px]">
                Consults, triages and drafts care plans in minutes —{' '}
                <span className="font-semibold text-accent-bright">
                  always reviewed by licensed clinicians.
                </span>
              </p>
            </Reveal>

            <Reveal delay={300} className="sm:col-span-2 lg:col-span-1 lg:justify-self-end">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-cta px-6 py-3 font-mono text-[13px] font-medium tracking-wide text-white shadow-glow-red transition duration-300 hover:-translate-y-0.5 hover:bg-cta-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-ink-deep"
              >
                {CTA_LABEL}
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
