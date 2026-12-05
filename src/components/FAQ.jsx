import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import Reveal from './Reveal.jsx';
import { IconPlus } from './icons.jsx';

const FAQS = [
  {
    q: 'What exactly is an AI healthcare consultation?',
    a: 'You describe your symptoms, history and goals in plain language. AdvanMind builds a symptom graph, stratifies risk, checks your case against current medical evidence and drafts a care plan — every step with its sources attached. A licensed clinician reviews the output before anything is confirmed, so you get a fast, evidence-backed answer without losing the human judgement.',
  },
  {
    q: 'Does it replace my doctor?',
    a: 'No — and it is not designed to. AdvanMind handles the reading, the pattern-matching and the paperwork so your clinician can spend the appointment on judgement, empathy and decisions. In our pilots, consultations that used to take twelve minutes of preparation now take under two, with the same clinician signing the result.',
  },
  {
    q: 'How is my data handled?',
    a: 'Records are encrypted in transit and at rest, processed on-device wherever the deployment allows, and never used to train a model without your explicit, separate consent. You can export or permanently delete your data at any time, and every access is written to an immutable audit trail.',
  },
  {
    q: 'Who is AdvanMind for?',
    a: 'The entire human race is our audience: individuals who want a clear next step, clinics that need faster triage, researchers who want cited evidence in seconds, and health systems ready to deploy state-of-the-art A.I. responsibly. The service works across languages and on modest hardware.',
  },
  {
    q: 'How quickly can we get started?',
    a: 'Individuals can run their first consultation the same day. Clinics typically complete a guided pilot in two to four weeks, including integration with existing records through our FHIR-ready API and a calibration period measured against your own review process.',
  },
  {
    q: 'What does it cost?',
    a: 'Your first consultation is free. After that, pricing scales with organisation size and volume, with a not-for-profit tier for community clinics. Tell us a little about your situation in the form below and we will send a straight, itemised quote — no sales maze.',
  },
];

/** Accessible single-open accordion. */
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions people actually ask."
          lead="Straight answers on how the consultation works, what happens to your data and how fast you can start."
          align="center"
        />

        <div className="mt-12 space-y-3">
          {FAQS.map((item, index) => {
            const open = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <Reveal key={item.q} delay={index * 60}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-white/70 shadow-card backdrop-blur-xl transition-colors duration-300 dark:bg-ink-mid/70 dark:shadow-card-dark ${
                    open
                      ? 'border-accent/60 dark:border-accent/50'
                      : 'border-ink/10 hover:border-accent/40 dark:border-accent/15 dark:hover:border-accent/40'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-6"
                    >
                      <span className="font-display text-[15px] font-semibold leading-snug text-ink sm:text-lg dark:text-mist">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          open
                            ? 'rotate-45 border-accent bg-accent text-ink-deep'
                            : 'border-ink/15 text-ink/70 dark:border-accent/25 dark:text-mist/65'
                        }`}
                      >
                        <IconPlus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!open}
                    className={`grid transition-all duration-500 ease-out ${
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink/75 sm:px-6 sm:pb-6 dark:text-mist/70">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
