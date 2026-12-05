import { BRAND } from '../content.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { IconPin, IconMail, IconPhone, IconArrow } from './icons.jsx';

const MAP_SRC =
  'https://www.openstreetmap.org/export/embed.html?bbox=-122.1400%2C37.3600%2C-122.0600%2C37.4200&layer=mapnik&marker=37.3900%2C-122.1000';

const DIRECTIONS_URL =
  'https://www.openstreetmap.org/directions?from=&to=37.3900%2C-122.1000';

/** Embedded street map with a frosted contact card overlay. */
export default function MapSection() {
  return (
    <section id="map" aria-labelledby="map-heading" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Find us"
          title="Silicon Valley base. Global reach."
          lead="Born in Mountain View, deployed with teams across four continents. Our doors — virtual and physical — are open."
        />

        <Reveal delay={180}>
          <div className="relative mt-12 overflow-hidden rounded-3xl border border-ink/10 shadow-card dark:border-accent/15 dark:shadow-card-dark">
            <iframe
              title={`Map showing the ${BRAND.name} office at ${BRAND.street}, ${BRAND.city}`}
              src={MAP_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full grayscale-[0.15] dark:grayscale dark:invert dark:hue-rotate-180 dark:brightness-90 dark:contrast-110 sm:h-[440px]"
            />

            {/* Overlay card */}
            <div className="pointer-events-none absolute inset-0 flex items-end justify-start p-3 sm:p-5">
              <div className="pointer-events-auto w-full rounded-2xl border border-white/60 bg-white/80 p-5 shadow-card backdrop-blur-xl sm:max-w-sm dark:border-accent/25 dark:bg-ink-deep/85">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-accent-deep dark:text-accent">
                  <IconPin className="h-3.5 w-3.5" />
                  Headquarters
                </p>

                <h3 className="mt-2.5 font-display text-lg font-bold text-ink dark:text-mist">
                  {BRAND.name}
                </h3>

                <address className="mt-1.5 not-italic text-sm leading-relaxed text-ink/70 dark:text-mist/70">
                  {BRAND.street}
                  <br />
                  {BRAND.city}
                </address>

                <ul className="mt-3 space-y-1.5 border-t border-ink/10 pt-3 text-sm dark:border-accent/15">
                  <li>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="flex items-center gap-2 text-ink/70 transition hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-mist/70 dark:hover:text-accent"
                    >
                      <IconMail className="h-4 w-4 shrink-0 text-accent-deep dark:text-accent" />
                      {BRAND.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${BRAND.phone.replace(/[^+\d]/g, '')}`}
                      className="flex items-center gap-2 text-ink/70 transition hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-mist/70 dark:hover:text-accent"
                    >
                      <IconPhone className="h-4 w-4 shrink-0 text-accent-deep dark:text-accent" />
                      {BRAND.phone}
                    </a>
                  </li>
                </ul>

                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs font-medium text-mist transition duration-300 hover:-translate-y-0.5 hover:bg-ink-soft hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:bg-accent dark:text-ink-deep dark:hover:bg-accent-bright"
                >
                  Get directions
                  <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-ink/70 dark:text-mist/65">
          Map data © OpenStreetMap contributors
        </p>
      </div>
    </section>
  );
}
