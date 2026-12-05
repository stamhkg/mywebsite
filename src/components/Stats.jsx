import Counter from './Counter.jsx';
import Reveal from './Reveal.jsx';

const STATS = [
  { to: 40, suffix: '+', label: 'AI researchers & clinicians', note: 'Silicon Valley core team' },
  { to: 12, suffix: '', label: 'Countries in pilot network', note: 'From 4 continents' },
  { to: 98.4, decimals: 1, suffix: '%', label: 'Agreement with clinicians', note: 'Validated on 12k cases' },
  { to: 24, suffix: '/7', label: 'Continuous monitoring', note: 'Always-on model oversight' },
];

/** Animated credibility counters sitting directly under the fold. */
export default function Stats() {
  return (
    <section aria-label="Key figures" className="relative z-10 -mt-4 lg:-mt-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {STATS.map((stat, index) => (
            <Reveal as="li" key={stat.label} delay={index * 90} className="h-full">
              <div className="h-full rounded-2xl border border-ink/10 bg-white/70 px-4 py-6 text-center shadow-card backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-accent/50 sm:px-5 sm:py-7 dark:border-accent/15 dark:bg-ink-mid/70 dark:shadow-card-dark dark:hover:border-accent/50">
                <p className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl dark:text-mist">
                  <Counter
                    to={stat.to}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                    duration={1400 + index * 150}
                  />
                </p>
                <p className="mt-2 text-[13px] font-semibold leading-snug text-ink/75 sm:text-sm dark:text-mist/75">
                  {stat.label}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink/70 dark:text-mist/65">
                  {stat.note}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
