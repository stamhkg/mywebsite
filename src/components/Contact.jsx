import { useEffect, useRef, useState } from 'react';
import { CTA_LABEL, BRAND } from '../content.js';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { IconCheck, IconMail, IconPhone, IconPin, IconArrow } from './icons.jsx';

const TOPICS = [
  'AI Healthcare Consultation',
  'Clinic or hospital partnership',
  'Research collaboration',
  'Press & media',
];

const STEPS = [
  { title: 'We read it', body: 'A human on our team reviews your note — usually within one business day.' },
  { title: 'We map it', body: 'You get a short call or a written plan, whichever suits you best.' },
  { title: 'We build it', body: 'Your first consultation is scheduled, configured and ready to run.' },
];

const INITIAL = {
  name: '',
  email: '',
  org: '',
  topic: TOPICS[0],
  message: '',
  consent: false,
};

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Please tell us your name.';
  else if (name.length < 2) errors.name = 'That looks a little short.';

  if (!email) errors.email = 'We need an email address to reply to.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'That email address does not look right.';

  if (!message) errors.message = 'A sentence or two helps us route your request.';
  else if (message.length < 12) errors.message = 'Please add a little more detail (12 characters or more).';

  if (!values.consent) errors.consent = 'Please confirm we may contact you.';

  return errors;
}

const fieldClass = (hasError) =>
  [
    'w-full rounded-xl border bg-white/70 px-4 py-3 text-sm text-ink placeholder:text-ink/65 outline-none transition duration-200',
    'focus:border-accent focus:ring-2 focus:ring-accent/30',
    'dark:bg-ink-mid/70 dark:text-mist dark:placeholder:text-mist/60',
    hasError
      ? 'border-red-500/70 dark:border-red-400/70'
      : 'border-ink/15 dark:border-accent/20',
  ].join(' ');

/** Contact form with inline validation, sending state and a confirmation panel. */
export default function Contact() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const update = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      const firstField = Object.keys(found)[0];
      const input = document.getElementById(`contact-${firstField}`);
      if (input) input.focus();
      return;
    }

    setStatus('sending');
    timerRef.current = window.setTimeout(() => setStatus('sent'), 900);
  };

  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setStatus('idle');
  };

  // "Dr. Elena Vasquez" → "Elena"; skips honorifics and falls back to the first word.
  const firstName = () => {
    const words = values.name.trim().split(/\s+/).filter(Boolean);
    return words.find((word) => !/[.]$/.test(word) && word.length > 1) || words[0] || '';
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Tell us what you want to achieve."
          lead="Whether you are an individual with a health question or a health system ready to deploy A.I., the first conversation is free."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-card backdrop-blur-xl sm:p-8 dark:border-accent/15 dark:bg-ink-mid/70 dark:shadow-card-dark">
              {status === 'sent' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex h-full min-h-[420px] flex-col items-center justify-center px-2 text-center"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-accent/20 text-accent-deep dark:text-accent">
                    <IconCheck className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-ink dark:text-mist">
                    Message received
                    {firstName() ? `, ${firstName()}` : ''}.
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink/70 dark:text-mist/70">
                    A member of the {BRAND.shortName} team will reply within one business day. Need
                    it sooner? Call {BRAND.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-7 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-mist/20 dark:text-mist dark:hover:border-accent dark:hover:text-accent"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink/70 dark:text-mist/65"
                      >
                        Full name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        value={values.name}
                        onChange={update('name')}
                        placeholder="Ada Lovelace"
                        className={fieldClass(Boolean(errors.name))}
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink/70 dark:text-mist/65"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        value={values.email}
                        onChange={update('email')}
                        placeholder="ada@example.com"
                        className={fieldClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink/70 dark:text-mist/65"
                      >
                        Organisation
                      </label>
                      <input
                        id="contact-org"
                        name="org"
                        type="text"
                        autoComplete="organization"
                        value={values.org}
                        onChange={update('org')}
                        placeholder="Meridian Health Group"
                        className={fieldClass(false)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink/70 dark:text-mist/65"
                      >
                        I am interested in
                      </label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={values.topic}
                        onChange={update('topic')}
                        className={`${fieldClass(false)} appearance-none bg-[length:14px_14px] bg-[right_1rem_center] bg-no-repeat pr-10`}
                        style={{
                          backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237FD1C9' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9.5 6 6 6-6'/%3E%3C/svg%3E\")",
                        }}
                      >
                        {TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink/70 dark:text-mist/65"
                      >
                        How can we help? *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        value={values.message}
                        onChange={update('message')}
                        placeholder="We run a 14-clinic network and want to trial AI healthcare consultation for triage…"
                        className={`${fieldClass(Boolean(errors.message))} resize-y`}
                      />
                      {errors.message && (
                        <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <div className="flex items-start gap-3">
                        <input
                          id="contact-consent"
                          name="consent"
                          type="checkbox"
                          checked={values.consent}
                          onChange={update('consent')}
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-ink/20 accent-accent dark:border-accent/30"
                        />
                        <label
                          htmlFor="contact-consent"
                          className="cursor-pointer text-sm leading-relaxed text-ink/70 dark:text-mist/65"
                        >
                          I agree that {BRAND.name} may contact me about this request. We never sell
                          or share your details.
                        </label>
                      </div>
                      {errors.consent && (
                        <p id="contact-consent-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {errors.consent}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col items-start gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-accent/15">
                    <p className="font-mono text-[11px] text-ink/70 dark:text-mist/65">
                      * required · reply within 1 business day
                    </p>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta px-7 py-3.5 font-mono text-sm font-medium text-white shadow-glow-red transition duration-300 hover:-translate-y-0.5 hover:bg-cta-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-mist disabled:cursor-wait disabled:opacity-70 sm:w-auto dark:focus-visible:ring-offset-ink-mid"
                    >
                      {status === 'sending' ? 'Sending…' : CTA_LABEL}
                      {status !== 'sending' && (
                        <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* Sidebar */}
          <div className="lg:col-span-5">
            <Reveal delay={120} className="h-full">
              <div className="flex h-full flex-col gap-4">
                <div className="rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-card backdrop-blur-xl dark:border-accent/15 dark:bg-ink-mid/70 dark:shadow-card-dark">
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent-deep dark:text-accent">
                    // what_happens_next
                  </p>
                  <ol className="mt-5 space-y-5">
                    {STEPS.map((step, index) => (
                      <li key={step.title} className="flex gap-4">
                        <span
                          aria-hidden="true"
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent/40 bg-accent/10 font-mono text-xs font-medium text-accent-deep dark:text-accent"
                        >
                          {index + 1}
                        </span>
                        <span>
                          <span className="block font-display text-sm font-bold text-ink dark:text-mist">
                            {step.title}
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-ink/70 dark:text-mist/65">
                            {step.body}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/15 to-transparent p-6 dark:from-accent/10">
                  <p className="font-display text-base font-bold text-ink dark:text-mist">
                    Prefer to talk directly?
                  </p>
                  <ul className="mt-4 space-y-3 text-sm">
                    <li>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="group flex items-center gap-3 text-ink/70 transition hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-mist/70 dark:hover:text-accent"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-ink/10 bg-white/70 text-accent-deep dark:border-accent/20 dark:bg-white/5 dark:text-accent">
                          <IconMail className="h-4 w-4" />
                        </span>
                        <span className="truncate">{BRAND.email}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`tel:${BRAND.phone.replace(/[^+\d]/g, '')}`}
                        className="group flex items-center gap-3 text-ink/70 transition hover:text-accent-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-mist/70 dark:hover:text-accent"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-ink/10 bg-white/70 text-accent-deep dark:border-accent/20 dark:bg-white/5 dark:text-accent">
                          <IconPhone className="h-4 w-4" />
                        </span>
                        <span>{BRAND.phone}</span>
                      </a>
                    </li>
                    <li className="flex items-start gap-3 text-ink/70 dark:text-mist/70">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-ink/10 bg-white/70 text-accent-deep dark:border-accent/20 dark:bg-white/5 dark:text-accent">
                        <IconPin className="h-4 w-4" />
                      </span>
                      <span>
                        {BRAND.street}
                        <br />
                        {BRAND.city}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
