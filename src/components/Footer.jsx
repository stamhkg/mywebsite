import { CTA_LABEL, BRAND } from '../content.js';
import Reveal from './Reveal.jsx';
import { Logo, IconArrow, IconX, IconLinkedIn, IconGitHub } from './icons.jsx';

const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#story', label: 'Our story' },
  { href: '#testimonials', label: 'Voices' },
  { href: '#faq', label: 'FAQ' },
  { href: '#map', label: 'Find us' },
  { href: '#contact', label: 'Contact' },
];

const COMPANY = [
  { href: '#contact', label: 'Partner with us' },
  { href: '#contact', label: 'Research collaboration' },
  { href: '#contact', label: 'Press & media' },
  { href: '#contact', label: 'Careers' },
];

const SOCIAL = [
  { href: 'https://www.linkedin.com/company/advanmind', label: 'AdvanMind on LinkedIn', Icon: IconLinkedIn },
  { href: 'https://x.com/advanmindtech', label: 'AdvanMind on X', Icon: IconX },
  { href: 'https://github.com/advanmind', label: 'AdvanMind on GitHub', Icon: IconGitHub },
];

const LEGAL = ['Privacy policy', 'Terms of service', 'Cookie policy', 'Accessibility'];

/** Site footer — brand sign-off, navigation and the third CTA placement. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-ink/10 pt-16 dark:border-accent/15">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-72 bg-[radial-gradient(ellipse_at_bottom,rgba(127,209,201,0.20),transparent_70%)]"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Sign-off + CTA */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 border-b border-ink/10 pb-12 lg:flex-row lg:items-center dark:border-accent/15">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent-deep dark:text-accent">
                {BRAND.shortName} Technology Limited
              </p>
              <p className="mt-4 font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-3xl dark:text-mist">
                {BRAND.slogan}
              </p>
            </div>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-cta px-8 py-4 font-mono text-sm font-medium text-white shadow-glow-red transition duration-300 hover:-translate-y-0.5 hover:bg-cta-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-mist dark:focus-visible:ring-offset-ink-deep"
            >
              {CTA_LABEL}
              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        {/* Link columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/40 bg-ink text-accent dark:bg-accent/10">
                <Logo className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-[15px] font-bold text-ink dark:text-mist">
                  {BRAND.shortName}
                </span>
                <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-ink/70 dark:text-mist/65">
                  Technology Limited
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink/65 dark:text-mist/65">
              {BRAND.story}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 dark:text-mist/65">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ink/70 transition hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-mist/70 dark:hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 dark:text-mist/65">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {COMPANY.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ink/70 transition hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-mist/70 dark:hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 dark:text-mist/65">
              Reach us
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/70 dark:text-mist/70">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="transition hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BRAND.phone.replace(/[^+\d]/g, '')}`}
                  className="transition hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:hover:text-accent"
                >
                  {BRAND.phone}
                </a>
              </li>
              <li className="text-ink/65 dark:text-mist/65">
                {BRAND.street}
                <br />
                {BRAND.city}
              </li>
            </ul>

            <ul className="mt-5 flex gap-2.5">
              {SOCIAL.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 bg-white/60 text-ink/70 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-accent/20 dark:bg-white/5 dark:text-mist/70 dark:hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal bar */}
        <div className="flex flex-col gap-4 border-t border-ink/10 py-7 sm:flex-row sm:items-center sm:justify-between dark:border-accent/15">
          <p className="text-xs text-ink/70 dark:text-mist/65">
            © {year} {BRAND.name}. All rights reserved.
          </p>

          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL.map((label) => (
              <li key={label}>
                <a
                  href="#top"
                  onClick={(event) => event.preventDefault()}
                  title={`${label} — coming soon`}
                  className="text-xs text-ink/70 transition hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-mist/65 dark:hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
