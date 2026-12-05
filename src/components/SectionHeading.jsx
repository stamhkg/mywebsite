import Reveal from './Reveal.jsx';

/**
 * Consistent section intro: eyebrow → heading → supporting line.
 * Keeps a single h2 per section for a clean document outline.
 */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <Reveal>
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-accent-deep dark:text-accent sm:text-xs">
          {eyebrow}
        </p>
      </Reveal>

      <Reveal delay={90}>
        <h2 className="mt-4 text-balance font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink dark:text-mist sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
      </Reveal>

      {lead ? (
        <Reveal delay={170}>
          <p className="mt-5 text-base leading-relaxed text-ink/70 dark:text-mist/65 sm:text-lg">
            {lead}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
