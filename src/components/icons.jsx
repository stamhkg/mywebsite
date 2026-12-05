/**
 * Lightweight stroke icon set — no icon library, no extra bundle weight.
 * Every icon inherits `currentColor` and accepts a className.
 */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
};

export function Logo({ className = 'h-5 w-5', animated = false }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" focusable="false">
      <path
        d="M12 2.6 20.2 7.3v9.4L12 21.4 3.8 16.7V7.3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        className={animated ? 'animate-logo-draw [stroke-dasharray:58] motion-reduce:animate-none' : undefined}
      />
      <g
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        className={animated ? 'animate-logo-nodes motion-reduce:animate-none' : undefined}
      >
        <path d="M12 9.7V6.6M12 14.3v3.1M9.7 12H6.6M14.3 12h3.1" />
        <circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function IconCheck({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="m4.8 12.6 4.6 4.6L19.4 6.8" />
    </svg>
  );
}

export function IconArrow({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </svg>
  );
}

export function IconPlus({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconChevron({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="m6 9.5 6 6 6-6" />
    </svg>
  );
}

export function IconSun({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.4v2.2M12 19.4v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.4 12h2.2M19.4 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
    </svg>
  );
}

export function IconMoon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M20.4 14.6A8.6 8.6 0 1 1 9.4 3.6a7 7 0 0 0 11 11Z" />
    </svg>
  );
}

export function IconMenu({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M6.4 6.4l11.2 11.2M17.6 6.4 6.4 17.6" />
    </svg>
  );
}

export function IconHeartPulse({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M20.3 5.9a5 5 0 0 0-7.1 0L12 7.1l-1.2-1.2a5 5 0 0 0-7.1 7.1l8.3 8.3 8.3-8.3a5 5 0 0 0 0-7.1Z" />
      <path d="M3.6 12.4h3.1l1.5-2.6 2.3 4.9 1.9-3.1 1.3 1.9h4.7" />
    </svg>
  );
}

export function IconStethoscope({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M5 3.5v5.2a4.6 4.6 0 0 0 9.2 0V3.5" />
      <path d="M5 3.5h2.2M9.8 3.5H12" />
      <path d="M9.6 13.3v3.1a4.5 4.5 0 0 0 9 0v-1.7" />
      <circle cx="18.6" cy="12.6" r="2.1" />
    </svg>
  );
}

export function IconRoute({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <circle cx="6" cy="18" r="2.4" />
      <circle cx="18" cy="6" r="2.4" />
      <path d="M8.4 18h5.1a4.5 4.5 0 0 0 0-9H10a4.5 4.5 0 0 1 0-9" />
      <path d="M10 5.6 7.6 3.6 10 1.6" />
    </svg>
  );
}

export function IconScan({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M3.5 8V5.5A2 2 0 0 1 5.5 3.5H8M16 3.5h2.5a2 2 0 0 1 2 2V8M20.5 16v2.5a2 2 0 0 1-2 2H16M8 20.5H5.5a2 2 0 0 1-2-2V16" />
      <path d="M3.5 12h17" />
    </svg>
  );
}

export function IconActivity({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M2.5 12.5h4L9 6l3.6 12 2.4-5.5h6.5" />
    </svg>
  );
}

export function IconBook({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M4 4.8A1.8 1.8 0 0 1 5.8 3H19v14H5.8A1.8 1.8 0 0 0 4 18.8Z" />
      <path d="M4 18.8A1.8 1.8 0 0 1 5.8 17H19v4H5.8A1.8 1.8 0 0 1 4 19.2Z" />
      <path d="M8 7h7M8 10.5h5" />
    </svg>
  );
}

export function IconPlug({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M9 3v5M15 3v5" />
      <path d="M6.5 8h11v3.2a5.5 5.5 0 0 1-11 0Z" />
      <path d="M12 16.7V21" />
    </svg>
  );
}

export function IconShield({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M12 2.8 4.8 5.7v6c0 4.4 3 7.7 7.2 9.5 4.2-1.8 7.2-5.1 7.2-9.5v-6Z" />
      <path d="m9 12.2 2.2 2.2 4.1-4.5" />
    </svg>
  );
}

export function IconGlobe({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.6 12h16.8M12 3.5c2.3 2.4 3.5 5.4 3.5 8.5S14.3 18.1 12 20.5C9.7 18.1 8.5 15.1 8.5 12S9.7 5.9 12 3.5Z" />
    </svg>
  );
}

export function IconMail({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <rect x="3" y="5" width="18" height="14" rx="2.2" />
      <path d="m3.8 6.6 7.3 5.2a1.6 1.6 0 0 0 1.8 0l7.3-5.2" />
    </svg>
  );
}

export function IconPin({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M12 21.2s6.8-5.6 6.8-10.6a6.8 6.8 0 1 0-13.6 0C5.2 15.6 12 21.2 12 21.2Z" />
      <circle cx="12" cy="10.4" r="2.5" />
    </svg>
  );
}

export function IconPhone({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M7.6 3.6 9.9 8l-1.9 1.9a12.5 12.5 0 0 0 6.1 6.1L16 14.1l4.4 2.3-.7 3a1.7 1.7 0 0 1-1.9 1.4C10.3 20 4 13.7 3.2 6.2A1.7 1.7 0 0 1 4.6 4.3Z" />
    </svg>
  );
}

export function IconQuote({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M9.6 5.2C6.4 6.6 4.4 9.4 4.4 13v5.8h6.2V13H7.6c0-2.3 1-4 3.4-5Zm9.4 0c-3.2 1.4-5.2 4.2-5.2 7.8v5.8h6.2V13h-3c0-2.3 1-4 3.4-5Z" />
    </svg>
  );
}

export function IconX({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.5 3h3.1l-6.8 7.8L21.8 21h-6.3l-4.9-6.4L5 21H1.9l7.3-8.3L1.6 3h6.4l4.4 5.8Zm-1.1 16.1h1.7L6.7 4.8H4.9Z" />
    </svg>
  );
}

export function IconLinkedIn({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9.5 9h3.8v1.7h.1c.5-1 1.8-2.1 3.7-2.1 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21h-4Z" />
    </svg>
  );
}

export function IconGitHub({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.3-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .3.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
    </svg>
  );
}
