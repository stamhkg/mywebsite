import Counter from './Counter.jsx';
import Reveal from './Reveal.jsx';

const STATS = [
  { to: 40, suffix: '+', label: 'AI researchers & clinicians', note: 'Silicon Valley core team' },
  { to: 12, suffix: '', label: 'Countries in pilot network', note: 'From 4 continents' },
  { to: 98.4, decimals: 1, suffix: '%', label: 'Agreement with clinicians', note: 'Validated on 12k cases' },
  { to: 24, suffix: '/7', label: 'Continuous monitoring', note: 'Always-on model oversight' },
];

/** Editorial credibility strip — one glass panel, counters divided by hairlines. */
export default function Stats() {
  return (
    <section aria-label="Key figures" className="relative z-10 mt-6 lg:mt-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <dl className="grid grid-cols-2 divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-white/70 shadow-card backdrop-blur-xl sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-accent/15 dark:border-accent/15 dark:bg-ink-mid/70 dark:shadow-card-dark">
            {STATS.map((stat, index) => (
              <div
                key={stat.label}
                className="group px-4 py-6 text-center transition-colors duration-300 hover:bg-accent/5 sm:px-5 sm:py-7 dark:hover:bg-accent/5"
              >
                <dd className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl dark:text-mist">
                  <Counter
                    to={stat.to}
                    suffix={stat.suffix}
                    decimals={stat.decimals || 0}
                    duration={1400 + index * 150}
                  />
                </dd>
                <dt className="mt-2 text-[13px] font-semibold leading-snug text-ink/75 sm:text-sm dark:text-mist/75">
                  {stat.label}
                </dt>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink/70 dark:text-mist/65">
                  {stat.note}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
