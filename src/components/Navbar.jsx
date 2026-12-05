import { useEffect, useState } from 'react';
import { CTA_LABEL, BRAND } from '../content.js';
import { Logo, IconSun, IconMoon, IconMenu, IconClose } from './icons.jsx';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#story', label: 'Our story' },
  { href: '#testimonials', label: 'Voices' },
  { href: '#faq', label: 'FAQ' },
  { href: '#map', label: 'Find us' },
  { href: '#contact', label: 'Contact' },
];

/**
 * Sticky navigation: transparent at rest, frosted and condensed once scrolled.
 */
export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);

  // Scroll state + reading progress line.
  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const distance = doc.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 12);
      setProgress(distance > 0 ? Math.min(Math.max(window.scrollY / distance, 0), 1) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Mount / unmount the mobile panel so it can animate in and out.
  useEffect(() => {
    if (menuOpen) {
      setMenuMounted(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setMenuMounted(false), 300);
    return () => window.clearTimeout(timer);
  }, [menuOpen]);

  // Close on Escape, close when the layout becomes desktop-sized, lock background scroll.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const handleDesktop = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    desktop.addEventListener('change', handleDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
      desktop.removeEventListener('change', handleDesktop);
    };
  }, [menuOpen]);

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-ink/10 bg-mist/80 shadow-[0_10px_30px_-24px_rgba(2,10,19,0.7)] backdrop-blur-xl dark:border-accent/15 dark:bg-ink-deep/80'
            : 'border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 transition-all duration-300 sm:px-8 ${
            scrolled ? 'py-2.5' : 'py-4'
          }`}
        >
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3 rounded-lg animate-logo-in motion-reduce:animate-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span
              className={`relative grid place-items-center rounded-xl border border-accent/60 bg-ink text-accent-bright animate-pulse-glow transition-all duration-300 group-hover:scale-105 group-hover:border-accent group-hover:shadow-[0_0_34px_-6px_rgba(127,209,201,0.95)] motion-reduce:animate-none motion-reduce:transition-none dark:bg-accent/10 ${
                scrolled ? 'h-11 w-11' : 'h-12 w-12'
              }`}
            >
              {/* Orbiting electron */}
              <span
                aria-hidden="true"
                className="absolute inset-0 animate-spin [animation-duration:6s] motion-reduce:animate-none"
              >
                <span className="absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(127,209,201,0.85)]" />
              </span>
              <Logo
                animated
                className={`relative transition-transform duration-500 group-hover:rotate-[18deg] motion-reduce:transition-none ${
                  scrolled ? 'h-6 w-6' : 'h-7 w-7'
                }`}
              />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-bold tracking-tight text-ink sm:text-xl dark:text-white dark:drop-shadow-[0_0_16px_rgba(127,209,201,0.5)]">
                {BRAND.shortName}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.26em] text-ink/70 dark:text-mist/75">
                Technology Limited
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative inline-block rounded-lg px-3 py-2 text-sm font-medium text-ink/70 transition-colors after:absolute after:bottom-1 after:left-3 after:h-px after:w-0 after:bg-accent-deep after:transition-all after:duration-300 after:content-[''] hover:text-ink hover:after:w-[calc(100%-24px)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-mist/70 dark:hover:text-mist dark:after:bg-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 bg-white/60 text-ink transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-accent/20 dark:bg-white/5 dark:text-mist dark:hover:text-accent"
            >
              {isDark ? <IconSun className="h-[18px] w-[18px]" /> : <IconMoon className="h-[18px] w-[18px]" />}
            </button>

            <a
              href="#contact"
              className="hidden rounded-full bg-cta px-5 py-2.5 font-mono text-[13px] font-medium text-white shadow-glow-red transition hover:-translate-y-0.5 hover:bg-cta-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-mist sm:inline-flex dark:focus-visible:ring-offset-ink-deep"
            >
              {CTA_LABEL}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 bg-white/60 text-ink transition hover:border-accent hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden dark:border-accent/20 dark:bg-white/5 dark:text-mist dark:hover:text-accent"
            >
              {menuOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </nav>

        {/* Reading progress */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-accent-dim via-accent to-accent-bright transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />

        {/* Mobile / tablet menu */}
        {menuMounted && (
          <div
            id="mobile-menu"
            className={`overflow-hidden border-t border-ink/10 bg-mist/95 backdrop-blur-xl transition-all duration-300 ease-out lg:hidden dark:border-accent/15 dark:bg-ink-deep/95 ${
              menuOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
              {LINKS.map((link, index) => (
                <li key={link.href} style={{ transitionDelay: `${index * 40}ms` }}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium text-ink/80 transition hover:bg-accent/10 hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-mist/80 dark:hover:text-accent"
                  >
                    {link.label}
                    <span className="font-mono text-[10px] text-ink/65 dark:text-mist/65">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-full bg-cta px-5 py-3 text-center font-mono text-sm font-medium text-white shadow-glow-red transition hover:bg-cta-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
                >
                  {CTA_LABEL}
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
