import { CTA_LABEL } from '../content.js';
import Reveal from './Reveal.jsx';
import { IconArrow } from './icons.jsx';

/** Mid-page conversion band — the CTA's second appearance. */
export default function CTABand() {
  return (
    <section aria-labelledby="cta-heading" className="py-6 md:py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl border border-accent/25 bg-ink px-6 py-14 text-center shadow-[0_45px_90px_-45px_rgba(127,209,201,0.6)] sm:px-12 sm:py-16">
            {/* Grid + glow inside the band */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(127,209,201,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(127,209,201,0.10)_1px,transparent_1px)] bg-[length:44px_44px]"
            />
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/30 blur-[90px]"
            />

            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
              Next step
            </p>

            <h2
              id="cta-heading"
              className="mx-auto mt-4 max-w-2xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-mist sm:text-4xl lg:text-[2.6rem]"
            >
              Bring state-of-the-art A.I. to the people you care for.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-mist/70 sm:text-base">
              Book an AI healthcare consultation walkthrough for your clinic, your team or yourself.
              Thirty minutes, no obligation, real answers.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#contact"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta px-8 py-3.5 font-mono text-sm font-medium text-white shadow-glow-red transition duration-300 hover:-translate-y-0.5 hover:bg-cta-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:w-auto"
              >
                {CTA_LABEL}
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="mailto:hello@advanmind.com"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-3.5 text-sm font-semibold text-mist transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-auto"
              >
                Email the team
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
